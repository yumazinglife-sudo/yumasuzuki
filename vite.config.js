import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [react()],
  // Use IPv4: IPv6 loopback (::1) connections can be blocked locally.
  server: { host: '127.0.0.1' },
})
