const express = require('express')
const path = require('path')
const app = express()

const CSS_DELAY_MS = 3000
const APP_DELAY_MS = 200
const UTILS_DELAY_MS = 2000
const HERO_DELAY_MS = 2500
const FONT_DELAY_MS = 2500

app.get('/styles.css', (req, res) => {
  // Симулируем тяжёлый/медленный стиль (шрифты, много правил, CDN и т.д.)
  // без необходимости реально throttle-ить сеть.
  setTimeout(() => {
    res.set('Cache-Control', 'no-store')
    res.sendFile(path.join(__dirname, 'styles.css'))
  }, CSS_DELAY_MS)
})

app.get('/app.js', (req, res) => {
  setTimeout(() => {
    res.set('Cache-Control', 'no-store')
    res.sendFile(path.join(__dirname, 'app.js'))
  }, APP_DELAY_MS)
})

app.get('/utils.js', (req, res) => {
  // Симулируем тяжёлую библиотеку (много кода, CDN и т.д.) —
  // грузится заметно дольше, чем app.js, который от неё зависит.
  setTimeout(() => {
    res.set('Cache-Control', 'no-store')
    res.sendFile(path.join(__dirname, 'utils.js'))
  }, UTILS_DELAY_MS)
})

app.get('/hero.svg', (req, res) => {
  setTimeout(() => {
    res.set('Cache-Control', 'no-store')
    res.sendFile(path.join(__dirname, 'hero.svg'))
  }, HERO_DELAY_MS)
})

app.get('/custom-font.ttf', (req, res) => {
  setTimeout(() => {
    res.set('Cache-Control', 'no-store')
    res.sendFile(path.join(__dirname, 'custom-font.ttf'))
  }, FONT_DELAY_MS)
})

app.use(express.static(__dirname))

app.listen(3000, () => {
  console.log('CRP Playground running on http://localhost:3000')
})
