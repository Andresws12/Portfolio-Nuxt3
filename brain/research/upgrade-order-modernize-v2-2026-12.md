---
type: Research
title: Inventario de versiones y orden de subida de la rama modernize-v2 (2026-12-08)
description: Instalado (lockfile) frente a última de cada dependencia, Node, pnpm y medición, con pares cruzados, módulos sin mantenimiento y orden de subida por bloques con riesgo y comprobaciones.
tags: [versiones, migracion, nuxt, pnpm, node]
status: draft
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T15:00:00Z }
stale_after: 2027-02-08
sources:
  - { id: npm, resource: "https://registry.npmjs.org/", title: "Registro npm: dist-tags, time, engines, dependencies, peerDependencies y peerDependenciesMeta (consulta 2026-12-08)" }
  - { id: lock, resource: "pnpm-lock.yaml", title: "Lockfile del repo en la rama modernize-v2 (local, leído 2026-12-08)" }
  - { id: node, resource: "https://raw.githubusercontent.com/nodejs/Release/main/schedule.json", title: "Node.js: calendario de versiones (consulta 2026-12-08)" }
  - { id: nuxt-rel, resource: "https://github.com/nuxt/nuxt/releases", title: "Nuxt: notas de versión 4.2.2 a 4.7.1" }
  - { id: pnpm-rel, resource: "https://github.com/pnpm/pnpm/releases", title: "pnpm: notas de versión 10.0.0, 11.0.0 y 12.0.0" }
  - { id: gha, resource: "https://github.com/actions/setup-node/releases", title: "GitHub Actions: últimas versiones de checkout, setup-node y pnpm/action-setup (consulta 2026-12-08)" }
---

# Pregunta

Qué hay instalado de verdad (lockfile, no el `package.json` de investigaciones anteriores), cuál es la última estable y en qué orden subir. Cambios incompatibles por tema: [pila Nuxt](migration-nuxt-stack-2026-12.md) y [calidad y medición](migration-quality-tooling-2026-12.md). «Instalado» sale del lockfile[^lock]; «última» y requisitos, del registro npm el 2026-12-08[^npm].

# Inventario

| Pieza | Instalado | Última (fecha) | Nota |
|---|---|---|---|
| Node | 25.2.1 (`.nvmrc`, `.node-version`, CI `25.x`) | 26 LTS desde 2026-10-28; 24 LTS | **Node 25 terminó el 2026-06-01**[^node] |
| pnpm | 9.12.3 local; CI `version: 9` | 12.26.0 (2026-12-02) | Salta 10, 11 y 12 |
| nuxt | 4.2.1 | 4.7.1 (2026-11-30) | Vite 7.2.6 → 8.4; unhead 2.0.19 → 3.5; vue-router 4.6.3 → 5.5 |
| vue | 3.5.25 | 3.5.47 (2026-12-03) | Nuxt 4.7.1 pide `^3.5.46` |
| vue-router | ^4.6.3 (directo) | 5.6.1 (2026-12-02) | Nuxt trae el suyo |
| @nuxtjs/i18n | 10.2.1 | 10.8.0 (2026-12-02) | Mismo mayor; pide `@nuxt/kit ^4.7.0` |
| @nuxt/image | 2.0.0 | 2.2.1 (2026-10-30) | Mismo mayor; IPX 4 |
| @nuxtjs/robots | 5.6.1 | 7.1.0 (2026-11-23) | Dos mayores |
| @nuxtjs/sitemap | 7.4.8 | 9.3.0 (2026-12-02) | Dos mayores |
| nuxt-schema-org | 5.0.9 | 7.1.3 (2026-12-01) | Dos mayores; pide `unhead ^3.5` |
| @nuxt/hints | 1.0.0-alpha.3 | 1.1.7 (2026-12-07) | De alfa a estable |
| @nuxt/eslint | 1.11.0 | 1.17.0 (2026-08-06) | Admite ESLint 9 y 10 |
| eslint | ^9.39.1 (9.39.1) | 10.16.0 (2026-11-27) | Mayor nueva |
| eslint-config-prettier | 10.1.8 | 10.2.0 (**2026-12-08**) | Publicada hoy |
| prettier | 3.7.4 | 3.10.2 (2026-12-03) | Mismo mayor |
| sass | 1.94.2 | 1.108.2 (2026-11-11) | Mismo mayor |
| stylelint | 16.26.1 | 18.2.0 (2026-12-02) | Dos mayores |
| stylelint-config-standard-scss | 16.0.0 | 18.0.0 (2026-11-12) | Par `stylelint ^18` |
| stylelint-config-recommended-vue | 1.6.1 | 2.0.0 (2026-08-01) | Pares `postcss-html ^2` y `stylelint-config-html >=2` |
| postcss-html | 1.8.0 | 2.0.1 (2026-11-16) | Node `^22.12 \|\| >=24` |
| @nuxtjs/stylelint-module | 5.2.1 | 5.2.1 (2025-03-19) | **Sin versión en 21 meses**; ver abajo |
| pinia / @pinia/nuxt | 3.0.4 / 0.11.3 | 4.1.0 / 1.0.3 (2026-10-14) | Mayor nueva |
| typescript | 5.9.3 (transitivo, no declarado) | 7.0.2 (2026-07-08); 6.0.3 | Q10 abierta: no se decide aquí |
| lighthouse | 13.7.0 | 13.7.0 (2026-12-02) | Al día |
| puppeteer-core | 26.0.0 | 26.0.0 (2026-12-02) | Al día |
| axe-core / chrome-launcher | 4.14.1 / 1.2.3 | 4.14.1 / 1.2.3 | Al día |

