import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // server: { https: true } 이 줄을 제거하거나 주석처리
})