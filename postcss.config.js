const tailwindcss = require('tailwindcss')
const pxtorem = require('postcss-pxtorem')

module.exports = {
  plugins: [
    tailwindcss(),
    pxtorem({
      rootValue: 16,
      unitPrecision: 5,
      propList: ['font', 'font-size'],
      selectorBlackList: ['html', 'ignore-to-rem'],
      replace: true,
      mediaQuery: false,
      minPixelValue: 0,
      exclude: [/node_modules/i, /frontend[/\\]styles\.css/i],
    }),
  ],
}
