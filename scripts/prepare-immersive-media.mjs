import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'

// Reassemble the ordinary, seekable MP4 before Vite copies public assets.
const root = new URL('../', import.meta.url)
const source = (suffix) => new URL('media/immersive-journeys/midnight-express.part' + suffix, root)
const output = new URL('public/videos/immersive-journeys/midnight-express.mp4', root)
const bytes = Buffer.concat([readFileSync(source('0')), readFileSync(source('1'))])
const hash = createHash('sha256').update(bytes).digest('hex')
if (bytes.length !== 16518156 || hash !== 'a64cecd7eb624448f1f162c3a7eda430da08bb0283880171b2f2e08b14d8718e') {
  throw new Error('Midnight Express asset is incomplete or corrupted')
}
mkdirSync(dirname(fileURLToPath(output)), { recursive: true })
writeFileSync(output, bytes)
console.log('Prepared Midnight Express web video (' + bytes.length + ' bytes)')
