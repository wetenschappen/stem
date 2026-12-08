import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  base: '/stem/',
  build: {
    rollupOptions: {
      input: {
        lesbord: fileURLToPath(new URL('./index.html', import.meta.url)),
        boyle: fileURLToPath(new URL('./leerpaden/boyle/index.html', import.meta.url)),
      },
    },
  },
})
