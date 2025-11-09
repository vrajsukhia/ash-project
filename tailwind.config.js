/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          25: '#f5f9ff',
          50: '#eff5ff',
          100: '#dbeafe',
          200: '#bfddfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e3a8a',
          900: '#172554',
        },
      },
      boxShadow: {
        soft: '0 18px 35px -25px rgba(15, 23, 42, 0.45)',
        elevated: '0 28px 60px -35px rgba(37, 99, 235, 0.45)',
      },
      fontFamily: {
        sans: ["'Inter'", 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '1.15rem',
      },
      backgroundImage: {
        'mesh-light':
          'radial-gradient(circle at 20% 20%, rgba(59,130,246,0.18), transparent 45%), radial-gradient(circle at 80% 0%, rgba(20,184,166,0.18), transparent 40%), radial-gradient(circle at 50% 80%, rgba(99,102,241,0.14), transparent 45%)',
      },
    },
  },
  plugins: [],
};
