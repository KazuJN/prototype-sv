import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Public URL: https://prototype.kazux.design/sheinverse/ — assets use this prefix.
export default defineConfig({
  plugins: [react()],
  base: '/sheinverse/',
})
