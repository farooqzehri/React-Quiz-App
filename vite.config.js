import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),   tailwindcss()],
  base: process.env.BASE_VITE_PATH || '/React-Quiz-App',
})