# Hallazgos: requisitos cruzados

- Intersección de `engines` de Nuxt 4.7.1, robots, sitemap, schema-org, Stylelint 18 y `@nuxt/cli` 4.1.1: `^22.22.3 || ^24.15.0 || >=26`[^npm]. **Node 25.2.1 queda fuera**.
- Node 26 es LTS activa desde 2026-10-28 y acaba el 2029-04-30; la 24 acaba el 2028-04-30; la 22, el 2027-04-30[^node]. La versión que pone el servidor de compilación depende de hosting: Cloudflare Pages v3 (decidido; ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md)): aquí solo se fija el mínimo.
- `nuxt@4.7.1` declara `rolldown ^1.1.5` como par **no opcional** (solo `@types/node` y `@parcel/watcher` lo son) y depende de `vue-router ^5.5.3` y `unhead ^3.5.4`[^npm]. El `vue-router ^4.6.3` directo del repo es el único que lo contradice.
- `@nuxtjs/i18n` 10.8.0 depende de `@nuxt/kit ^4.7.0`, `vue-router ^5.5.1` y `unhead ^3.5.2`; `@nuxt/image` 2.2.1 de `@nuxt/kit ^4.6.3`; `@nuxt/hints` 1.1.7 de `@nuxt/kit ^4.6.1`; los tres módulos SEO piden `nuxt ^4.6 || ^5`[^npm]. Todos suben con Nuxt, no antes.
- `nuxt-schema-org` 5.0.9 declara par opcional `unhead ^2.0.7`[^npm]: con Unhead 3 queda fuera de rango. Robots 5.6.1 y sitemap 7.4.8 no declaran pares: si aguantan Nuxt 4.7: **sin verificar**.
- `@pinia/nuxt` 1.0.3 exige `pinia ^4.1.0`; Pinia 4.1 exige `@vue/devtools-api ^8.2.1` (no opcional)[^npm].
- `@nuxt/eslint` 1.17.0 admite `eslint ^9 || ^10`, pero su `@nuxt/eslint-config` depende de `@eslint/js ^10.0.1`, que pide ESLint 10[^npm]. Si con ESLint 9 sale un aviso de pares: **sin verificar**.
- `typescript-eslint` 8.75.0 declara `typescript >=4.8.4 <6.1.0`; la última 6.0.x es 6.0.3[^npm].
- `lighthouse` 13.7.0 depende de `puppeteer-core ^26.0.0`, `axe-core 4.14.1` y `chrome-launcher ^1.2.3`: coinciden con lo instalado; pide Node ≥22.19[^npm].

# Hallazgos: sin mantenimiento y huecos en `package.json`

