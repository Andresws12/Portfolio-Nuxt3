# Portfolio de Andrés Hernández

Portfolio personal de un desarrollador frontend: sitio **estático** hecho con Nuxt, bilingüe (español en `/`, inglés en `/en/`) y publicado en <https://andres-hernandez.com/>.

Prioridades, en este orden: **SEO, accesibilidad (WCAG 2.2 AA), código limpio y escalable, rendimiento.** Última medición en producción: Lighthouse móvil 100/100/100/100, LCP 0,8 a 1,8 s, CLS 0, axe sin violaciones en los tres temas ([comparación con el punto de partida](brain/product/result-vs-baseline.md)).

## Tecnología

| Capa | Herramienta |
|---|---|
| Framework | Nuxt 4 (Vue 3, TypeScript), generación estática con `nuxt generate` |
| i18n | `@nuxtjs/i18n` (es por defecto, en bajo `/en/`, `hreflang` y 301 desde las URL antiguas) |
| SEO | `@nuxtjs/robots`, `@nuxtjs/sitemap`, `nuxt-schema-org` y un composable propio (`usePageSeo`) |
| Estilos | CSS custom properties (`app/assets/styles/tokens.css` y `themes.scss`), SCSS solo para anidamiento BEM |
| Imágenes | `@nuxt/image` (IPX en el build) |
| Calidad | ESLint (con `vuejs-accessibility`), Stylelint estricto de tokens, Prettier, `vue-tsc` |
| Pruebas | Vitest (unitarias y HTML generado), Playwright + axe (e2e), Lighthouse con presupuesto |
| Alojamiento | Cloudflare Pages (build `pnpm generate`, salida `dist`) |

## Requisitos

- Node 22.23.4 (ver `.nvmrc`; con nvm: `nvm use`).
- pnpm 12.26.0 (lo fija `packageManager`; con Corepack: `corepack enable`).

## Empezar

```sh
pnpm install --frozen-lockfile
pnpm dev            # http://localhost:3000
```

## Comandos

| Comando | Qué hace |
|---|---|
| `pnpm check` | Prettier, ESLint, Stylelint, tipos, pruebas unitarias y validador del cerebro |
| `pnpm generate` | Build estático en `dist/` (añade la CSP con hashes a `dist/_headers`) |
| `pnpm serve:dist` | Sirve `dist/` como Cloudflare Pages (puerto 4173) |
| `pnpm test:html` | Genera el sitio y comprueba SEO, hreflang, JSON-LD y CSP sobre el HTML |
| `pnpm test:e2e` | Playwright: axe por ruta y tema, navegación, teclado, reduced-motion, reflow, cabeceras |
| `pnpm perf:budget` | Lighthouse móvil con límites (LCP, CLS, TBT, peso de JS e imágenes) |
| `pnpm test:all` | Todo lo anterior |
| `pnpm shots` | Capturas de página completa para revisar el diseño |
| `pnpm contrast` | Contraste real del texto sobre vidrio y degradados (mide píxeles; axe no puede) |
| `pnpm format` / `pnpm lint:fix` | Formatear y corregir |

Las pruebas e2e y el presupuesto necesitan `pnpm generate` antes. En local usan Google Chrome; si no lo tienes, `pnpm exec playwright install chromium`. Detalles en [tests/e2e/README.md](tests/e2e/README.md).

## Estructura

```
app/
  assets/styles/   tokens.css, themes.scss y SCSS global
  components/ui/   piezas de interfaz (cabecera, temas, idioma, saltos)
  features/        profile, experience, projects (un directorio por funcionalidad)
  composables/     usePageSeo, useTheme, useWorks
  data/            works.ts y technologies.ts (contenido tipado)
  layouts/ pages/  layout con <main>, home y /works/[slug]
i18n/locales/      es.json y en.json (todo texto visible vive aquí)
shared/            tipos y utilidades puras (fechas)
tests/             html/ (Vitest) y e2e/ (Playwright)
tools/             servidor de dist, CSP, presupuesto, capturas y validador del cerebro
brain/             cerebro digital: auditorías, plan, decisiones (ADR) e investigación
```

Añadir un trabajo: una entrada en `app/data/works.ts`, su logotipo en `public/img/` y sus textos bajo `works.<id>` en los dos idiomas. La ruta, el sitemap y las pruebas se generan solos.

## Reglas del proyecto

- Ningún texto visible fuera de `i18n/locales/`; ningún color, espacio, radio, sombra o duración fuera de `tokens.css` y `themes.scss` (lo impone Stylelint).
- Navegación con enlaces reales (`<NuxtLink>`), nunca botón más `router.push`.
- Cada cambio de interfaz cumple la [definición de hecho](brain/process/definition-of-done.md) (SEO, accesibilidad, i18n, rendimiento).
- Commits en inglés con Conventional Commits; documentación en español.

## Cerebro digital y agentes

`brain/` es la fuente de verdad del porqué: [índice](brain/index.md), [plan](brain/product/roadmap.md), [decisiones](brain/decisions/index.md) y [preguntas abiertas](brain/product/open-questions.md). Las reglas para agentes (Claude Code, Antigravity) están en [AGENTS.md](AGENTS.md); `node tools/brain-status.mjs` resume el estado y `node tools/okf-lint.mjs` valida el cerebro.

## Despliegue y CI

Cloudflare Pages construye cada push a `main` con `pnpm generate`. GitHub Actions (`.github/workflows/ci.yml`) ejecuta calidad, auditoría de dependencias, build y las pruebas sobre el sitio generado; Dependabot propone actualizaciones semanales.
