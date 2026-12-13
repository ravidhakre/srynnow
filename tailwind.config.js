/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#123B72',
          blue: '#2468A8',
          orange: '#F58220',
          orangeHover: '#E07010',
          lightBlue: '#EFF6FC',
          lightOrange: '#FFF4E9',
          ink: '#172B45',
          muted: '#65758B',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(18, 59, 114, 0.08)',
        card: '0 10px 30px -10px rgba(18, 59, 114, 0.12)',
        elevated: '0 20px 44px -16px rgba(18, 59, 114, 0.18)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
    },
  },
  plugins: [],
};
