---
type: ADR
title: 0003 Stack objetivo — Nuxt 4, Node 26, módulos y cadena de calidad
description: Subir a Nuxt 4.7 sobre Node 26 y pnpm 12, agrupar SEO en @nuxtjs/seo, retirar módulos abandonados y mantener ESLint y Prettier para los .vue; TypeScript 7 solo si pasa una prueba de humo.
tags: [arquitectura, nuxt, herramientas, versiones]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
---

# Contexto

El repo está en Nuxt 3.15 (marzo de 2025); Nuxt 3 dejó de recibir parches el 2026-07-31 y Node 20, el 2026-04-30. Versiones y fuentes en [ecosistema Nuxt](/research/nuxt-ecosystem-2026-12.md) (caducan pronto). Origen de cada fila: **V** verificado el 2026-12-08, **T** trasladado de otro proyecto, **P** propuesta.

# Decisión

| Pieza | Elección | Origen | Fallback |
|---|---|---|---|
| Node | 26 LTS en `.nvmrc`, `engines` y CI (un solo sitio de verdad) | V | 24 |
| Gestor | pnpm 12 con `packageManager` fijado; sin `shamefully-hoist`; ajustes de [cadena de suministro](/decisions/0008-testing-and-ci.md) | V + T | — |
| Framework | Nuxt 4.7.x con estructura `app/`; sin Nitro v3 ni `compatibilityVersion: 5` | V | — |
| Render | Prerender completo (`nuxt generate`): todas las rutas son estáticas | V | SSR si aparece contenido dinámico |
| i18n | `@nuxtjs/i18n` 10, mensajes en `i18n/locales/`, estrategia de URL en [ADR 0005](/decisions/0005-seo.md) | V | — |
| SEO | `@nuxtjs/seo` 6 (robots, sitemap, schema-org, og-image, link-checker, seo-utils) en lugar de módulos sueltos | V | Módulos sueltos en sus mayores actuales |
| Imágenes | `@nuxt/image` 2 | V (versión); migración sin leer | 1.11 |
| Fuentes | `@nuxt/fonts` con la fuente local, o `@font-face` a mano si el módulo no aporta | P | — |
| Estado | **Sin Pinia**: el contenido es estático y tipado ([ADR 0004](/decisions/0004-structure-and-content-model.md)) | P | Pinia 4 si aparece estado de cliente real |
| Hidratación | Nativa (`hydrate-on-*`); **retirar `nuxt-delay-hydration`** (archivado) | V | — |
| CSS | SCSS mínimo + custom properties ([ADR 0007](/decisions/0007-design-tokens-and-motion.md)); **retirar `nuxt-purgecss`** (sin versión desde 2022) | V + P | — |
| Diagnóstico | `@nuxt/hints` en desarrollo; `@nuxt/a11y` solo a prueba (alfa) | V | — |
| Tipos | `nuxt typecheck` (vue-tsc) en CI, `strict` y `noUncheckedIndexedAccess` | V + T | — |
| TypeScript | 5.x/6.x soportado por `typescript-eslint` **hasta que una prueba de humo demuestre** que TS 7 funciona con vue-tsc, `nuxt typecheck` y el lint con tipos (Q10) | sin verificar | — |
| Lint | ESLint 10 + `@nuxt/eslint` + `eslint-plugin-vue` 10 + `eslint-plugin-vuejs-accessibility` | V | ESLint 9 |
| Formato | Prettier 3 (la configuración ya existe) | V | — |
| Estilos | Stylelint 18 | V | 16 |
| Pruebas | Vitest 5 + `@nuxt/test-utils` 4; e2e y accesibilidad en [ADR 0008](/decisions/0008-testing-and-ci.md) | V | — |

Versiones exactas en `package.json` (sin `latest`); cada subida mayor lee antes su guía de migración (subagente `researcher`).

# Alternativas

| Opción | Por qué no |
|---|---|
| Quedarse en Nuxt 3 | Sin parches de seguridad desde julio de 2026 |
| Oxlint u Biome en lugar de ESLint | Oxlint no analiza plantillas `.vue`; Biome declara el soporte de Vue «experimental». Se perdería el lint de accesibilidad de plantillas. Oxlint puede añadirse después como complemento rápido para `<script>` |
| Oxfmt en lugar de Prettier | 0.x y soporte de `.vue` sin confirmar |
| TypeScript 7 ya (como en el proyecto React de origen) | Allí se midió sobre `.ts`/`.tsx`; con Vue solo hay indicios |
| Tailwind 4 | Reescribir todos los estilos sin necesidad; el módulo de Nuxt lleva 19 meses sin versión |
| Astro u otro framework | El objetivo es mostrar dominio de Vue y Nuxt |
| Nuxt Content para los textos | Ver Q5: cuatro trabajos caben en datos tipados |

# Consecuencias

- Ganamos: soporte vigente, menos módulos, lint de accesibilidad en plantillas, comprobación de tipos.
- Pagamos: cuatro saltos mayores a la vez en SEO e i18n; hay que leer sus guías (no leídas hoy). El orden Node → Nuxt → módulos es obligado.
- No es «lo más nuevo en todo»: ESLint y Prettier se quedan porque sus sustitutos no cubren Vue todavía. Se revisa cuando caduque la investigación.

# Aplicación (2026-12-08)

- Node 22.23.4 (el que fija Cloudflare Pages, decidido) en lugar de 26; pnpm 12.26.0; Nuxt 4.7.1; TypeScript queda en 6.0.3 y el PR de Dependabot a 7.0.2 falla en CI por `typescript-eslint` (Q10 sigue abierta).
- Pinia retirado (sin estado global); `@nuxtjs/seo` se usa por módulos sueltos (`robots`, `sitemap`, `nuxt-schema-org`).
- Overrides de pnpm para avisos de dependencias de compilación de Nuxt (ver `pnpm-workspace.yaml`).
