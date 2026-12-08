---
type: Journal
title: Paso 1: línea base y rama modernize
description: Commit del estado previo, rama modernize, build verificado, HTML, Lighthouse y axe medidos; paso 1 cerrado.
tags: [proceso, frontend, seo]
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T10:53:57Z }
---

# Hecho

- Q1 y Q2 resueltas por el usuario; commit `3a21479` con los ficheros sin commitear (sin `.env*`) y rama `modernize`.
- `pnpm install --frozen-lockfile` y `pnpm build` OK. Medidos pesos y HTML en [línea base](/product/baseline.md).
- Añadidas `lighthouse`, `axe-core`, `puppeteer-core` y `chrome-launcher` (versiones fijas) y `tools/baseline-measure.mjs`. Home: rendimiento 94, resto 100; trabajo: accesibilidad 96; axe 0 violaciones.
- Hallazgos nuevos: sitemap vacío (sin locales) y `Cache-Control` sin coma.

# Decisiones

- Rama de trabajo `modernize`; los `.env` solo tienen valores públicos (palabra del usuario, sin verificar).

# Siguiente

- Paso 2 (`/step 2`) tras `/research` de las guías de migración.

# Bloqueos y preguntas

- Chrome no arranca dentro del sandbox: la medición se hizo fuera de él, solo contra localhost.
- Sin verificar: producción real, lector de pantalla, teclado, reflujo.
