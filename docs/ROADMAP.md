# Roadmap — ты на ветке `v0.3`

Условие упражнения. Решение — на ветке `v0.3-fixed`.

- [x] **v0.1** — анимация боковой панели через layout-свойства вместо `transform`
- [x] **v0.2** — layout thrashing: чтение геометрии в цикле форсирует синхронный reflow
- [ ] **v0.3** — repaint, промоушен в композитные слои, `contain` и `z-index` ← **ты здесь**
- **v1.0** — render-blocking CSS держит первый paint — дальше

Полный список версий и конвенция веток — в [docs/ROADMAP.md](docs/ROADMAP.md) на `main`.

Начать заново: `git checkout v0.3` · Решение: `git diff v0.3 v0.3-fixed` · Дальше: `git checkout v1.0`
