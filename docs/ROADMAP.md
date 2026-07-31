# Roadmap — ты на ветке `v0.2`

Условие упражнения. Решение — на ветке `v0.2-fixed`.

- [x] **v0.1** — анимация боковой панели через layout-свойства вместо `transform`
- [ ] **v0.2** — layout thrashing: чтение геометрии в цикле форсирует синхронный reflow ← **ты здесь**
- **v0.3** — repaint, промоушен в композитные слои, `contain` и `z-index` — дальше

Полный список версий и конвенция веток — в [docs/ROADMAP.md](docs/ROADMAP.md) на `main`.

Начать заново: `git checkout v0.2` · Решение: `git diff v0.2 v0.2-fixed` · Дальше: `git checkout v0.3`
