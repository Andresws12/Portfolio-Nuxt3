---
type: Research
title: Ecosistema Nuxt a 2026-12-08 — versiones, módulos y herramientas de calidad
description: Últimas versiones estables de Nuxt, Vue, módulos y herramientas (registro npm, 2026-12-08), requisitos de Node, módulos a retirar y qué no se pudo verificar.
tags: [nuxt, versiones, herramientas]
status: draft
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T15:00:00Z }
stale_after: 2027-02-08
sources:
  - { id: npm, resource: "https://registry.npmjs.org/", title: "Registro npm: dist-tag latest, time, engines y peerDependencies de cada paquete (consulta 2026-12-08)" }
  - { id: roadmap, resource: "https://nuxt.com/docs/4.x/community/roadmap", title: "Nuxt: roadmap y fin de vida de versiones" }
  - { id: upgrade, resource: "https://nuxt.com/docs/4.x/getting-started/upgrade", title: "Nuxt: guía de actualización a Nuxt 4" }
  - { id: i18n-mig, resource: "https://i18n.nuxtjs.org/docs/guide/migrating", title: "@nuxtjs/i18n: guía de migración a v10" }
  - { id: seo, resource: "https://nuxtseo.com/docs/nuxt-seo/getting-started/introduction", title: "Nuxt SEO: introducción y submódulos" }
  - { id: lazy, resource: "https://nuxt.com/docs/4.x/directory-structure/app/components", title: "Nuxt: componentes e hidratación diferida" }
  - { id: delay, resource: "https://github.com/harlan-zw/nuxt-delay-hydration", title: "nuxt-delay-hydration: repositorio archivado" }
  - { id: purge, resource: "https://github.com/Developmint/nuxt-purgecss", title: "nuxt-purgecss: repositorio" }
  - { id: oxc, resource: "https://oxc.rs/compatibility.html", title: "Oxc: compatibilidad de Oxlint con frameworks" }
  - { id: biome, resource: "https://biomejs.dev/internals/language-support/", title: "Biome: soporte de lenguajes" }
  - { id: vuetsc, resource: "https://github.com/vuejs/language-tools/releases", title: "vue-tsc: notas de versión" }
  - { id: typecheck, resource: "https://nuxt.com/docs/4.x/api/commands/typecheck", title: "Nuxt: comando typecheck" }
  - { id: eslint10, resource: "https://eslint.org/docs/latest/use/migrate-to-10.0.0", title: "ESLint: migración a v10" }
  - { id: node, resource: "https://raw.githubusercontent.com/nodejs/Release/main/schedule.json", title: "Node.js: calendario de versiones" }
  - { id: tw, resource: "https://tailwindcss.com/docs/installation/framework-guides/nuxt", title: "Tailwind CSS: guía de instalación en Nuxt" }
---

# Pregunta

A qué versiones subir el portfolio (columna «Hoy»: lockfile de la rama `modernize-v2`, Nuxt 4.2.1, leído el 2026-12-08) y qué piezas sobran. Todo lo de las tablas está **verificado** en el registro npm el 2026-12-08[^npm] salvo lo listado en «Sin resolver».

# Hallazgos: núcleo

| Pieza | Hoy en el repo | Última estable | Nota |
|---|---|---|---|
| Node | 25.2.1 (`.nvmrc`; terminó 2026-06-01) | 26 LTS (desde 2026-10-28) | Node 20 terminó el 2026-04-30; 22 acaba el 2027-04-30[^node]. Nuxt 4.7, los módulos SEO y Stylelint 18 piden `^22.22 \|\| ^24.15 \|\| >=26` |
| pnpm | 9.12.3 (local; CI `version: 9`) | 12.26.0 | Los ajustes de cadena de suministro necesitan la versión nueva |
| nuxt | 4.2.1 | 4.7.1 (2026-11-30) | Nuxt 3 terminó su soporte el 2026-07-31[^roadmap]. No hay Nuxt 5 publicado |
| vue / vue-router | 3.5.25 / 4.6.3 | 3.5.47 / 5.6.1 | Vue 3.6 sigue en rc |
| vite | 7.2.6 (transitivo) | 8.4.2 | Nuxt 4.7 pide `vite ^8.4` |
| nitropack | — | 2.14.0 | Nitro v3 es opcional y sigue en rc: no adoptar |
| typescript | 5.9.3 (transitivo) | 7.0.2 (7.1 en rc) | Ver «Sin resolver» |
| sass | 1.94.2 | 1.108.2 | |

