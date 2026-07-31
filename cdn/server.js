const express = require('express')
const net = require('net')
const path = require('path')

const app = express()
const INTERNAL_PORT = 5002
const PUBLIC_PORT = 5001

// Локально нет реального DNS/TCP/TLS хендшейка, поэтому эмулируем его цену
// TCP-прокси перед реальным сервером: каждое новое соединение придерживается
// на CONNECTION_DELAY_MS, прежде чем вообще подключиться к бэкенду.
const CONNECTION_DELAY_MS = 1500

app.get('/cdn-font.ttf', (req, res) => {
  res.set('Cache-Control', 'no-store')
  res.set('Access-Control-Allow-Origin', '*')
  res.set('Timing-Allow-Origin', '*')
  res.sendFile(path.join(__dirname, 'cdn-font.ttf'))
})

app.listen(INTERNAL_PORT, () => {
  console.log('"CDN" backend running on http://localhost:' + INTERNAL_PORT)
})

net
  .createServer((clientSocket) => {
    setTimeout(() => {
      const upstream = net.connect(INTERNAL_PORT, '127.0.0.1', () => {
        clientSocket.pipe(upstream)
        upstream.pipe(clientSocket)
      })
    }, CONNECTION_DELAY_MS)
  })
  .listen(PUBLIC_PORT, () => {
    console.log('"CDN" (delayed connection) running on http://localhost:' + PUBLIC_PORT)
  })
