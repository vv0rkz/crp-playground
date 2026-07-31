const express = require('express')
const app = express()

// В v0.x сеть ни при чём: всё интересное происходит уже после первого paint,
// в рантайме. Поэтому сервер здесь — просто раздача статики, без задержек.
app.use(express.static(__dirname))

app.listen(3000, () => {
  console.log('CRP Playground running on http://localhost:3000')
})
