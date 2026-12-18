# Portfolio-Nuxt3 — reglas para agentes (Claude Code y Antigravity)

Portfolio personal de un desarrollador frontend: Nuxt, sitio casi estático, bilingüe es/en. Prioridades, en este orden: **SEO, accesibilidad (WCAG 2.2 AA), código limpio y escalable, rendimiento**.

**Fase actual: rediseño visual; se trabaja y se despliega desde `main` (la rama `redesign` se borró el 2026-12-18).** La modernización (10 pasos de `brain/product/roadmap.md`) está hecha; el rediseño está en producción (fases A a C; queda la D: cierre) y el trabajo abierto está en `brain/product/audit-post-redesign.md`. Para retomar el rediseño empieza por `brain/product/redesign-plan.md` (sección «Cómo retomar»); la dirección aprobada está en `brain/product/visual-direction.md` y el prototipo en `design/prototype/`.

## Mapa
- `brain/` — cerebro digital (bundle OKF v0.2): auditoría, plan, decisiones (ADR) e investigación. Única fuente de verdad del porqué.
- `brain/bitacora/` — una entrada por sesión; el estado actual lo genera `node tools/brain-status.mjs`.
- `design/` — `prototype/` (HTML y CSS estáticos del rediseño, no se publica ni pasa por las herramientas) y `reference/` (capturas del sitio anterior y de la propuesta).
- `tools/` — `okf-lint.mjs` (validador), `brain-status.mjs`, `bitacora-new.mjs`, `serve-dist.mjs`, `write-csp.mjs`, `perf-budget.mjs`, `screenshots.mjs`, `contrast-probe.mjs`, `build-cv.mjs`.
- `cv/` — fuente del currículum (`es.html`, `en.html`), la escribe el usuario y no se modifica; de ella salen la página `/cv/` y los PDF de `public/` (`pnpm cv`, necesita Chrome; los PDF se commitean).
- `content/blog/<id>/{es,en}.md` — posts del blog (ADR 0009); los convierte `modules/blog/` en el build.
- `tests/` — `html/` (Vitest sobre el HTML generado) y `e2e/` (Playwright).
- Código de la app: hoy en la raíz (`pages/`, `components/`, `stores/`…); estructura objetivo en ADR 0004.

## Al empezar y al cerrar una sesión
- Empezar: `node tools/brain-status.mjs` (≈40 líneas). Ahí está el estado; no lo reconstruyas leyendo el cerebro.
- Cerrar (si cambió algo): `node tools/bitacora-new.mjs --by <actor> --area <áreas> --title "…" --desc "…" <slug>` y rellenar sus cuatro secciones.

## Cómo leer el cerebro (ahorro de tokens)
1. `brain/index.md` → `index.md` de la carpeta → solo los conceptos que necesites.
2. No leas carpetas enteras ni `log.md` salvo que la tarea lo pida.
3. Antes de proponer algo mira `brain/decisions/index.md`: las ADR `stable` son vinculantes; las `draft` son propuesta.
4. Investigación web y salidas largas: en un subagente, no en la sesión principal (ADR 0002).

## Cómo escribir en el cerebro
Reglas completas en `brain/process/conventions.md` (léelo antes de tu primera escritura). Resumen:
- Un concepto por fichero, ≤150 líneas, frontmatter con `type`, `title`, `description`, `status`, `generated`.
- No dupliques: enlaza desde la raíz del bundle (`/decisions/0005-seo.md`).
- Al crear, mover o borrar un concepto: actualiza el `index.md` de su carpeta y añade una línea a `brain/log.md`.
- Lo generado por IA nace `status: draft`. Solo el usuario lo pasa a `stable`.
- Lo que no sepas es una pregunta en `brain/product/open-questions.md`, no un hecho.
- Toda versión, soporte de navegador o cifra lleva fuente y fecha; si no la tiene, se marca «sin verificar».

## Reglas de código
- Las reglas de tokens e i18n rigen desde el paso del plan que los introduce (7 y 5).
- Cada cambio de interfaz cumple `brain/process/definition-of-done.md` (SEO, accesibilidad, i18n, rendimiento).
- Ningún texto visible fuera de `locales/` (salvo `cv/` y los posts de `content/blog/`); ningún color, espacio o duración fuera de los tokens.
- Navegación siempre con enlaces reales (`<NuxtLink>`), nunca `<button>` + `router.push`.
- Ficheros de ≤150 líneas (salvo generados). Sin código muerto ni comentado.
- Cambios acotados al paso del plan en curso; no refactorices lo que el paso no pide.

## Blog
- Un post nuevo o un cambio en uno existente sigue `brain/process/blog-post-checklist.md`; antes de escribir se lee entera `brain/process/blog-voice.md`.
- Toda corrección de estilo del usuario sobre un post se anota en la guía de voz en la misma sesión.
- No se inventan opiniones, anécdotas ni cifras del usuario: lo que falte se le pregunta.

## Privacidad
- Repo público: sin secretos, sin datos personales de terceros, sin nada de otros proyectos privados.

## Idioma
- Documentación en español. Código, identificadores y commits en inglés (Conventional Commits).

## Comandos
- Cerebro: `node tools/okf-lint.mjs` (obligatorio tras tocar `brain/`).
- Calidad: `pnpm check` (prettier, eslint, stylelint estricto de tokens, tipos, unitarias y validador del cerebro) · `pnpm generate` (build estático; añade la CSP a `dist/_headers`).
- Pruebas sobre el sitio generado (haz `pnpm generate` antes): `pnpm test:html` (SEO, hreflang, JSON-LD, CSP) · `pnpm test:e2e` (Playwright: axe por ruta y tema, navegación, redirecciones, teclado, reduced-motion, reflow a 320 px, cabeceras) · `pnpm perf:budget` (Lighthouse móvil con límites) · `pnpm contrast` (contraste real del texto sobre fondos translúcidos o con degradado, que axe da por «incompletos») · `pnpm test:all` (todo).
- Ver el sitio: `pnpm shots --widths 390,1280 --routes / --themes dark` deja capturas completas en `screenshots/` (animaciones congeladas); `pnpm serve:dist` sirve `dist/` como Cloudflare Pages en el puerto 4173.
- Cómo se escriben y leen las pruebas e2e: `tests/e2e/README.md`. Consultas por rol y nombre accesible, nunca por clase.
- Navegador para la IA: `.mcp.json` registra el servidor MCP de Playwright (`@playwright/mcp`) para abrir `pnpm serve:dist`, tomar capturas y leer el árbol de accesibilidad.
- CI: `.github/workflows/ci.yml` (quality → build → test, auditoría de dependencias y reconstrucción semanal opcional con el secreto `CF_PAGES_DEPLOY_HOOK`).

## Git
- Mira `git status` antes de editar; no toques ni incluyas cambios ajenos. `git add` solo de tus ficheros.
- Commit o push solo si el usuario lo pide.
