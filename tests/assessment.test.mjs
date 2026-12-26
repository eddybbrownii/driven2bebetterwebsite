import assert from 'node:assert/strict'
import { getResult,questions,tracks } from '../src/data/assessment.js'
import { GET,POST } from '../api/assessment-lead.js'
for (const key of Object.keys(tracks)) {
 const answers=Object.fromEntries(questions.map(q=>[q.id,Math.max(0,q.options.findIndex(o=>o.track===key))]))
 assert.equal(getResult(answers).track,key)
 assert.equal(getResult(answers).time,'2 minutes')
}
let combinations=0
for(let i=0;i<4096;i++){
 let j=i; const answers={}
 for(const question of questions){answers[question.id]=j%4;j=Math.floor(j/4)}
 assert.ok(Object.hasOwn(tracks,getResult(answers).track))
 combinations++
}
const payload={email:'Test@Example.test',firstName:'Test',interest:'road',consent:true}
const req=(body=payload,origin='https://site.example')=>new Request('https://site.example/api/assessment-lead',{method:'POST',headers:{'Origin':origin,'Host':'site.example','Content-Type':'application/json'},body:JSON.stringify(body)})
assert.equal((await GET()).status,200)
assert.deepEqual(await (await GET()).json(),{enabled:false})
assert.equal((await POST(req())).status,503)
Object.assign(process.env,{MAILCHIMP_API_KEY:'fake-us1',MAILCHIMP_AUDIENCE_ID:'abc123',MAILCHIMP_CAPTURE_ENABLED:'true'})
assert.deepEqual(await (await GET()).json(),{enabled:true})
assert.equal((await POST(req({...payload,consent:false}))).status,400)
assert.equal((await POST(req({...payload,interest:'__proto__'}))).status,400)
assert.equal((await POST(req(payload,'https://untrusted.example'))).status,403)
let calls=0
globalThis.fetch=async (url,options)=>{
 calls++
 assert.equal(url,'https://us1.api.mailchimp.com/3.0/lists/abc123/members')
 const data=JSON.parse(options.body)
 assert.equal(data.status,'pending')
 assert.equal(data.email_address,'test@example.test')
 assert.deepEqual(data.tags,['D2BB Source: Assessment','D2BB Interest: Road-Ready Wellness'])
 assert.equal(data.merge_fields.FNAME,'Test')
 assert.ok(!('answers' in data))
 return new Response('{}',{status:200})
}
assert.equal((await POST(req())).status,200)
assert.equal((await POST(req({...payload,website:'bot'}))).status,200)
assert.equal(calls,1)
globalThis.fetch=async()=>Response.json({title:'Member Exists'},{status:400})
assert.equal((await POST(req())).status,200)
globalThis.fetch=async()=>Response.json({title:'Invalid'},{status:401})
assert.equal((await POST(req())).status,502)
console.log('Passed:',combinations,'assessment combinations; all four tracks; disabled, consent, invalid, origin, mock opt-in, duplicate, bot and failure API paths.')
