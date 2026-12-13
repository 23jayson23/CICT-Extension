/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FDF2F3', 100: '#FBE1E4', 200: '#F6C0C7', 300: '#EE92A0',
          500: '#DC2A45', 600: '#C8102E', 700: '#A00D25', 800: '#7C0B1E', 900: '#4E0712',
        },
        ink: { DEFAULT: '#15132B', soft: '#4A4862', muted: '#6E6C85' },
        navy: { 800: '#1A1638', 900: '#0E0B26' },
        gold: { 300: '#E8CF7A', 500: '#C9A227' },
        surface: '#F6F6F9',
        line: '#E7E6EE',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(21,19,43,.04), 0 8px 24px -12px rgba(21,19,43,.12)',
        lift: '0 2px 4px rgba(21,19,43,.05), 0 18px 40px -16px rgba(21,19,43,.22)',
      },
    },
  },
  plugins: [],
};
