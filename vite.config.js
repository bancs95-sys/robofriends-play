import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/robofriends-play/',
  test: {
    globals: true,
    environment: 'node',
  },
})
