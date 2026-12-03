/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class', '.ur-dark'],
  content: [
    './src/renderer/**/*.{vue,ts,tsx,js,jsx,html}',
  ],
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
