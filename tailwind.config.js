/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#050C1B',
          900: '#0A1628',
          800: '#112240',
          700: '#1D3557',
        },
        royal: {
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#1E40AF',
        },
        cyan: {
          400: '#22D3EE',
          500: '#06B6D4',
        },
        silver: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(10, 22, 40, 0.08)',
        'glass-lg': '0 20px 50px -12px rgba(10, 22, 40, 0.16)',
        'card-hover': '0 24px 48px -12px rgba(29, 78, 216, 0.14)',
      },
      backgroundImage: {
        'corporate-grid': 'radial-gradient(rgba(29, 78, 216, 0.08) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
