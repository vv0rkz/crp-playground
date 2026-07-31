# Roadmap — ты на ветке `v1.2`

Условие упражнения. Решение — на ветке `v1.2-fixed`.

- [x] **v0.1** — анимация боковой панели через layout-свойства вместо `transform`
- [x] **v0.2** — layout thrashing: чтение геометрии в цикле форсирует синхронный reflow
- [x] **v0.3** — repaint, промоушен в композитные слои, `contain` и `z-index`
- [x] **v1.0** — render-blocking CSS держит первый paint
- [x] **v1.1** — render-blocking JS в `<head>` останавливает парсинг HTML
- [ ] **v1.2** — `async` вместо `defer` ломает порядок выполнения скриптов ← **ты здесь**
- **v2.0** — CSSOM блокирует выполнение JS, даже если скрипт не трогает стили — дальше

Полный список версий и конвенция веток — в [docs/ROADMAP.md](docs/ROADMAP.md) на `main`.

Начать заново: `git checkout v1.2` · Решение: `git diff v1.2 v1.2-fixed` · Дальше: `git checkout v2.0`
