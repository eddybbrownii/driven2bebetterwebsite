import assert from 'node:assert/strict'
import { lifeChoices } from '../src/data/lifeChoices.js'
import { evaluateLifeChoices } from '../server/lifeChoicesScoring.js'
import { POST } from '../api/life-choices.js'

const high = { schedule:'adjust', break:'notice', evening:'decompress', setback:'review' }
const middle = { schedule:'protect', break:'move', evening:'ritual', setback:'continue' }
const low = { schedule:'wait', break:'carryon', evening:'next', setback:'abandon' }

assert.equal(evaluateLifeChoices(high).title, 'Adapting with intention')
assert.equal(evaluateLifeChoices(middle).title, 'Finding your rhythm')
assert.equal(evaluateLifeChoices(low).title, 'Making room for small changes')
assert.equal(evaluateLifeChoices(low).strength, null)
assert.equal(evaluateLifeChoices(high).strength, 'Making space on busy days')

let count = 0
function checkAll(answers, i) {
  if (i === lifeChoices.length) {
    const result = evaluateLifeChoices(answers)
    assert.ok(result?.title && result.description && result.experiment && result.focus)
    assert.ok(!Object.hasOwn(result,'score') && !Object.hasOwn(result,'weights'))
    count++
    return
  }
  const q = lifeChoices[i]
  for (const { id } of q.options) checkAll({ ...answers, [q.id]:id }, i+1)
}
checkAll({}, 0)
assert.equal(count, 256)
for (const invalid of [null, [], {}, {...high,bad:'unknown'}, {...high,break:'unknown'}, {...high,evening:2}]) {
  assert.equal(evaluateLifeChoices(invalid), null)
}

const request = (body, contentType='application/json') => new Request('https://example.com/api/life-choices', {
  method:'POST', headers:{'Content-Type':contentType}, body:typeof body === 'string' ? body : JSON.stringify(body)
})
let reply = await POST(request({answers:high}))
assert.equal(reply.status, 200)
assert.equal(reply.headers.get('cache-control'), 'no-store')
assert.deepEqual(await reply.json(), { ok:true, result:evaluateLifeChoices(high) })
for (const body of [{answers:null}, {answers:high,email:'someone@example.test'}, {answers:{...high,break:'bad'}}, 'not json']) {
  reply = await POST(request(body))
  assert.equal(reply.status, 400)
}
assert.equal((await POST(request('x'.repeat(1025)))).status, 413)
assert.equal((await POST(request({answers:high},'text/plain'))).status, 415)
console.log('Passed all 256 combinations, score profiles, validation and anonymous endpoint tests.')
