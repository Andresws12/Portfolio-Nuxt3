---
type: Journal
title: Dependencias al día y PR de Dependabot cerradas
description: Catorce subidas menores y de parche, pnpm 12.30.1, y prueba fallida de Sass 2 y TypeScript 7
tags: [ci, frontend]
generated: { by: claude-code/fable-5.2, at: 2026-12-19T08:43:16Z }
---

# Hecho

- Catorce dependencias a su última versión menor o de parche (entre ellas Vue 3.5.48, ESLint 10.17.0, Playwright 1.66.1, Lighthouse 13.9.0, `@nuxtjs/sitemap` 9.4.1 y `nuxt-schema-org` 7.2.0), Sass 1.109.0 y pnpm 12.30.1.
- Retiradas de `pnpm-workspace.yaml` las exclusiones de `minimumReleaseAge` de `typescript-eslint` 8.75.0, ya sin uso.
- Cerradas las PR 6 y 4 de Dependabot; las mayores de TypeScript y Sass quedan ignoradas en `dependabot.yml`.
- Verificado: `pnpm check`, 140 pruebas de Vitest, 95 e2e, `pnpm perf:budget` y `pnpm audit --prod --audit-level=high`.

# Decisiones

- Sass 2.1.0 no se adopta: Vite 8.4.4 declara `sass ^1.70.0` como dependencia par (el sitio compila, pero fuera de soporte).
- TypeScript 7.1.2 no se adopta: resultado de la prueba de humo en Q10.

# Siguiente

- Reintentar las dos mayores cuando Vite admita Sass 2 y `vue-tsc`, Volar y `typescript-eslint` admitan TypeScript 7.

# Bloqueos y preguntas

- `pnpm audit --prod` deja dos avisos moderados de `minimatch` (vía `nitropack > archiver > readdir-glob`, solo en el build): el parche está en la 11 y esa cadena pide una mayor anterior. Se resuelve cuando Nitro actualice su árbol.
