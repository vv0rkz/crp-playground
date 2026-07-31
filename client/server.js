const express = require('express')
const path = require('path')
const app = express()

const CSS_DELAY_MS = 3000
const JS_DELAY_MS = 2000

app.get('/styles.css', (req, res) => {
  // Симулируем тяжёлый/медленный стиль (шрифты, много правил, CDN и т.д.)
  // без необходимости реально throttle-ить сеть.
  setTimeout(() => {
    res.set('Cache-Control', 'no-store')
    res.sendFile(path.join(__dirname, 'styles.css'))
  }, CSS_DELAY_MS)
})

app.get('/app.js', (req, res) => {
  // Симулируем тяжёлый сторонний скрипт (аналитика, виджет и т.д.)
  setTimeout(() => {
    res.set('Cache-Control', 'no-store')
    res.sendFile(path.join(__dirname, 'app.js'))
  }, JS_DELAY_MS)
})

app.use(express.static(__dirname))

app.listen(3000, () => {
  console.log('CRP Playground running on http://localhost:3000')
})
