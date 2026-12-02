/*
 * ======================================================================
 * KATEGORI : WARNA & GAYA
 * FILE     : tailwind.config.js
 * ISI      : Mendaftarkan warna & font ke Tailwind (nilai warna aslinya di src/index.css).
 * UBAH DI SINI KALAU : mau menambah font / nama warna baru
 * ======================================================================
 */

export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        // Satu sumber warna: nilai aslinya ada di index.css (:root)
        cream: "rgb(var(--color-cream) / <alpha-value>)",
        cocoa: "rgb(var(--color-cocoa) / <alpha-value>)",
        sun: "rgb(var(--color-sun) / <alpha-value>)",
        leaf: "rgb(var(--color-leaf) / <alpha-value>)",
        ember: "rgb(var(--color-ember) / <alpha-value>)",
        crust: "rgb(var(--color-crust) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Anton", "Oswald", "Impact", "sans-serif"],
        script: ['"Dancing Script"', "cursive"],
        sans: ['"DM Sans"', "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
      },
    },
  },
};
