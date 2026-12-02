/*
 * ======================================================================
 * KATEGORI : PENGATURAN PROYEK
 * FILE     : .eslintrc.cjs
 * ISI      : Aturan pemeriksa gaya kode (lint).
 * UBAH DI SINI KALAU : hampir tidak pernah
 * ======================================================================
 */

module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
  },
}
