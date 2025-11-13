import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import eslint from 'vite-plugin-eslint';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),eslint({
    cache: false,
    // include: ['src/**/*.js', 'src/**/*.jsx'],
    include: [
      'src/components/modules/**/*.{js,jsx}',
      // 'src/components/Button.jsx',
    ],
    exclude: ['node_modules'],
  })],
})
