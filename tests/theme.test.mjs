import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const css=readFileSync(new URL('../src/index.css',import.meta.url),'utf8')
function tokens(selector) {
  const start=css.indexOf(selector+' {')
  assert.ok(start!==-1,`Missing ${selector}`)
  const block=css.slice(start, css.indexOf('}', start))
  return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([,key,value])=>[key,value.trim()]))
}
const luminance=(hex)=>{
  assert.match(hex,/^#[0-9a-f]{6}$/i)
  const linear=[1,3,5].map(n=>parseInt(hex.slice(n,n+2),16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4)
  return linear[0]*.2126+linear[1]*.7152+linear[2]*.0722
}
const contrast=(a,b)=>(Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05)
const dark=tokens(':root[data-theme="dark"]')
assert.deepEqual(tokens(':root:not([data-theme])'),dark,'System dark mode must match explicit dark mode')
const checks=[
  ['navy','paper',4.5],['text','paper',4.5],['muted','paper',4.5],['green','paper',4.5],
  ['navy','surface',4.5],['text','surface',4.5],['muted','surface',4.5],['green','surface',4.5],
  ['navy','section-tint',4.5],['muted','section-tint',4.5],['green-dark','section-tint',4.5],
  ['navy','cream',4.5],['muted','cream',4.5],['green','cream',4.5],['green-dark','surface',4.5],
  ['action-fg','action-bg',4.5],['action-fg','action-hover',4.5],
  ['dive-ink','dive-tint-bg',4.5],['dive-accent','surface',4.5],['muted','dive-tint-bg',4.5],
  ['dive-action-fg','dive-action',4.5],['dive-action-fg','dive-action-hover',4.5],
  ['hero-button-fg','hero-button-bg',4.5],['hero-button-fg','hero-button-hover',4.5],
  ['field-border','surface',3],['gold','surface',3],['gold','paper',3]
]
let count=0
for(const [mode,palette] of [['light',tokens(':root')],['dark',dark]]) {
  for(const [fg,bg,min] of checks) {
    const ratio=contrast(palette[fg],palette[bg])
    assert.ok(ratio>=min,`${mode}: ${fg} on ${bg} contrast ${ratio.toFixed(2)} < ${min}`)
    count++
  }
}
console.log(`Passed ${count} semantic contrast checks and system/explicit dark palette consistency.`)
