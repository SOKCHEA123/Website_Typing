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
        sans: ['"Times New Roman"', 'Times', 'serif'],
        khmer: ['Battambang', '"Khmer OS Battambang"', 'sans-serif'],
        moul: ['Moul', '"Khmer OS Muol Light"', '"Khmer OS Muol"', 'serif'],
        ancient: ['"Konkhmer Sleokchher"', 'Taprom', '"Khmer OS Muol Light"', 'serif'],
      },
    },
  },
  plugins: [],
};