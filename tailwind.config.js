// Menggunakan format ESM untuk impor plugin
import formsPlugin from '@tailwindcss/forms';
import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html"
  ],
  // Mengaktifkan mode gelap berbasis 'class'
  darkMode: 'class',
  theme: {
    extend: {
      // Definisi font kustom sesuai desain
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        serif: ['Playfair Display', ...defaultTheme.fontFamily.serif],
      },
      // Definisi palet warna lengkap
      colors: {
        // Warna utama (Maroon)
        primary: {
          DEFAULT: '#A62C2C',
          dark: '#C74B4B' // Varian lebih cerah untuk dark mode
        },
        // Warna sekunder (Beige/Off-white)
        secondary: {
          DEFAULT: '#FAF7F5',
          dark: '#2D2D2D' // Varian abu-abu tua untuk dark mode
        },
        // Warna aksen (Coklat Tua)
        accent: {
          DEFAULT: '#3B2317',
          dark: '#E0C9BB' // Varian beige cerah untuk teks di dark mode
        },
        // Warna dasar UI
        'base-100': {
          DEFAULT: '#FAF7F5', // Background utama light mode
          dark: '#1F1F1F'  // Background utama dark mode
        },
        'base-content': {
          DEFAULT: '#3B2317', // Teks utama light mode
          dark: '#F0E9E5'  // Teks utama dark mode
        },
        neutral: {
          DEFAULT: '#D6D3D1', // Border/placeholder light mode
          dark: '#57534E'  // Border/placeholder dark mode
        },
        // Warna semantik tambahan
        info: {
          DEFAULT: '#3B82F6',
          dark: '#60A5FA'
        },
        success: {
          DEFAULT: '#10B981',
          dark: '#34D399'
        },
        warning: {
          DEFAULT: '#F59E0B',
          dark: '#FBBF24'
        },
        danger: {
          DEFAULT: '#EF4444',
          dark: '#F87171'
        },
      }
    },
  },
  plugins: [
    // Mendaftarkan plugin form
    formsPlugin,
  ],
}
