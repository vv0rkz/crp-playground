const ROWS = 1500
const CARDS = 400
const COLUMNS = 4
const GAP = 12

const toggle = document.getElementById('toggle')
const blockBtn = document.getElementById('block')
const sidebar = document.getElementById('sidebar')
const content = document.getElementById('content')
const overlay = document.getElementById('overlay')
const fpsEl = document.getElementById('fps')
const droppedEl = document.getElementById('dropped')
const list = document.getElementById('list')
const grid = document.getElementById('grid')
const fitBtn = document.getElementById('fit')
const timingEl = document.getElementById('timing')
const meter = document.getElementById('meter')
const fill = document.getElementById('fill')
const raiseBtn = document.getElementById('raise')
const raiseStateEl = document.getElementById('raise-state')
const boxA = document.getElementById('box-a')

// Длинный список: чем больше узлов с переносимым текстом, тем дороже reflow.
const fragment = document.createDocumentFragment()
for (let i = 0; i < ROWS; i++) {
  const row = document.createElement('li')
  row.className = 'row'
  row.textContent =
    `#${i + 1} — строка списка с достаточно длинным текстом, чтобы браузеру ` +
    'приходилось заново раскладывать её по строкам при каждом изменении ширины контейнера.'
  fragment.append(row)
}
list.append(fragment)

const cardsFragment = document.createDocumentFragment()
for (let i = 0; i < CARDS; i++) {
  const card = document.createElement('div')
  card.className = 'card'
  card.textContent = `Карточка ${i + 1}. ` + 'Немного текста. '.repeat(2 + (i % 6))
  cardsFragment.append(card)
}
grid.append(cardsFragment)

// ────────────────────────────────────────────────────────────────
// Паттерн read → write: сначала все чтения, потом все записи.
// Между ними нет ни одной записи, поэтому очередь стилей разгребается
// один раз, а не на каждой итерации.
// ────────────────────────────────────────────────────────────────
function fitCards() {
  const started = performance.now()
  const cards = document.querySelectorAll('.card')

  // Сброс: снимаем ширину, проставленную прошлым нажатием.
  for (const card of cards) card.style.width = ''

  // ЧТЕНИЕ — ровно одно на весь вызов. Ответ не менялся бы и в цикле:
  // ширина сетки не зависит от ширины отдельной карточки.
  const width = grid.offsetWidth / COLUMNS - GAP + 'px'

  // ЗАПИСЬ — сплошным блоком, без единого чтения посередине.
  for (const card of cards) card.style.width = width

  report(cards.length, performance.now() - started)
}
// ────────────────────────────────────────────────────────────────

function report(count, ms) {
  timingEl.textContent = `${count} карточек за ${ms.toFixed(1)} мс`
  timingEl.classList.toggle('is-slow', ms > 50)
}

fitBtn.addEventListener('click', fitCards)

raiseBtn.addEventListener('click', () => {
  const raised = boxA.classList.toggle('raised')
  raiseStateEl.textContent = raised ? 'z-index: 10' : 'z-index: auto'
})

// ────────────────────────────────────────────────────────────────
// Индикатор обновляется каждый кадр. `width` — layout-свойство,
// `box-shadow` — paint-свойство: конвейер проходится целиком 60 раз
// в секунду, хотя на экране двигается одна полоска.
// ────────────────────────────────────────────────────────────────
function updateMeter(now) {
  const phase = Math.abs(Math.sin(now / 1200))

  fill.style.width = (10 + 90 * phase).toFixed(2) + '%'
  meter.style.boxShadow = `0 0 ${(20 + 50 * phase).toFixed(1)}px rgba(34, 197, 94, 0.65)`
}
// ────────────────────────────────────────────────────────────────

let isOpen = false
let last = performance.now()
let lastPrint = last
let dropped = 0

function setOpen(next) {
  isOpen = next
  sidebar.classList.toggle('is-open', isOpen)
  content.classList.toggle('is-shifted', isOpen)
  overlay.classList.toggle('is-open', isOpen)
  toggle.setAttribute('aria-expanded', String(isOpen))
  // Закрытая панель остаётся в DOM и остаётся отрисованной — убираем её
  // из таб-порядка и из дерева доступности через inert.
  sidebar.inert = !isOpen
  dropped = 0
}

toggle.addEventListener('click', () => setOpen(!isOpen))
overlay.addEventListener('click', () => setOpen(false))

// Синхронно занимаем main thread — имитация тяжёлого JS в реальном приложении.
blockBtn.addEventListener('click', () => {
  const until = performance.now() + 600
  while (performance.now() < until) {
    /* держим поток */
  }
})

// Счётчик кадров. Обновляем текст не чаще 4 раз в секунду: если писать в DOM
// каждый кадр, сам счётчик начнёт вносить вклад в то, что мы измеряем.
function tick(now) {
  const delta = now - last
  last = now

  updateMeter(now)

  if (delta > 20) dropped++

  if (now - lastPrint > 250) {
    lastPrint = now
    fpsEl.textContent = String(Math.round(1000 / delta))
    droppedEl.textContent = String(dropped)
  }

  requestAnimationFrame(tick)
}

requestAnimationFrame(tick)
