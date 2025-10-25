import defaultTheme from 'tailwindcss/defaultTheme';
import formsPlugin from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
  ],
  darkMode: 'class', // Mengaktifkan mode gelap berbasis class
  theme: {
    extend: {
      // Menambahkan font kustom
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        serif: ['Playfair Display', ...defaultTheme.fontFamily.serif],
      },
      // Mendefinisikan palet warna kustom
      colors: {
        // Warna utama (Maroon)
        primary: '#8C1D18',
        'dark-primary': '#D12F26',

        // Warna sekunder (Gold/Yellow)
        secondary: '#EAB308',
        'dark-secondary': '#FCD34D',
        
        // Warna aksen (Soft Brown)
        accent: '#BFA58C',
        'dark-accent': '#E0D2C2',

        // Warna netral (Dark Charcoal/Brown)
        neutral: '#3D2C2A',
        'dark-neutral': '#D1D5DB', // Teks terang di bg gelap

        // Warna dasar (Background dan Teks)
        'base-100': '#FDFBFA',
        'base-content': '#3D2C2A',
        'dark-base-100': '#1C1917', // Latar belakang mode gelap
        'dark-base-content': '#F7F4F2', // Teks mode gelap
        
        // Warna semantik
        info: {
          DEFAULT: '#3B82F6',
          dark: '#60A5FA' // Contoh definisi .dark kustom
        },
        success: {
          DEFAULT: '#22C55E',
          dark: '#4ADE80'
        },
        // Sesuai permintaan: 'warning' dengan sub-key 'dark'
        warning: {
          DEFAULT: '#D9777F',
          dark: '#B36067'
        },
        danger: {
          DEFAULT: '#EF4444',
          dark: '#F87171'
        },
      }
    },
  },
  plugins: [
    formsPlugin, // Mendaftarkan plugin form
  ],
}
