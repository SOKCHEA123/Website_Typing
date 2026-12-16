/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          DEFAULT: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        crimson: {
          800: '#260b06',
          900: '#1b0605',
          950: '#120302',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'sans-serif',
          '"Kantumruy Pro"',
          '"Noto Sans Khmer"',
        ],
        // អត្ថបទខ្មែរទូទៅ
        khmer: [
          '"Kantumruy Pro"',
          '"Noto Sans Khmer"',
          'Battambang',
          'sans-serif',
        ],
        // ចំណងជើង H1 បែប Arena / Heritage ទាក់ទាញ
        ancient: [
          '"Kdam Thmor Pro"',
          '"Konkhmer Sleokchher"',
          '"Kantumruy Pro"',
          'sans-serif',
        ],
        display: [
          '"Kdam Thmor Pro"',
          '"Konkhmer Sleokchher"',
          '"Kantumruy Pro"',
          'sans-serif',
        ],
        // បើចង់បានបែបអក្សរបុរាណរាជវង្ស
        moul: [
          'Moul',
          'Moulpali',
          '"Khmer OS Muol Light"',
          '"Kantumruy Pro"',
          'serif',
        ],
        body: [
          '"Kantumruy Pro"',
          '"Noto Sans Khmer"',
          'Battambang',
          'sans-serif',
        ],
      },
      lineHeight: {
        khmer: '1.95',
        khmerRelaxed: '2.1',
        khmerDisplay: '1.95',
      },
      letterSpacing: {
        khmer: '0em',
      },
    },
  },
  plugins: [],
};