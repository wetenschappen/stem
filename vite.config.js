import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'
import { lessons } from './src/data/catalog.js'

const fromRoot = path => fileURLToPath(new URL(path, import.meta.url))
const lessonInputs = lessons.flatMap(lesson => [
  [`abc-${lesson.id}`, fromRoot(`${lesson.path}index.html`)],
  ...(lesson.guidedPath ? [[`guided-${lesson.id}`, fromRoot(`${lesson.guidedPath}index.html`)]] : []),
])

export default defineConfig({
  plugins: [vue()],
  base: '/stem/',
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        start: fromRoot('./index.html'),
        lessen: fromRoot('./lessen/index.html'),
        ...Object.fromEntries(lessonInputs),
      },
    },
  },
})
