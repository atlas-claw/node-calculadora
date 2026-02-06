import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({ base: '/node-calculadora/', plugins: [react()], server: { port: 5173 } })
