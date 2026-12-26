import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative assets work both at a domain root and under a GitHub Pages repository path.
  base: './',
  plugins: [react(), tailwindcss()],
})