# Roadmap — ты на ветке `v1.0`

Условие упражнения. Решение — на ветке `v1.0-fixed`.

- [x] **v0.1** — анимация боковой панели через layout-свойства вместо `transform`
- [x] **v0.2** — layout thrashing: чтение геометрии в цикле форсирует синхронный reflow
- [x] **v0.3** — repaint, промоушен в композитные слои, `contain` и `z-index`
- [ ] **v1.0** — render-blocking CSS держит первый paint ← **ты здесь**
- **v1.1** — render-blocking JS в `<head>` останавливает парсинг HTML — дальше

Полный список версий и конвенция веток — в [docs/ROADMAP.md](docs/ROADMAP.md) на `main`.

Начать заново: `git checkout v1.0` · Решение: `git diff v1.0 v1.0-fixed` · Дальше: `git checkout v1.1`
