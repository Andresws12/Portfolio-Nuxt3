---
type: Journal
title: Paso 9: Playwright, CI y presupuesto de rendimiento
description: e2e con axe por ruta y tema, servidor que imita Cloudflare Pages, CI nuevo, Dependabot, presupuesto de Lighthouse y ayudas para la IA
tags: [ci, a11y, frontend]
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T15:09:46Z }
---

# Hecho

- Playwright (`@playwright/test` 1.65) + `@axe-core/playwright`: 64 pruebas en `tests/e2e/` (≈12 s) sobre el sitio generado. `a11y` (axe WCAG 2.0–2.2 A/AA en cada ruta × tema), `navigation` (enlaces reales, cambio de idioma, 404, 301, salto de contenido, anillo de foco), `preferences` (ciclo de temas, reduced-motion, sin scroll lateral a 320 px y al 200 %), `security` (cabeceras y consola sin violaciones de CSP). Las rutas salen del sitemap generado: un trabajo nuevo se prueba sin editar nada.
- `tools/serve-dist.mjs`: servidor que imita Cloudflare Pages (`_headers`, `_redirects`, 308 por barra final, 404 real). Lo usan Playwright, `perf:budget` y `shots`.
- `tools/perf-budget.mjs` (`pnpm perf:budget`): Lighthouse móvil, mediana de 3, con límites (rendimiento ≥0,95, resto 1, LCP ≤2,5 s, CLS ≤0,1, TBT ≤200 ms, JS ≤400 KB y imágenes ≤600 KB sin comprimir).
- CI nuevo `.github/workflows/ci.yml` (sustituye a `cd.test-branch.yml`): `quality` → `build` → `test` (HTML, e2e, presupuesto), `audit` (`pnpm audit --prod --audit-level=high`), reconstrucción semanal opcional (`CF_PAGES_DEPLOY_HOOK`). `permissions: contents: read`, `concurrency`, Node desde `.nvmrc`, acciones fijadas a SHA completo (resueltos con la API de GitHub), sin `pull_request_target`. `.github/dependabot.yml` (npm y Actions, semanal, `cooldown`, agrupado). `.env.example`.
- Retirados todos los `data-cy` (11) y las menciones a Cypress del README. `vitest.config.ts` excluye `tests/e2e`.
- Ayudas para la IA: `.mcp.json` (servidor MCP de Playwright fijado a 0.0.86, Chrome), `pnpm shots` (capturas completas con animaciones congeladas, ancho/ruta/tema configurables), `tests/e2e/README.md`, sección de comandos de `AGENTS.md`, informe JSON en `test-results/results.json`, traza y captura al fallar.
- Regresiones provocadas a propósito: un `hreflang` roto lo detecta `tests/html` y un `alt` quitado lo detecta axe en los 3 temas de `/`.

- Primera ejecución en GitHub Actions (tras tres correcciones): quality, audit, build y test en verde en `main`. Fallos reales que encontró y se corrigieron: `pnpm audit` (dependencias de compilación de Nitro con avisos: `tar`, `picomatch`, `defu`, `js-yaml`, `browserslist`, `source-map-js`) resuelto con `overrides` de pnpm de la misma versión mayor (`tar` a 8.0.2+ porque los avisos nuevos lo exigen); LCP de la home 2,9 s en el runner (1,8 s medido en CI tras reintento, 1,7 s en producción), así que la puerta de CI es de 3,5 s; Lighthouse registraba a veces «sin LCP» (rendimiento `null`) y ahora se descartan esas pasadas y se reintenta.
- Dependabot abrió PR de inmediato; uno sube TypeScript a 7.0.2 y el CI lo rechaza (`typescript-eslint` no soporta TS 7): es la respuesta práctica a Q10, no se fusiona.

# Decisiones

- Playwright como único ejecutor de e2e, axe, tema y reduced-motion (Q9, aceptado por el usuario). Cypress eliminado.
- El presupuesto mide transferencia sin compresión (el servidor local no comprime): los límites de JS e imágenes son de regresión, no de producción.

# Siguiente

- Paso 10: documentación y cierre (README real, ADR a `stable` por el usuario).
- El usuario debe: activar Secret scanning y Push protection en GitHub (Settings → Code security), crear el secreto `CF_PAGES_DEPLOY_HOOK` si quiere la reconstrucción semanal, y comprobar que el primer CI en GitHub queda verde.

# Bloqueos y preguntas

- Sin verificar: MCP de Playwright (no probado en esta sesión); la reconstrucción programada (necesita el secreto); Secret scanning.
