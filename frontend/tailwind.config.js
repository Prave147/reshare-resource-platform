/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981', // emerald-500
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        affordable: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#f59e0b', // amber-500
          600: '#d97706',
          700: '#b45309',
        },
        delivery: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6', // blue-500
          600: '#2563eb',
          700: '#1d4ed8',
        }
      }
    },
  },
  plugins: [],
}
