// Rebuilds binary files (images, PDF) in public/ from the base64 text files in assets/.
// Lets the whole project be shared as plain text. Runs automatically before `dev` and `build`.
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'assets')
const out = join(root, 'public')

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
}

for (const file of walk(src).filter((f) => f.endsWith('.b64'))) {
  const target = join(out, relative(src, file).slice(0, -'.b64'.length))
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, Buffer.from(readFileSync(file, 'utf8').replace(/\s+/g, ''), 'base64'))
  console.log(`decoded ${relative(root, target)}`)
}
