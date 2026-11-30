'use strict';
// Synthetic quality fixtures only. These are not live vacancy samples or employer interview questions.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const source=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),start=source.indexOf('const TOPS_INTERVIEW_PRACTICE ='),end=source.indexOf('function topsInterviewInput',start);
assert(start>0&&end>start);const brief=new Function(source.slice(start,end)+'\nreturn topsInterviewBrief;')();
const fixtures=[
 {id:'wrapped-qualification',role:'Data Analyst',qualifications:'Applicants must demonstrate the ability to\nAnalyze program information and communicate findings to leaders.',expectedQuotes:0,family:'data'},
 {id:'logistics-duties',role:'Logistics Coordinator',qualifications:'Duties\nCoordinate delivery schedules with warehouse staff and receiving teams.\nReview inventory records and document discrepancies for the team.\nCommunicate shipment updates to customers and internal partners.',expectedQuotes:3},
 {id:'federal-boilerplate',role:'Program Analyst',qualifications:'Qualifications\nYou must have one year of specialized experience equivalent to GS-11.\nAnalyze program information and communicate findings to leaders.\nOR\nA graduate degree from an accredited institution.\nConditions of employment\nU.S. citizenship and a background investigation are required.',expectedQuotes:0},
 {id:'eligibility-same-line',role:'Maintenance Team Lead',qualifications:'Repair industrial equipment and maintain a current state license.\nInspect production equipment; applicants must pass drug testing.\nMonitor work quality without violating legal requirements.',expectedQuotes:0,family:'maintenance'},
 {id:'wrapped-or-route',role:'Data Analyst',qualifications:'Analyze complex data and prepare findings for leaders.\nOR\nAn equivalent combination of education and experience.\nReview data records and document the results accurately.',expectedQuotes:0,family:'data'},
 {id:'heading-fragments',role:'HR Specialist',qualifications:'Duties:\nCommunication\nReview personnel records\nAnd coordinate the next steps.\nRequired skills:\nAssisting with hiring.',expectedQuotes:0,family:'people'},
 {id:'long-unbroken',role:'Electro-Mechanical Technician',qualifications:'Troubleshoot equipment and document the findings carefully. '.repeat(15),expectedQuotes:0,family:'maintenance'},
 {id:'negated-task',role:'Heavy Duty Diesel Technician',qualifications:'Do not repair equipment unless the required clearance is confirmed.\nNever operate machinery without the required license.',expectedQuotes:0,family:'maintenance'},
 {id:'manual-installer',role:'RNC Installer',qualifications:'',expectedQuotes:0,family:'trades'},
 {id:'manual-data',role:'Senior Data Analyst',qualifications:'',expectedQuotes:0,family:'data'},
 {id:'ambiguous-title',role:'Writer',qualifications:'',expectedQuotes:0,family:'general'},
 {id:'commercial-installer',role:'Commercial Installer',qualifications:'',expectedQuotes:0,family:'trades'},
 {id:'software-maintenance',role:'Software Maintenance Engineer',qualifications:'',expectedQuotes:0,family:'general'},
 {id:'literal-special-text',role:'Customer Support Specialist',qualifications:'Respond to customer requests & explain <literal> process details clearly.',expectedQuotes:1},
 {id:'title-only-nurse',role:'Emergency Room Nurse',qualifications:'Qualifications not provided. Check the announcement.',expectedQuotes:0,family:'health'}
];
const outputs=fixtures.map(f=>{const result=brief(f);assert.equal(result.questions.length,3,f.id);const quotes=result.questions.filter(q=>q.quote);assert.equal(quotes.length,f.expectedQuotes,f.id);quotes.forEach(q=>{assert(f.qualifications.split(/\r?\n/).map(s=>s.trim()).includes(q.quote),f.id+' literal source');assert.equal(q.label,'From saved posting');});if(f.family)assert(result.questions.every(q=>q.kind===f.family),f.id+' conservative family');assert.equal(new Set(result.questions.map(q=>q.id)).size,3);assert.equal(result.employerQuestions.length,2);return {fixture:f.id,synthetic:true,role:f.role,savedExcerpt:f.qualifications,...result};});
const receipt={indexSHA256:crypto.createHash('sha256').update(source).digest('hex'),fixtures:outputs.length,source:'synthetic fixtures; no live posting quality claim',outputs};
if(process.env.TOPS_INTERVIEW_EVIDENCE){fs.mkdirSync(process.env.TOPS_INTERVIEW_EVIDENCE,{recursive:true});fs.writeFileSync(path.join(process.env.TOPS_INTERVIEW_EVIDENCE,'brief-quality-outputs.json'),JSON.stringify(receipt,null,2)+'\n');}
console.log('INTERVIEW BRIEF CONTENT PASS '+fixtures.length+' synthetic outputs: literal lines, restricted/OR/long/fragment exclusion, bounded role fallback and general ambiguity');
