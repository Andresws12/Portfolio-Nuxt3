# Log

## 2026-12-18
- Nueva ADR en borrador `/decisions/0009-blog.md`: posts en Markdown convertidos en el build, SEO de artículo, bilingües y voz propia.
- Nueva guía de voz del blog (`/process/blog-voice.md`), que registra las correcciones del usuario.
- Nuevo flujo y lista de un post del blog (`/process/blog-post-checklist.md`).
- `vision.md`: el blog sale de «Fuera de alcance».
- Q13 añadida a preguntas abiertas: imágenes en posts, imagen Open Graph por post, resaltado de código y páginas por etiqueta.

## 2026-12-08
- Cierre de sesión: lotes 1 y 3 de la auditoría tras el rediseño registrados; plan del rediseño y `AGENTS.md` con el estado «en producción».
- Rediseño en producción (`main` en 922a22f). Nueva `/product/audit-post-redesign.md`: hallazgos de SEO, accesibilidad, CSS y rendimiento sobre producción y lotes de trabajo.
- Fase C del rediseño hecha (componentes y páginas, tema por sistema): plan del rediseño actualizado y bitácora `rediseno-fase-c`.
- Q12 resuelta (tema inicial por preferencia del sistema); plan del rediseño con «Cómo retomar»; `pnpm contrast`; `AGENTS.md` y README al día.
- Dirección visual B aprobada y documentada con capturas (`design/reference/`); plan de implementación del rediseño (`/product/redesign-plan.md`); fase B hecha (tokens y fuentes en la app, bitácora `fase-b-fundamentos`).
- Dirección visual del rediseño y prototipo estático en `design/prototype/` (rama `redesign`).
- Nuevo `/research/ai-frontend-distinctive-design-2026-12.md`: diseño distintivo con IA, CSS moderno, fuentes OFL y checklist anti-slop para el rediseño.
- Q7 resuelta: rediseño completo conservando la idea (tres temas, es/en, trabajos y personaje).
- Creado el traspaso a la iteración visual (`/product/visual-iteration-handoff.md`).
- Paso 10: README reescrito, comparación con la línea base (`/product/result-vs-baseline.md`) y notas de aplicación en las ADR 0003, 0006, 0007 y 0008.
- Análisis de rendimiento en producción (HAR y Lighthouse): `/product/audit-performance-prod.md`.
- Paso 2 hecho con salvedades; avisos de Q3 y Q8 limpiados.
- Q3 y Q8 resueltas; añadido [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md); Node 22.23.4 instalado con nvm.
- Respuestas del usuario: Cloudflare (Q8), idioma bajo path con español principal (Q3) y TypeScript 7 deseado (Q10); las tres siguen abiertas en lo que falta.
- Investigación rehecha sobre el lockfile de `modernize-v2`: nuevo `/research/upgrade-order-modernize-v2-2026-12.md` (inventario y bloques de subida); reescritos `migration-nuxt-stack` y `migration-quality-tooling`; «Hoy» corregido en `nuxt-ecosystem`.
- Cambio de base a `origin/main` (rama `modernize-v2`); línea base rehecha; plan y auditoría por revisar.
- Investigación: guías de migración de toda la pila (`/research/migration-nuxt-stack-2026-12.md`, `/research/migration-quality-tooling-2026-12.md`) para el paso 2.
- Paso 1 cerrado: Lighthouse y axe medidos ([línea base](/product/baseline.md)); avisos de Q1 y Q2 limpiados.
- Creada la línea base (`/product/baseline.md`); resueltas Q1 y Q2; paso 1 en curso.
- Creado el cerebro: convenciones, flujo de trabajo, definición de hecho y plantillas en `/process`.
- Auditorías del estado actual (`/product/audit-seo-a11y.md`, `/product/audit-code.md`), objetivo, plan de diez pasos y preguntas Q1 a Q11.
- ADR 0001 a 0008 en borrador.
- Investigación: ecosistema Nuxt y SEO técnico (verificados hoy); accesibilidad, sistema de diseño, estructura/CI y trabajo con agentes (trasladados).
