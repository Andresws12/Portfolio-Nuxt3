---
type: Journal
title: Cambio de base a origin/main y línea base rehecha
description: La remota tiene otra historia ya migrada a Nuxt 4; rama modernize-v2 y medidas nuevas.
tags: [proceso, frontend, seo, a11y]
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T11:17:03Z }
---

# Hecho

- Descubierto que `main` local (30f33cb) y `origin/main` (4245601) no comparten historia; el usuario confirma que la remota es la buena.
- Rama `modernize-v2` desde `origin/main`; mis ficheros sin versionar (brain, tools, .claude, AGENTS, CLAUDE) intactos.
- Build OK y [línea base](/product/baseline.md) rehecha: home 90/95/96/100, axe con 2 violaciones (contraste y `role-img-alt`), CLS 0,15 a 0,27.
- Herramientas de medición añadidas de nuevo (sin commit).

# Decisiones

- Base de trabajo: `origin/main`. `modernize` y `main` local quedan como respaldo.

# Siguiente

- Revisar auditoría, plan, ADR e investigación contra el código de `origin/main` y marcar lo obsoleto.
- Después, `/step 2` (con las ADR aún en `draft`: decidir).

# Bloqueos y preguntas

- Ninguno.
