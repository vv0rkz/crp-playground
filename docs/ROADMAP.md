# Roadmap — ты на ветке `v2.1`

Условие упражнения. Решение — на ветке `v2.1-fixed`.

- [x] **v0.1** — анимация боковой панели через layout-свойства вместо `transform`
- [x] **v0.2** — layout thrashing: чтение геометрии в цикле форсирует синхронный reflow
- [x] **v0.3** — repaint, промоушен в композитные слои, `contain` и `z-index`
- [x] **v1.0** — render-blocking CSS держит первый paint
- [x] **v1.1** — render-blocking JS в `<head>` останавливает парсинг HTML
- [x] **v1.2** — `async` вместо `defer` ломает порядок выполнения скриптов
- [x] **v2.0** — CSSOM блокирует выполнение JS, даже если скрипт не трогает стили
- [ ] **v2.1** — шрифт без `font-display` прячет текст (FOIT) ← **ты здесь**
- **v3.0** — LCP-картинка грузится поздно, нет preload/`fetchpriority` — дальше

Полный список версий и конвенция веток — в [docs/ROADMAP.md](docs/ROADMAP.md) на `main`.

Начать заново: `git checkout v2.1` · Решение: `git diff v2.1 v2.1-fixed` · Дальше: `git checkout v3.0`
