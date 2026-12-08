---
type: Audit
title: Línea base medida
description: Medidas del código de origin/main (4245601, 2025-12-27) a 2026-12-08, instalación, build, pesos, HTML, Lighthouse y axe, y qué hallazgos de la auditoría desmiente.
tags: [linea-base, seo, rendimiento, a11y]
status: draft
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T12:30:00Z }
---

# Base y entorno

La rama `main` local (30f33cb, 2025-01-21) no comparte historia con `origin/main`. Esta línea base es del código de **`origin/main` (4245601, 2025-12-27)**, en la rama `modernize-v2`. La medición anterior sobre el código local viejo se descarta. Auditoría y plan se escribieron sobre ese código viejo: hay que revisarlos contra este (ver Pendiente).

Fedora 45, Node 26.14.0 (el repo pide 25.2.1 en `.nvmrc`), pnpm 9.12.3, Nuxt ^4.2.1, `@nuxtjs/i18n` 10.2.1. Estructura `app/`, `i18n/locales/`, sin Cypress.

| Medida | Comando |
|---|---|
| Instalación | `pnpm install --frozen-lockfile` |
| Build | `pnpm build` (preset Node, sin HTML estático) |
| Servidor | `PORT=3111 node .output/server/index.mjs` |
| Lighthouse y axe | `CHROME_PATH=/usr/bin/google-chrome node tools/baseline-measure.mjs http://127.0.0.1:3111 / /en-US /works/iskaypet-view` (fuera del sandbox: Chrome no arranca dentro) |
| Pesos | `cat .output/public/_nuxt/*.{js,css} \| wc -c` y `gzip -9` |

# Resultados

| Medida | Valor |
|---|---|
| Instalación y build | OK; salida de 39,9 MB (16,9 MB gzip) |
| JS cliente | 333 946 B (116 346 B gzip) |
| CSS cliente | 16 762 B (3 622 B gzip) |

Lighthouse 13.7.0 móvil y axe-core 4.14.1 (WCAG 2.0 a 2.2 AA):

| Ruta | Rend. | Acc. | Prác. | SEO | LCP | CLS | TBT | axe |
|---|---|---|---|---|---|---|---|---|
| `/` | 90 | 95 | 96 | 100 | 2,7 s | 0,153 | 60 ms | 2 |
| `/en-US` | 85 | 95 | 96 | 100 | 2,2 s | 0,273 | 50 ms | 2 |
| `/works/iskaypet-view` | 98 | 97 | 96 | 100 | 1,1 s | 0,091 | 30 ms | 1 |

Violaciones de axe: `color-contrast` (11 nodos en home), `role-img-alt` (4 en home, 1 en trabajo). Ambas graves.

# HTML servido

- `lang="es-ES"` en `/`; `lang="en-US"` en `/en-US`. Estrategia `prefix_and_default`: el español sale en `/` y el inglés en `/en-US`.
- `canonical` presente (`https://andres-hernandez.com`, sin barra final); `hreflang` presente (7 etiquetas); `og:image` presente; 1 `<h1>`; 1 JSON-LD.
- `robots.txt` permite todo. `sitemap_index.xml` lista `es-ES.xml` y `en-US.xml`.
- Sin cabecera `Cache-Control` en `/` (no hay middleware de servidor).
- Sin CSP ni cabeceras de seguridad (sin medir en detalle).

# Hallazgos de la auditoría vieja que desmiente

- Sitemap vacío, `Cache-Control` sin coma, `og:image` ausente y falta de `hreflang`: ya no aplican.
- Cypress y los problemas de `cypress/`, `eslint-plugin-cypress` y `Cypress.env()`: no hay Cypress.
- Rutas de la investigación (`nuxt-i18n.ts` en la raíz, `app.vue`, `LayoutWork.vue:185`): cambiaron a `app/`.

# Límites y pendiente

- Medido contra `localhost` con el build de producción, sin CDN (hosting: Cloudflare Pages v3, decidido; ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md)): no equivale a producción.
- axe detecta solo una parte de WCAG: teclado, foco, reflujo y lector de pantalla sin verificar.
- CLS alto (0,15 a 0,27) en home: causa sin identificar.
- **Pendiente:** revisar auditoría, plan, ADR e investigación contra este código, marcando lo obsoleto, antes del paso 2.

# Tras el paso 2 (2026-12-08, Node 22.23.4, pnpm 12.26.0, Nuxt 4.7.1)

Mismas rutas y mismas violaciones de axe (contraste y `role-img-alt`). Lighthouse móvil: `/en-US` rendimiento 92, accesibilidad 95; `/works/iskaypet-view` rendimiento 91, accesibilidad 97. CLS sin cambios apreciables (0,15 y 0,19). JS cliente 360 434 B (126 476 B gzip), **+26 KB frente a la base** (+10 KB gzip); CSS 15 512 B. Build con preset Node, no con el de Cloudflare.

