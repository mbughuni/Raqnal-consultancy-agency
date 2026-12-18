import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

// The college photo folders (src/assets/*-assets) are excluded by .gitignore,
// so a fresh clone does not have them. Any image import whose file is missing
// is served as a placeholder instead of crashing the app. Once the real
// folders are copied in, the real images are used automatically.
const placeholder = path.resolve(__dirname, 'src/assets/placeholder.svg')
const missingImageFallback = () => ({
  name: 'missing-image-fallback',
  enforce: 'pre',
  resolveId(source, importer) {
    if (!importer || !/\.(jpe?g|png|webp|gif)$/i.test(source) || !source.startsWith('.')) return null
    const target = path.resolve(path.dirname(importer), source)
    return fs.existsSync(target) ? null : placeholder
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [missingImageFallback(), react(), tailwindcss()],
  define: {
    global: 'window', // 👈 this is the fix
  },
  assetsInclude: ['**/*.JPG'],
})
