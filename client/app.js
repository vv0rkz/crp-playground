const ROWS = 3000

const toggle = document.getElementById('toggle')
const blockBtn = document.getElementById('block')
const sidebar = document.getElementById('sidebar')
const content = document.getElementById('content')
const overlay = document.getElementById('overlay')
const fpsEl = document.getElementById('fps')
const droppedEl = document.getElementById('dropped')
const list = document.getElementById('list')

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

  if (delta > 20) dropped++

  if (now - lastPrint > 250) {
    lastPrint = now
    fpsEl.textContent = String(Math.round(1000 / delta))
    droppedEl.textContent = String(dropped)
  }

  requestAnimationFrame(tick)
}

requestAnimationFrame(tick)
