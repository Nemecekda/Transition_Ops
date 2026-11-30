import assert from 'node:assert/strict';
import {Readable} from 'node:stream';
import {pathToFileURL} from 'node:url';
const {makeFederalJobsHandler}=await import(process.env.TOPS_FEDERAL_HANDLER?pathToFileURL(process.env.TOPS_FEDERAL_HANDLER).href:new URL('../netlify/functions/_shared/federal-jobs.mjs',import.meta.url).href);
const sentinel='SYNTHETIC_PRIVATE_DO_NOT_LOG';
const env={TOPS_USAJOBS_ENABLED:'true',USAJOBS_API_KEY:sentinel+'-key',USAJOBS_USER_AGENT:sentinel+'-agent'};
const request=(data={keyword:sentinel+'-query',location:'Wisconsin'})=>new Request('https://example.invalid/.netlify/functions/federal-jobs',{method:'POST',headers:{Origin:'https://example.invalid','Content-Type':'application/json'},body:JSON.stringify(data)});
const empty={SearchResult:{SearchResultItems:[]}};
const outcomes=[];
async function check(name,fetcher,expectedStatus,expectedDiagnostic,timeoutMs=25){
 const records=[];let calls=0;
 const handler=makeFederalJobsHandler({env:()=>env,timeoutMs,fetchImpl:async(url,options)=>{calls++;assert.equal(new URL(url).origin,'https://data.usajobs.gov');assert.equal(options.redirect,'error');return fetcher(options);},diagnostic:record=>{assert(Object.isFrozen(record));records.push(record);}});
 const response=await handler(request()),body=await response.json();
 assert.equal(response.status,expectedStatus,name);assert.equal(calls,1,name+' exactly one upstream call');
 assert.deepEqual(records,expectedDiagnostic?[expectedDiagnostic]:[],name);
 if(expectedStatus!==200)assert.deepEqual(Object.keys(body),['error'],name+' unchanged client contract');
 for(const record of records){assert.deepEqual(Object.keys(record).sort(),record.reason?['category','contentType','reason','stage','status']:['category','stage','status']);if(record.reason){assert.equal(record.stage,'body');assert.equal(record.category,'invalid_body');assert(['size','encoding','json','stream','missing'].includes(record.reason));assert(['json','html','other','missing'].includes(record.contentType));}assert(['fetch','response','body','projection'].includes(record.stage));assert(['transport_error','upstream_http','busy','invalid_body','invalid_result','timeout'].includes(record.category));assert(Number.isInteger(record.status));assert(!JSON.stringify(record).includes(sentinel));}
 assert(!JSON.stringify(body).includes(sentinel));outcomes.push({name,status:response.status,records,calls});return records;
}
await check('success',()=>Response.json(empty),200,null);
await check('node-readable-body',()=>({status:200,ok:true,headers:new Headers({'Content-Type':'application/json'}),body:Readable.from([Buffer.from(JSON.stringify(empty))])}),200,null);
for(const status of [401,403,404,500,503])await check('upstream-'+status,()=>new Response(sentinel+'-body',{status}),502,{stage:'response',category:'upstream_http',status});
await check('busy',()=>new Response(sentinel,{status:429}),429,{stage:'response',category:'busy',status:429});
await check('fetch-error',()=>{throw Error(sentinel+'-exception');},502,{stage:'fetch',category:'transport_error',status:0});
await check('empty-202',()=>new Response('',{status:202}),502,{stage:'body',category:'invalid_body',status:202,contentType:'other',reason:'json'});
await check('invalid-json',()=>new Response(sentinel),502,{stage:'body',category:'invalid_body',status:200,contentType:'other',reason:'json'});
await check('invalid-utf8',()=>new Response(new Uint8Array([0xff,0xfe])),502,{stage:'body',category:'invalid_body',status:200,contentType:'missing',reason:'encoding'});
await check('oversize',()=>new Response('x'.repeat(4194305)),502,{stage:'body',category:'invalid_body',status:200,contentType:'other',reason:'size'});
await check('missing-body',()=>({status:200,ok:true,body:null}),502,{stage:'body',category:'invalid_body',status:200,contentType:'missing',reason:'missing'});
await check('stream-error',()=>new Response(new ReadableStream({start(controller){controller.error(Object.assign(Error(sentinel),{reason:sentinel}));}})),502,{stage:'body',category:'invalid_body',status:200,contentType:'missing',reason:'stream'});
await check('cancel-error-after-size',()=>({status:200,ok:true,body:{getReader(){return {read:async()=>({done:false,value:new Uint8Array(4194305)}),cancel(){throw Error(sentinel);}};}}}),502,{stage:'body',category:'invalid_body',status:200,contentType:'missing',reason:'size'});
await check('cancel-error',()=>({status:200,ok:true,body:{getReader(){let read=false;return {read:async()=>read?{done:true}:(read=true,{done:false,value:Buffer.from(JSON.stringify(empty))}),cancel(){throw Error(sentinel);}};}}}),502,{stage:'body',category:'invalid_body',status:200,contentType:'missing',reason:'stream'});
for(const [reason,bytes]of [['encoding',new Uint8Array([255])],['json',Buffer.from('{bad')]])await check('cancel-error-after-'+reason,()=>({status:200,ok:true,body:{getReader(){let read=false;return {read:async()=>read?{done:true}:(read=true,{done:false,value:bytes}),cancel(){throw Error(sentinel);}};}}}),502,{stage:'body',category:'invalid_body',status:200,reason,contentType:'missing'});
await check('bad-result-shape',()=>Response.json({private:sentinel}),502,{stage:'projection',category:'invalid_result',status:200});
await check('bad-status-shape',()=>({status:sentinel,ok:false}),502,{stage:'response',category:'upstream_http',status:0});
await check('fetch-timeout',()=>new Promise(()=>{}),504,{stage:'fetch',category:'timeout',status:0},5);
await check('body-timeout',()=>new Response(new ReadableStream({start(){}})),504,{stage:'body',category:'timeout',status:200},5);
const late=await check('late-response-after-timeout',()=>new Promise(resolve=>setTimeout(()=>resolve(new Response(sentinel,{status:401})),20)),504,{stage:'fetch',category:'timeout',status:0},5);
await new Promise(resolve=>setTimeout(resolve,30));assert.equal(late.length,1,'late rejected upstream cannot duplicate timeout diagnostic');
// Both stream interfaces retain the same aggregate cap and fatal decoder.
const jsonBytes=Buffer.from(JSON.stringify(empty));const atLimit=Buffer.concat([jsonBytes,Buffer.alloc(4194304-jsonBytes.length,32)]);
await check('node-exact-cap',()=>({status:200,ok:true,body:Readable.from([atLimit.subarray(0,400000),atLimit.subarray(400000)])}),200,null);
await check('node-over-cap',()=>({status:200,ok:true,body:Readable.from([atLimit,Buffer.from(' ')])}),502,{stage:'body',category:'invalid_body',status:200,reason:'size',contentType:'missing'});
await check('node-invalid-utf8',()=>({status:200,ok:true,body:Readable.from([Buffer.from([0xff,0xfe])])}),502,{stage:'body',category:'invalid_body',status:200,reason:'encoding',contentType:'missing'});
await check('node-invalid-json',()=>({status:200,ok:true,body:Readable.from([Buffer.from(sentinel)])}),502,{stage:'body',category:'invalid_body',status:200,reason:'json',contentType:'missing'});
await check('node-string-mode',()=>({status:200,ok:true,body:Readable.from([JSON.stringify(empty)])}),502,{stage:'body',category:'invalid_body',status:200,reason:'stream',contentType:'missing'});
await check('node-object-mode',()=>({status:200,ok:true,body:Readable.from([{private:sentinel}])}),502,{stage:'body',category:'invalid_body',status:200,reason:'stream',contentType:'missing'});
for(const [type,expected]of [['Application/Problem+JSON; charset=UTF-8','json'],['text/html; charset=utf-8','html'],['text/plain; private='+sentinel,'other'],['','missing']])await check('content-type-'+expected,()=>new Response('<html>'+sentinel+'</html>',{headers:{'Content-Type':type}}),502,{stage:'body',category:'invalid_body',status:200,reason:'json',contentType:expected});
for(const kind of ['success','size','stream','timeout']){
 let next=0,cleanups=0;const iterable={ [Symbol.asyncIterator](){return {next:async()=>{if(kind==='timeout')return new Promise(()=>{});if(kind==='stream')throw Object.assign(Error(sentinel),{reason:sentinel});return next++?{done:true}:{done:false,value:kind==='size'?new Uint8Array(4194305):jsonBytes};},return(){cleanups++;return Promise.resolve({done:true});}};}};
 const expected=kind==='success'?null:kind==='timeout'?{stage:'body',category:'timeout',status:200}:{stage:'body',category:'invalid_body',status:200,reason:kind,contentType:'missing'};
 await check('iterator-cleanup-'+kind,()=>({status:200,ok:true,body:iterable}),kind==='success'?200:kind==='timeout'?504:502,expected,5);assert.equal(cleanups,1,kind+' exact-once cleanup');
}
let destroyed=0;const stalled=new Readable({read(){},destroy(_error,callback){destroyed++;callback();}});
await check('node-timeout-destroy',()=>({status:200,ok:true,body:stalled}),504,{stage:'body',category:'timeout',status:200},5);await new Promise(resolve=>setTimeout(resolve,5));assert.equal(destroyed,1);assert(stalled.destroyed);
// Logging cannot break the public response or leak through the client contract.
const broken=makeFederalJobsHandler({env:()=>env,fetchImpl:async()=>new Response(sentinel,{status:403}),diagnostic:()=>{throw Error(sentinel);}});assert.equal((await broken(request())).status,502);
let deniedCalls=0;const deniedLogs=[];const guarded=makeFederalJobsHandler({env:()=>env,fetchImpl:async()=>{deniedCalls++;throw Error('must not run');},diagnostic:record=>deniedLogs.push(record)});
assert.equal((await guarded(request({keyword:'x',location:'Wisconsin',resume:sentinel}))).status,400);for(const bytes of [new Uint8Array([255]),Buffer.from('{invalid'),Buffer.alloc(2049,32)])assert.equal((await guarded(new Request('https://example.invalid/.netlify/functions/federal-jobs',{method:'POST',headers:{Origin:'https://example.invalid','Content-Type':'application/json'},body:bytes}))).status,400);assert.equal(deniedCalls,0);assert.equal(deniedLogs.length,0);
const captured=[];const oldWarn=console.warn;try{console.warn=(...args)=>captured.push(args);const defaultSink=makeFederalJobsHandler({env:()=>env,fetchImpl:async()=>new Response(sentinel,{status:401})});assert.equal((await defaultSink(request())).status,502);}finally{console.warn=oldWarn;}
assert.deepEqual(captured,[['TOPS_FEDERAL_JOBS',{stage:'response',category:'upstream_http',status:401}]]);
console.log(JSON.stringify({synthetic:true,liveRequests:0,outcomes}));
console.log('FEDERAL DIAGNOSTICS PASS: bounded WHATWG/Node raw-byte readers, fixed content-free categories/reader reasons/content types, bounded status integer, one failure record, unchanged response contract/call count, 4MiB response and2KiB request caps, timeout late-completion dedup, sink-failure isolation, no query/body/header/key/error/URL logging.');
