import { readCode } from './hearts.mjs'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import sharp from 'sharp'
import { build } from 'vite'

const root = await mkdtemp(join(tmpdir(), 'invitation-test-'))
try {
  const photos = join(root, 'src/photos')
  await mkdir(join(photos, 'gallery'), { recursive: true })
  await writeFile(join(root, 'index.html'), '<script type="module" >import {cover,gallery} from "/src/photoSources.ts"; window.urls = [cover,gallery]</script>')
  await writeFile(join(root, 'src/photoSources.ts'), 'throw Error("unoptimized")')
  const original = await sharp({ create: { width: 2400, height: 1800, channels: 3, background: '#abc' } })
    .withMetadata({ orientation: 6 }).jpeg().toBuffer()
  const main = join(photos, 'main.JPG')
  await writeFile(main, original)
  await writeFile(join(photos, 'gallery/01.jpg'), original)
  const result = await build({
    root, configFile: resolve('vite.config.ts'), build: { write: false },
  })
  const images = result.output.filter(asset => asset.fileName.endsWith('.webp'))
  assert.equal(images.length, 3)
  const code = result.output.find(asset => asset.type === 'chunk').code
  for (const image of images) assert.ok(code.includes(image.fileName))
  for (const image of images) {
    const meta = await sharp(image.source).metadata()
    const kind = image.fileName.split('/').pop().split('-')[0]
    const dimensions = { cover: [1200, 1500], thumb: [480, 600], full: [1200, 1600] }
    assert.deepEqual([meta.width, meta.height], dimensions[kind])
    assert.equal(meta.exif, undefined)
    assert.equal(meta.format, 'webp')
  }
  assert.deepEqual(await readFile(main), original)
  const run = url => execFileSync(process.execPath, [resolve('scripts/qr.mjs'), url], { cwd: root, stdio: 'pipe' })
  assert.throws(() => run('https://preview.example.pages.dev'))
  run('https://example.pages.dev')
  assert.match(await readFile(join(root, 'print/invitation.svg'), 'utf8'), /<svg/)
  assert.equal((await sharp(join(root, 'print/invitation.png')).metadata()).format, 'png')
  for (const style of ['olive', 'rose']) {
    for (const extension of ['svg', 'png']) {
      const file = join(root, 'print/invitation-' + style + '.' + extension)
      const heart = join(root, 'print/heart-' + style + '.' + extension)
      assert.equal(await readCode(heart, 400), 'https://example.pages.dev/')
      assert.equal(await readCode(file, 300), 'https://example.pages.dev/')
    }
  }
  console.log('Photo and QR checks passed')
} finally {
  await rm(root, { recursive: true, force: true })
}
