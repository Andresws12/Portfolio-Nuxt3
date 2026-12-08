---
type: Journal
title: Despliegue en Cloudflare Pages: 500 con SSR y arreglo con generate
description: El primer despliegue de main dio 500 en todas las páginas; con pnpm generate el sitio vuelve a servirse.
tags: [proceso, seo, ci]
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T12:10:52Z }
---

# Hecho

- Primer despliegue de `main` tras fusionar la PR 2: build correcto con `pnpm build` (preset `cloudflare-pages`), pero 500 en `/`, `/en-US`, `/works/*`; solo respondían los estáticos.
- Cambiado el comando de Pages a `pnpm generate` (`cloudflare-pages-static`); redespliegue correcto. Producción comprobada: 200 en `/`, `/en-US/`, `/es-ES/`, páginas de trabajo, `robots.txt`, sitemap y PDF; 404 real.

# Decisiones

- Pages sirve el sitio prerrenderizado (sin Worker). Ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md).

# Siguiente

- Política de barra final: `canonical`, `hreflang` y sitemap sin barra, pero Pages redirige con 308 a la versión con barra (pasos 5 y 6).
- `/es-ES/` duplica `/` (Q3, paso 5). Sin CSP y con solo 3 de las cabeceras de seguridad habituales (paso 8).
- Hecho en la rama `fix/pages-static-preset` (sin commit): preset fijado en `nuxt.config.ts`. Falta probarlo en una vista previa de Pages antes de fusionar.
# Bloqueos y preguntas

- Causa exacta del 500 del Worker sin verificar.
- Rollback no necesario: el redespliegue lo resolvió.
- Error mío: no avisé de que una vista previa debía pasar antes de fusionar a `main`.
