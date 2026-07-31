# Roadmap — ты на ветке `v1.1-fixed`

Решение упражнения. Условие — на ветке `v1.1`.

- [x] **v0.1** — анимация боковой панели через layout-свойства вместо `transform`
- [x] **v0.2** — layout thrashing: чтение геометрии в цикле форсирует синхронный reflow
- [x] **v0.3** — repaint, промоушен в композитные слои, `contain` и `z-index`
- [x] **v1.0** — render-blocking CSS держит первый paint
- [x] **v1.1** — render-blocking JS в `<head>` останавливает парсинг HTML ← **ты здесь**
- **v1.2** — `async` вместо `defer` ломает порядок выполнения скриптов — дальше

Полный список версий и конвенция веток — в [docs/ROADMAP.md](docs/ROADMAP.md) на `main`.

Повторить упражнение: `git checkout v1.1` · Дальше: `git checkout v1.2`
