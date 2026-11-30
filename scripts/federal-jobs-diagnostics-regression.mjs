import assert from 'node:assert/strict';
import {makeFederalJobsHandler} from '../netlify/functions/_shared/federal-jobs.mjs';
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
 for(const record of records){assert.deepEqual(Object.keys(record).sort(),['category','stage','status']);assert(['fetch','response','body','projection'].includes(record.stage));assert(['transport_error','upstream_http','busy','invalid_body','invalid_result','timeout'].includes(record.category));assert(Number.isInteger(record.status));assert(!JSON.stringify(record).includes(sentinel));}
 assert(!JSON.stringify(body).includes(sentinel));outcomes.push({name,status:response.status,records,calls});return records;
}
await check('success',()=>Response.json(empty),200,null);
for(const status of [401,403,404,500,503])await check('upstream-'+status,()=>new Response(sentinel+'-body',{status}),502,{stage:'response',category:'upstream_http',status});
await check('busy',()=>new Response(sentinel,{status:429}),429,{stage:'response',category:'busy',status:429});
await check('fetch-error',()=>{throw Error(sentinel+'-exception');},502,{stage:'fetch',category:'transport_error',status:0});
await check('empty-202',()=>new Response('',{status:202}),502,{stage:'body',category:'invalid_body',status:202});
await check('invalid-json',()=>new Response(sentinel),502,{stage:'body',category:'invalid_body',status:200});
await check('invalid-utf8',()=>new Response(new Uint8Array([0xff,0xfe])),502,{stage:'body',category:'invalid_body',status:200});
await check('oversize',()=>new Response('x'.repeat(1048577)),502,{stage:'body',category:'invalid_body',status:200});
await check('bad-result-shape',()=>Response.json({private:sentinel}),502,{stage:'projection',category:'invalid_result',status:200});
await check('bad-status-shape',()=>({status:sentinel,ok:false}),502,{stage:'response',category:'upstream_http',status:0});
await check('fetch-timeout',()=>new Promise(()=>{}),504,{stage:'fetch',category:'timeout',status:0},5);
await check('body-timeout',()=>new Response(new ReadableStream({start(){}})),504,{stage:'body',category:'timeout',status:200},5);
const late=await check('late-response-after-timeout',()=>new Promise(resolve=>setTimeout(()=>resolve(new Response(sentinel,{status:401})),20)),504,{stage:'fetch',category:'timeout',status:0},5);
await new Promise(resolve=>setTimeout(resolve,30));assert.equal(late.length,1,'late rejected upstream cannot duplicate timeout diagnostic');
// Logging cannot break the public response or leak through the client contract.
const broken=makeFederalJobsHandler({env:()=>env,fetchImpl:async()=>new Response(sentinel,{status:403}),diagnostic:()=>{throw Error(sentinel);}});assert.equal((await broken(request())).status,502);
let deniedCalls=0;const deniedLogs=[];const guarded=makeFederalJobsHandler({env:()=>env,fetchImpl:async()=>{deniedCalls++;throw Error('must not run');},diagnostic:record=>deniedLogs.push(record)});
assert.equal((await guarded(request({keyword:'x',location:'Wisconsin',resume:sentinel}))).status,400);assert.equal(deniedCalls,0);assert.equal(deniedLogs.length,0);
const captured=[];const oldWarn=console.warn;try{console.warn=(...args)=>captured.push(args);const defaultSink=makeFederalJobsHandler({env:()=>env,fetchImpl:async()=>new Response(sentinel,{status:401})});assert.equal((await defaultSink(request())).status,502);}finally{console.warn=oldWarn;}
assert.deepEqual(captured,[['TOPS_FEDERAL_JOBS',{stage:'response',category:'upstream_http',status:401}]]);
console.log(JSON.stringify({synthetic:true,liveRequests:0,outcomes}));
console.log('FEDERAL DIAGNOSTICS PASS: fixed content-free categories, bounded status integer, one failure record, unchanged responses/calls/caps, timeout late-completion dedup, sink-failure isolation, no query/body/header/key/error/URL logging.');
