/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gov: {
          bg: '#F7F9FC',
          card: '#FFFFFF',
          primary: '#1E3A8A',
          secondary: '#0F766E',
          text: '#1F2937',
          textSecondary: '#6B7280',
          dark: {
            bg: '#111827',
            card: '#1F2937',
            text: '#E5E7EB',
          }
        },
        risk: {
          safe: '#16A34A',
          monitor: '#F59E0B',
          high: '#EA580C',
          critical: '#DC2626',
        }
      }
    },
  },
  plugins: [],
}