Estructura de Nuxt 4[^upgrade]: el código pasa a `app/`; aparece `shared/` (autoimporta `shared/utils` y `shared/types`); `server/`, `public/`, `modules/` y `layers/` siguen en la raíz. La migración es opcional (detecta la estructura antigua). Hay codemod: `npx codemod@0.18.7 nuxt/4/migration-recipe`.

# Hallazgos: módulos

| Módulo | Hoy | Última | Nota |
|---|---|---|---|
| @nuxtjs/i18n | 10.2.1 | 10.8.0 | v10 (ya instalada): `lazy` eliminado (siempre diferido), carpeta `i18n/` obligatoria, `useLocaleHead` sin `key`, `defineI18nRoute` obsoleto en favor de `definePageMeta`, Vue I18n 11[^i18n-mig] |
| @nuxt/image | 2.0.0 | 2.2.1 | Mayor nueva |
| @nuxtjs/seo | — | 6.1.0 | Agrupa robots, sitemap, schema-org, og-image, seo-utils, link-checker y site-config; pide Nuxt ≥4.6 y **falla el build** si un submódulo es más antiguo que el mínimo[^seo] |
| @nuxtjs/robots | 5.6.1 | 7.1.0 | Dos mayores |
| @nuxtjs/sitemap | 7.4.8 | 9.3.0 | Dos mayores |
| nuxt-schema-org | 5.0.9 | 7.1.3 | Dos mayores; el nombre se mantiene |
| nuxt-og-image | — | 7.3.1 | Imágenes Open Graph generadas |
| nuxt-link-checker | — | 6.0.5 | Enlaces rotos en build |
| @nuxt/fonts | — | 1.2.2 | |
| @nuxt/icon | — | 2.6.5 | |
| @nuxt/scripts | — | 1.3.15 | Solo si se añade analítica u otro script de terceros |
| @nuxt/eslint | 1.11.0 | 1.17.0 | Admite ESLint 9 y 10 |
| @nuxt/test-utils | — | 4.4.0 | Pide Vitest 4 o 5 (Vitest no está instalado) |
| @nuxt/hints | 1.0.0-alpha.3 | 1.1.7 | En DevTools: Web Vitals, desajustes de hidratación, scripts de terceros, componentes sin usar, validación de HTML |
| @nuxt/a11y | — | 1.0.0-alpha.1 | Oficial pero **alfa** (enero de 2026): solo a prueba |
| @nuxtjs/color-mode | — | 4.2.0 | |
| nuxt-security | — | 2.7.0 | Pide Node ≥24 |
| @nuxt/content | — | 3.17.0 | Solo si el contenido pasa a Markdown (Q5) |
| pinia / @pinia/nuxt | 3.0.4 / 0.11.3 | 4.1.0 / 1.0.3 | Candidato a retirarse (ver [ADR 0004](/decisions/0004-structure-and-content-model.md)) |
| **nuxt-delay-hydration** | — (ya no instalado) | 1.3.8 (2024-09) | **Repositorio archivado el 2026-11-17**[^delay]. No volver a añadirlo |
| **nuxt-purgecss** | — (ya no instalado) | 2.0.0 (2022-09) | Sin versión en cuatro años; su README solo cita Nuxt 2 y 3[^purge]. No volver a añadirlo |
| @nuxtjs/tailwindcss | — | 6.14.0 (2025-04) | Sin versión en 19 meses; la guía oficial de Tailwind 4 usa `@tailwindcss/vite` sin el módulo[^tw] |

Hidratación diferida nativa[^lazy]: en componentes `<Lazy…>` existen `hydrate-on-visible`, `hydrate-on-idle`, `hydrate-on-interaction`, `hydrate-on-media-query`, `hydrate-after`, `hydrate-when` y `hydrate-never`. Sustituye a `nuxt-delay-hydration`. No usar en contenido de la primera pantalla.