- `@nuxtjs/stylelint-module`: sin versión desde 2025-03-19, depende de `@nuxt/kit ^3.16.0` y **no está en `modules`** de `nuxt.config.ts` (`rg` hoy)[^npm]. Propuesta: retirarlo.
- `nuxt-delay-hydration` y `nuxt-purgecss` ya no están instalados; no hay nada que retirar.
- Importados sin declarar y hoy resueltos por `shamefully-hoist=true` de `.npmrc`: `@typescript-eslint/parser` (`eslint.config.mjs`) y `vue-i18n` (5 ficheros de `app/`). pnpm ≥11 solo lee autenticación y registro de `.npmrc`[^pnpm-rel]: dejarán de resolverse.
- `eslint`, `@nuxt/eslint` y `@nuxt/hints` están en `dependencies`, no en `devDependencies` (propuesta: moverlos; no afecta al build).
- Scripts de instalación: pnpm 10 los bloquea por defecto y pnpm 11 los gobierna con `allowBuilds`[^pnpm-rel]. El lockfile contiene `esbuild`, `sharp` y `unrs-resolver`, que suelen llevarlos; si los necesitan aquí: **sin verificar** hasta instalar.

# Orden recomendado por bloques

| Bloque | Qué sube | Riesgo | Qué verificar |
|---|---|---|---|
| 0. Plataforma | Node 26 (o ≥24.15) en `.nvmrc`, `.node-version` y CI; declarar `@typescript-eslint/parser` y quitar `import … from 'vue-i18n'` (autoimport); pnpm 12; acciones del CI (`checkout`, `setup-node`, `pnpm/action-setup` hoy v7, v7 y v6[^gha]) | Medio | `pnpm install` sin avisos de scripts bloqueados; `pnpm lint` y `pnpm build` iguales que antes; CI en verde |
| 1. Núcleo | nuxt 4.7.1, vue 3.5.47, quitar `vue-router` directo, declarar `rolldown`, i18n 10.8, image 2.2.1, hints 1.1.7, robots 7, sitemap 9, schema-org 7 (juntos: comparten Unhead 3) | **Alto** | `pnpm build` y `generate`; HTML de `/` y `/en` con `hreflang`, `canonical`, JSON-LD y `robots`; `sitemap.xml` y `robots.txt` (`public/_robots.txt` sigue en `public/`); avisos de i18n sobre `vueI18n: './nuxt-i18n.ts'`; `<NuxtImg sizes>`; [baseline-measure](/product/baseline.md) sin regresión |
| 2. Lint y formato | eslint 10, @nuxt/eslint 1.17, eslint-config-prettier 10.2, prettier 3.10.2 | Medio | `pnpm lint:eslint`; `pnpm format` y revisar el diff antes de aceptarlo (los cambios de formato 3.8 a 3.10 no se leyeron) |
| 3. Estilos | stylelint 18, config-standard-scss 18, config-recommended-vue 2, postcss-html 2, sass 1.108.2; retirar `@nuxtjs/stylelint-module` | Medio | `pnpm lint:stylelint` (reglas de anidamiento 17 y 18); CSS compilado y capturas del tema oscuro y claro iguales |
| 4. Estado | pinia 4.1 y @pinia/nuxt 1.0.3 solo si el paso 4 no las retira ya | Bajo | Tema persistido tras recargar; sin error de hidratación |
| 5. Medición | Nada: ya al día | Bajo | Repetir `tools/baseline-measure.mjs` tras cada bloque como prueba de regresión |
| Fuera | TypeScript 7 y `vue-tsc` | — | Decide Q10; si se declara `typescript`, la 6.0.3 cumple el par de `typescript-eslint` (propuesta) |

- Propuesta: si el bloque 1 falla y no se sabe por qué módulo, bisecar quitando SEO primero. Nuxt 4.4.8 (2026-06-08) devolvió Unhead a v2[^nuxt-rel] y sirve de escalón, pero `@nuxtjs/i18n` 10.8 exige kit `^4.7`.
- Los bloques 2 y 3 no dependen entre sí; ambos dependen del 0.

# Sin resolver

- Versión de Node del alojamiento (hosting: Cloudflare Pages v3, decidido; ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md)) y si se mantiene TypeScript fuera de la subida ([Q10](/product/open-questions.md)).
- Si robots 5.6.1 y sitemap 7.4.8 funcionan con Nuxt 4.7 (solo importa si se parte el bloque 1).
- `allowBuilds` necesarios, avisos de pares de `@nuxt/eslint` con ESLint 9 y cambios de formato de Prettier 3.8 a 3.10.

[^npm]: Registro npm, 2026-12-08.
[^lock]: Lockfile del repo.
[^node]: Node.js, calendario.
[^nuxt-rel]: Nuxt, notas de versión.
[^pnpm-rel]: pnpm, notas de versión 10.0.0 y 11.0.0.
[^gha]: GitHub Actions, versiones.
