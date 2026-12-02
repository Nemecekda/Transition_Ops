'use strict';
// Isolated browser, invented plans, all external traffic blocked.
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), http = require('node:http'), os = require('node:os'), {spawn} = require('node:child_process');
const root = path.resolve(__dirname, '..'), utility = fs.readFileSync(path.join(__dirname, 'privacy-network-regression.js'), 'utf8');
const h = new Function('fs', 'path', 'os', 'spawn', utility.slice(utility.indexOf('function findChrome()'), utility.indexOf('const PROBE_SCRIPT =')) + '\nreturn {findChrome,launchChrome,stopChrome,evaluate,waitForExpression};')(fs, path, os, spawn);
const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  const file = path.join(root, pathname === '/' ? 'index.html' : pathname);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end(); }
  res.setHeader('Content-Type', file.endsWith('.js') ? 'text/javascript' : file.endsWith('.html') ? 'text/html' : 'application/octet-stream'); res.end(fs.readFileSync(file));
});
(async () => {
  let chrome;
  const errors = [], posts = [], geometry = [];
  try {
    await new Promise(r => server.listen(0, '127.0.0.1', r)); const origin = 'http://127.0.0.1:' + server.address().port;
    chrome = await h.launchChrome(h.findChrome(), 12); const c = chrome.client;
    const ev = s => h.evaluate(c, s, true), wait = s => h.waitForExpression(c, s, s, 12000), frames = () => ev('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');
    await c.send('Page.enable'); await c.send('Runtime.enable'); c.on('Runtime.exceptionThrown', e => errors.push(e.exceptionDetails.text));
    await c.send('Fetch.enable', {patterns: [{urlPattern: '*'}]}); c.on('Fetch.requestPaused', async e => {
      if (e.request.method === 'POST') posts.push(e.request.url);
      const local = e.request.url.startsWith(origin) && !e.request.url.includes('/.netlify/');
      try { await c.send(local ? 'Fetch.continueRequest' : 'Fetch.failRequest', local ? {requestId: e.requestId} : {requestId: e.requestId, errorReason: 'BlockedByClient'}); } catch {}
    });
    const route = (situation='browse', need='start', area='wi') => '/?tool=resources&view=state-help&area=' + area + '&situation=' + situation + '&need=' + need;
    const load = async r => { await ev('window.__valueLoad=1'); await c.send('Page.navigate', {url: origin + r}); await wait('window.__valueLoad!==1 && !!document.getElementById("tops-state-help-heading")'); await frames(); };
    const click = async id => { await ev(`(()=>{const n=document.getElementById(${JSON.stringify(id)});if(!n?.checkVisibility()||n.disabled)throw Error('Hidden or disabled '+${JSON.stringify(id)});n.click();})()`); await frames(); };
    const select = async (id, value) => { await ev(`(()=>{const n=document.getElementById(${JSON.stringify(id)});const d=n?.closest('details');if(d&&!d.open)d.querySelector('summary').click();if(!n?.checkVisibility())throw Error('Hidden select');n.focus();Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set.call(n,${JSON.stringify(value)});n.dispatchEvent(new Event('change',{bubbles:true}));})()`); await frames(); };
    const disk = () => ev('JSON.stringify(Object.entries(localStorage).sort())');
    const expandCard = async id => { await ev(`(()=>{const cards=document.getElementById("tops-wi-value-cards");if(cards.tagName==="DETAILS"&&!cards.open)cards.querySelector(":scope > summary").click();Array.from(document.querySelectorAll('[data-wi-start-card="${id}"] summary')).find(n=>n.textContent==='Source and save this step').click();})()`); await frames(); };
    const seed = async theme => { await load(route()); await ev(`localStorage.clear();localStorage.setItem('tops_onboarded','1');localStorage.setItem('tops_theme',${JSON.stringify(theme)})`); await load(route()); };
    for (const width of [320, 375, 1280]) for (const theme of ['professional', 'tactical']) {
      await c.send('Emulation.setDeviceMetricsOverride', {width, height: 812, deviceScaleFactor: 1, mobile: width < 500}); await seed(theme); const before = await disk();
      for (const situation of ['browse', 'active', 'veteran', 'serving', 'guard', 'reserve', 'orders', 'family']) {
        await load(route(situation));
        const cards = await ev(`Array.from(document.querySelectorAll('[data-wi-start-card]')).map(n=>({id:n.dataset.wiStartCard,text:n.innerText,action:n.querySelector('[data-wi-start-action]').getAttribute('href')}))`);
        assert.equal(cards.length, 3); assert.equal(new Set(cards.map(x=>x.id)).size, 3);
        assert.equal(cards[0].id, situation === 'orders' ? 'NAT-20261016-02-wi' : ['serving','guard','reserve','family'].includes(situation) ? 'WI-20261016-11' : 'WI-20261016-01');
        assert(cards.every(x=>/^https:\/\//.test(x.action))); assert(cards.every(x=>!/you qualify|your entitlement|guaranteed award/i.test(x.text)));
        assert.equal(await disk(), before); assert.equal(await ev('document.documentElement.scrollWidth>innerWidth+1'), false);
      }
      await load(route());
      for (const need of ['work', 'education', 'benefits', 'moving', 'health', 'service', 'start']) {
        await select('tops-state-help-need', need); assert.equal(await ev('document.activeElement.id'), 'tops-state-help-need');
        const ids = await ev('Array.from(document.querySelectorAll("[data-wi-start-card]")).map(n=>n.dataset.wiStartCard)');
        assert(ids.length > 0 && ids.length <= 3); assert(!ids.some(id=>/CEMETERY|FUNERAL-HONORS/.test(id)));
        assert.match(await ev('document.getElementById("tops-wi-value-status").textContent'), /starting points shown/);
      }
      await load(route());
      const layout = await ev(`(()=>{const a=document.querySelector('[data-wi-start-action]').getBoundingClientRect();return {width:${width},theme:${JSON.stringify(theme)},firstActionTop:a.top,firstActionBottom:a.bottom,navTop:document.querySelector('.bottom-nav')?.getBoundingClientRect().top||innerHeight,overflow:document.documentElement.scrollWidth>innerWidth+1}})()`);
      geometry.push(layout); assert.equal(layout.overflow, false); if(width === 375) assert(layout.firstActionBottom <= layout.navTop, 'phone action above bottom navigation: '+JSON.stringify(layout)); if(width >= 1000) assert(layout.firstActionBottom < 812, 'desktop action in viewport');
      assert.equal(await ev('Array.from(document.querySelectorAll("#tops-state-help button,#tops-state-help a,#tops-state-help select,#tops-state-help summary")).filter(n=>n.checkVisibility()).every(n=>{const r=n.getBoundingClientRect();return r.height>=44&&r.width>=44})'), true);
      const ids = await ev('Array.from(document.querySelectorAll("[id]")).map(n=>n.id)'); assert.equal(new Set(ids).size, ids.length);
      await click('tops-wi-value-directory'); assert.equal(await ev('!!document.getElementById("tops-wisconsin-next-chapter")'), true);
      assert.equal(await ev('document.activeElement.id'), 'tops-state-help-heading'); await click('tops-wi-value-back'); assert.equal(await ev('document.activeElement.id'), 'tops-state-help-heading');
      await click('tops-wisconsin-all-states'); await wait('!!document.getElementById("tops-state-help-area")'); await select('tops-state-help-area', 'MN');
      assert.match(await ev('document.getElementById("tops-state-start-heading").textContent'), /Minnesota/); assert.equal(await ev('!!document.querySelector("[data-wi-start-card]")'), false);
      await select('tops-state-help-area', 'wi'); await wait('!!document.getElementById("tops-wi-value-cards")'); assert.equal(await ev('document.activeElement.id'), 'tops-state-help-heading'); assert.equal(await disk(), before);
      if (process.env.TOPS_STATE_EVIDENCE) { await ev('scrollTo(0,0)'); await frames(); fs.writeFileSync(path.join(process.env.TOPS_STATE_EVIDENCE, `wisconsin-${width}-${theme}.png`), Buffer.from((await c.send('Page.captureScreenshot', {format:'png'})).data, 'base64')); }
      console.log('PASS', width, theme, 'all service situations, topics, bounded cards, safe links, directory, other states, focus, targets, no implicit writes');
    }
    await seed('professional'); const before = await disk(); const id = 'WI-20261016-05';
    await ev('Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async t=>{window.__copiedQuestion=t}}})');
    for (const qid of ['WI-20261016-01','WI-20261016-05','WI-20261016-03']) {
      await ev(`document.querySelector('[data-wi-question="${qid}"] summary').click()`); await frames();
      const question = await ev(`document.getElementById('tops-wi-question-${qid}-text').textContent`); assert(question.endsWith('?'));
      await click('tops-wi-question-'+qid+'-copy'); await wait(`document.getElementById('tops-wi-question-${qid}-status').textContent.includes('Question copied')`);
      assert.equal(await ev('window.__copiedQuestion'),question); assert.equal(await disk(),before);
    }
    await ev('navigator.clipboard.writeText=async()=>{throw new Error("Synthetic permission denial")}');
    await click('tops-wi-question-'+id+'-copy'); await wait(`!!document.getElementById('tops-wi-question-${id}-manual')`);
    assert.equal(await ev(`document.getElementById('tops-wi-question-${id}-manual').value`),await ev(`document.getElementById('tops-wi-question-${id}-text').textContent`));
    assert.equal(await disk(),before); console.log('PASS explicit copy of public questions only, announced success, readable clipboard-denial fallback, no writes or sends');
    await expandCard(id); await click('tops-wi-value-save-' + id); assert.equal(await ev('document.activeElement.id'), 'tops-state-help-review');
    assert.match(await ev('document.getElementById("tops-state-help-review").parentElement.textContent'), /Job Center/);
    await click('tops-wi-value-cancel'); assert.equal(await ev('document.activeElement.id'), 'tops-wi-value-save-' + id); assert.equal(await disk(), before);
    await click('tops-wi-value-save-' + id); await click('tops-state-help-visit'); assert.equal(await disk(), before); assert.equal(await ev('document.activeElement.id'), 'tops-state-help-view-step');
    await load(route()); await expandCard(id); await click('tops-wi-value-save-' + id); await click('tops-state-help-save');
    const saved = await ev('JSON.parse(localStorage.getItem("tops_career_action_v1"))'); assert.match(saved.text, /Job Center/); const savedDisk = await disk();
    assert.equal(await ev(`document.querySelector('[data-wi-chosen-step="${id}"]').textContent`),'In your plan');
    await click('tops-state-help-view-step'); await wait('!!document.getElementById("tops-plan-hub")'); assert.equal(await ev('document.querySelector("#tops-plan-hub .tops-next-move-heading").textContent'), saved.text);
    await ev('Array.from(document.querySelectorAll("[aria-label=Primary] button")).find(n=>n.textContent==="Home").click()'); await wait('!!document.getElementById("tops-loop-state-help")');
    assert.equal(await ev('document.querySelector(".tops-next-move-heading").textContent'), saved.text); await click('tops-loop-state-help'); await wait('!!document.getElementById("tops-wi-value-cards")');
    assert.equal(await ev('document.querySelector("[data-wi-start-card]").dataset.wiStartCard'), id); assert.equal(await disk(), savedDisk);
    await ev('Object.defineProperty(navigator,"share",{configurable:true,value:async p=>{window.__sharedGuide=p}})'); await click('tops-wisconsin-share-button');
    assert.deepEqual(await ev('window.__sharedGuide'), {title:'Wisconsin transition guide',text:'Wisconsin transition guide for veterans, Guard/Reserve and families',url:'https://transitionops.org/wisconsin'});
    assert.equal(await disk(), savedDisk); console.log('PASS My Plan and Home continuation recover the chosen card; share contains only the fixed public guide');
    await load(route()); await expandCard('WI-20261016-01'); await click('tops-wi-value-save-WI-20261016-01'); assert.equal(await ev('document.getElementById("tops-state-help-save").disabled'), true);
    await click('tops-wi-value-cancel'); assert.equal(await disk(), savedDisk);
    await click('tops-wi-value-save-WI-20261016-01'); await select('tops-state-help-need', 'work'); assert.equal(await ev('!!document.getElementById("tops-state-help-review")'), false); assert.equal(await disk(), savedDisk);
    await expandCard(id); await click('tops-wi-value-save-' + id); await click('tops-state-help-replace');
    await ev('localStorage.setItem("tops_career_action_v1",JSON.stringify(Object.assign(JSON.parse(localStorage.getItem("tops_career_action_v1")),{text:"SYNTHETIC newer tab step"})))');
    await click('tops-state-help-save'); assert.equal(await ev('JSON.parse(localStorage.getItem("tops_career_action_v1")).text'), 'SYNTHETIC newer tab step'); assert.equal(await ev('!!document.getElementById("tops-state-help-view-step")'), false);
    await load(route()); assert.equal(await ev('document.querySelectorAll("[data-wi-chosen-step]").length'),0);
    await ev(`localStorage.setItem('tops_career_action_v1',${JSON.stringify(JSON.stringify({...saved,done:true}))})`); await load(route());
    assert.equal(await ev(`document.querySelector('[data-wi-chosen-step="${id}"]').textContent`),'You marked this step done');
    console.log('PASS chosen/done labels follow the current exact step; unrelated work receives no benefit-status label');
    await seed('professional'); await expandCard(id); await click('tops-wi-value-save-' + id); const originalDisk = await disk();
    await ev('window.__realSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k.startsWith("tops_"))throw new DOMException("Synthetic full storage","QuotaExceededError");return window.__realSet.call(this,k,v)}'); await click('tops-state-help-save');
    assert.equal(await ev('!!document.getElementById("tops-state-help-view-step")'), false); assert.equal(await disk(), originalDisk); await ev('Storage.prototype.setItem=window.__realSet');
    console.log('PASS secondary-card save/visit, review/cancel focus, replacement gate, refresh, topic invalidation, concurrent change and full-storage protection');
    assert.deepEqual(errors, []); assert.deepEqual(posts, []);
    if(process.env.TOPS_STATE_EVIDENCE) fs.writeFileSync(path.join(process.env.TOPS_STATE_EVIDENCE,'geometry.json'),JSON.stringify(geometry,null,2)+'\n');
    console.log('WISCONSIN VALUE PASS: synthetic local behavior only; no retention or manual screen-reader claim. Geometry:',JSON.stringify(geometry));
  } finally { if(chrome) await h.stopChrome(chrome); await new Promise(r=>server.close(r)); }
})().catch(e=>{console.error(e.stack);process.exitCode=1;});
