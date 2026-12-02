/*
 * ======================================================================
 * KATEGORI : PENGATURAN PROYEK
 * FILE     : vite.config.ts
 * ISI      : Pengaturan Vite (alat build) + penerusan /api ke server saat development.
 * UBAH DI SINI KALAU : hampir tidak pernah
 * ======================================================================
 */

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Saat `npm run dev`, permintaan /api diteruskan ke server API (server/index.js)
    proxy: {
      '/api': 'http://localhost:3001',
      '/uploads': 'http://localhost:3001',
    },
  },
})
