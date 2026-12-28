import { createHash } from 'node:crypto'
import { readdir, stat } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, normalizePath, type Plugin } from 'vite'

function weddingPhotos(): Plugin {
  let root: string
  return {
    name: 'wedding-photos',
    apply: 'build',
    enforce: 'pre',
    configResolved(config) { root = config.root },
    async load(id) {
      // Replace the development glob before Vite can bundle any original photos.
      if (id !== normalizePath(resolve(root, 'src/photoSources.ts'))) return
      const { default: sharp } = await import('sharp')
      const folder = join(root, 'src/photos')
      const covers = (await readdir(folder)).filter(name => /^main\.(jpe?g|png|webp|avif)$/i.test(name))
      if (covers.length > 1) this.error('src/photos에 main 사진을 한 장만 남겨 주세요.')
      const files = (await readdir(join(folder, 'gallery')))
        .filter(name => !name.startsWith('.') && /\.(jpe?g|png|webp|avif)$/i.test(name))
        .sort((a, b) => a.localeCompare(b, 'ko', { numeric: true }))

      let original = 0
      let output = 0
      const encode = async (file: string, kind: 'cover' | 'thumb' | 'full') => {
        const [width, height, quality] = {
          cover: [1200, 1500, 84],
          thumb: [480, 600, 76],
          full: [1600, 1600, 82],
        }[kind]
        const source = await sharp(file).autoOrient()
          .resize({ width, height, fit: kind === 'full' ? 'inside' : 'cover', withoutEnlargement: true })
          .webp({ quality }).toBuffer()
        const hash = createHash('sha256').update(source).digest('hex').slice(0, 16)
        const fileName = 'assets/photos/' + kind + '-' + hash + '.webp'
        this.emitFile({ type: 'asset', fileName, source })
        output += source.length
        return fileName
      }

      let cover = ''
      if (covers.length) {
        const file = join(folder, covers[0])
        original += (await stat(file)).size
        cover = await encode(file, 'cover')
      }
      const gallery = []
      // Process one photo at a time to keep peak memory low for studio originals.
      for (const name of files) {
        const file = join(folder, 'gallery', name)
        original += (await stat(file)).size
        gallery.push({ thumb: await encode(file, 'thumb'), full: await encode(file, 'full') })
      }
      if (original) console.log('사진 최적화 완료', Math.round(original / 1024), 'KB →', Math.round(output / 1024), 'KB')
      return [
        'const base = import.meta.env.BASE_URL;',
        'export const cover = ' + (cover ? 'base + ' + JSON.stringify(cover) : 'undefined') + ';',
        'export const gallery = ' + JSON.stringify(gallery) + '.map(p => ({thumb:base+p.thumb,full:base+p.full}));',
      ].join('\n')
    },
  }
}

export default defineConfig({
  plugins: [weddingPhotos(), react()],
})