# Hallazgos: calidad

| Herramienta | Hoy | Última | Nota |
|---|---|---|---|
| eslint | 9.39.1 | 10.16.0 | v10 elimina eslintrc; Node `^20.19 \|\| ^22.13 \|\| >=24`[^eslint10] |
| eslint-plugin-vue | 10.6.2 (transitivo) | 10.13.0 | |
| eslint-plugin-vuejs-accessibility | — | 2.6.3 | Admite ESLint 10; config plana `flat/recommended` |
| oxlint | — | 1.97.0 | **En `.vue` solo analiza `<script>`; no analiza plantillas**[^oxc]. No sustituye a eslint-plugin-vue |
| @biomejs/biome | — | 2.6.10 | Soporte de Vue «experimental», con falsos positivos si no se activa el soporte completo[^biome] |
| prettier | 3.7.4 | 3.10.2 | Prettier 4 sigue en alfa |
| oxfmt | — | 0.82.0 | 0.x; lista Vue, CSS y SCSS |
| stylelint | 16.26.1 | 18.2.0 | Pide Node 22.22+, 24.15+ o 26 |
| vue-tsc | — | 3.4.1 | `nuxt typecheck` lo usa por defecto[^typecheck] |
| vitest | — (no instalada) | 5.1.2 | |
| cypress | — (retirado del repo) | 16.5.0 | Sigue mantenido |
| @playwright/test | — | 1.65.2 | |
| @axe-core/playwright | — | 4.14.1 | |
| @lhci/cli / unlighthouse | — | 0.16.1 / 0.20.0 | |

# Implicaciones para el portfolio

- Orden obligado: Node → Nuxt 4 → módulos. Casi nada nuevo instala sobre Node 20.
- El lint de plantillas (accesibilidad incluida) exige ESLint: Oxlint y Biome no cubren hoy los `.vue`. Detalle en [ADR 0003](/decisions/0003-target-stack.md).
- `nuxt-delay-hydration` y `nuxt-purgecss` ya se retiraron; queda `@nuxtjs/stylelint-module` sin versión desde 2025-03 (ver [orden de subida](upgrade-order-modernize-v2-2026-12.md)).

# Sin resolver

- **TypeScript 7 con `vue-tsc` y `nuxt typecheck`:** solo indicios en notas de versión (3.3.8 «upgrade to TypeScript 7», 3.3.14 arreglo para 7.1)[^vuetsc], sin declaración de soporte. Y `typescript-eslint` 8.75 declara `typescript <6.1`. Se decide con una prueba de humo (paso 2 del [plan](/product/roadmap.md)).
- Cambios incompatibles de `@nuxt/image` 2, robots 7, sitemap 9, schema-org 7, pinia 4 y Stylelint 18: leídos el 2026-12-08 en [pila Nuxt](migration-nuxt-stack-2026-12.md) y [herramientas](migration-quality-tooling-2026-12.md). Aquí solo hay versiones y requisitos.
- Corrección: TypeScript 7 no tiene API estable y Volar pide 6.0 (ver [herramientas](migration-quality-tooling-2026-12.md)); Q10 sigue abierta.
- Soporte exacto de `.vue` en oxfmt y de `<script setup>` en Oxlint y Biome.
- Si `nuxt-purgecss` funciona con Nuxt 4 (da igual si se retira).
- Fecha de Nuxt 5 (el roadmap dice «Q4 2026, estimado»).

[^npm]: Registro npm, 2026-12-08.
[^roadmap]: Nuxt, roadmap.
[^upgrade]: Nuxt, guía de actualización.
[^i18n-mig]: @nuxtjs/i18n, migración.
[^seo]: Nuxt SEO.
[^lazy]: Nuxt, componentes.
[^delay]: nuxt-delay-hydration.
[^purge]: nuxt-purgecss.
[^oxc]: Oxc, compatibilidad.
[^biome]: Biome, lenguajes.
[^vuetsc]: vue-tsc, versiones.
[^typecheck]: Nuxt, typecheck.
[^eslint10]: ESLint 10.
[^node]: Node.js, calendario.
[^tw]: Tailwind, guía de Nuxt.
