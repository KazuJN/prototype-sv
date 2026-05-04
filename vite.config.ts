import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Production: https://sheinverse.kazux.design (root path; subdomain only).
export default defineConfig({
  plugins: [react()],
})
