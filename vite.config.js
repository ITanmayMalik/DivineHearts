import { defineConfig } from 'vite'

// Put the small stylesheet inside the HTML and preload the fonts, so nothing blocks first paint.
const inlineCss = () => ({
  name: 'inline-css',
  enforce: 'post',
  apply: 'build',
  generateBundle(_, bundle) {
    const html = bundle['index.html']
    if (!html) return
    for (const [name, file] of Object.entries(bundle)) {
      if (!name.endsWith('.css')) continue
      html.source = html.source.replace(new RegExp(`<link rel="stylesheet"[^>]*href="/${name}">`), () => `<style>${file.source.trim()}</style>`)
      delete bundle[name]
    }
    const fonts = Object.keys(bundle).filter((n) => n.endsWith('.woff2'))
    html.source = html.source.replace('<style>', () => fonts.map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin>`).join('') + '<style>')
  },
})

export default defineConfig({ plugins: [inlineCss()], build: { assetsInlineLimit: 0 } })
