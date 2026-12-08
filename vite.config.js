import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'
import { lessons } from './src/data/catalog.js'

const fromRoot = path => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  plugins: [vue()],
  base: '/stem/',
  build: {
    rollupOptions: {
      input: {
        start: fromRoot('./index.html'),
        lessen: fromRoot('./lessen/index.html'),
        ...Object.fromEntries(lessons.map(lesson => [`abc-${lesson.id}`, fromRoot(`${lesson.path}index.html`)])),
        boyle: fromRoot('./leerpaden/boyle/index.html'),
      },
    },
  },
})
