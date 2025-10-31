import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Set base to the repo name so the app works when served from GitHub Pages
export default defineConfig({
  base: '/student-dashboard/',
  plugins: [react()]
})
