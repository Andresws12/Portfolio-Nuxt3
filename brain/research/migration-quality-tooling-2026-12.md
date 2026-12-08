---
type: Research
title: Migración de herramientas de calidad y medición a 2026-12-08
description: Cambios incompatibles de ESLint 10, Stylelint 18, Sass, Prettier y TypeScript 7, y estado de Lighthouse, axe, puppeteer-core y chrome-launcher, cruzados con la configuración actual de modernize-v2.
tags: [eslint, stylelint, typescript, sass, prettier, lighthouse, migracion]
status: draft
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T15:00:00Z }
stale_after: 2027-02-08
sources:
  - { id: npm, resource: "https://registry.npmjs.org/", title: "Registro npm: engines, dependencies y peerDependencies (consulta 2026-12-08)" }
  - { id: eslint10, resource: "https://eslint.org/docs/latest/use/migrate-to-10.0.0", title: "ESLint: migración a v10" }
  - { id: nuxt-eslint, resource: "https://github.com/nuxt/eslint/releases", title: "@nuxt/eslint: notas de versión 1.12 a 1.17" }
  - { id: sl17, resource: "https://stylelint.io/migration-guide/to-17", title: "Stylelint: migración a v17" }
  - { id: sl18, resource: "https://stylelint.io/migration-guide/to-18", title: "Stylelint: migración a v18" }
  - { id: sass-rel, resource: "https://github.com/sass/dart-sass/releases", title: "Dart Sass: notas de versión 1.94 a 1.108" }
  - { id: prettier-rel, resource: "https://github.com/prettier/prettier/releases", title: "Prettier: notas de versión 3.8 a 3.10" }
  - { id: ts7, resource: "https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/", title: "Microsoft: anuncio de TypeScript 7.0 (blog oficial del fabricante)" }
  - { id: pptr, resource: "https://github.com/puppeteer/puppeteer/releases", title: "Puppeteer: notas de versión 26.0.0" }
---

# Pregunta

Qué cambia entre lo instalado y la última estable en lint, estilos, formato, tipos y medición, y qué toca la configuración de hoy. Versiones y orden: [orden de subida](upgrade-order-modernize-v2-2026-12.md). Plataforma y Nuxt: [pila Nuxt](migration-nuxt-stack-2026-12.md). Versiones y pares: registro npm el 2026-12-08[^npm]. Ya no hay Cypress, Vitest ni dotenv en el repo: no se migran.

# Hallazgos: ESLint 9.39.1 → 10.16.0

- Cambios de ESLint 10: Node `^20.19 || ^22.13 || >=24`; adiós eslintrc; la configuración se busca desde el directorio de cada fichero; `/* eslint-env */` es error; `eslint:recommended` suma `no-unassigned-vars`, `no-useless-assignment` y `preserve-caught-error`; las referencias JSX cuentan como uso[^eslint10].
- Uso en el repo: `eslint.config.mjs` ya es plano y `rg` no encuentra `eslint-env`. Las reglas nuevas pueden dar avisos en el código existente: **sin verificar** hasta ejecutarlo.
- `@nuxt/eslint` 1.15.0 relajó los pares para admitir ESLint 10; 1.17.0 declara `eslint ^9 || ^10`[^nuxt-eslint][^npm]. Su `@nuxt/eslint-config` depende de `eslint-plugin-vue ^10.10` (admite ESLint 10, 10.13.0 hoy), `vue-eslint-parser ^10.4.1` y `@typescript-eslint/parser ^8.66`[^npm]: ya trae el analizador de TypeScript.
- Propuesta: el bloque «workaround» de `eslint.config.mjs` (parser de `.vue` y `.ts` importado de `@typescript-eslint/parser`, que no está declarado) puede sobrar con `@nuxt/eslint` 1.17; si se conserva, declarar el paquete. Probarlo cuesta un `pnpm lint:eslint`.
- `eslint-config-prettier` 10.2.0 (publicada hoy) sigue admitiendo `eslint >=7`[^npm]; qué cambió respecto a 10.1.8: **sin verificar**.

# Hallazgos: Stylelint 16.26.1 → 18.2.0 y estilos

| Pieza | Instalado → última | Requisito / cambio |
|---|---|---|
| stylelint | 16.26.1 → 18.2.0 | Node `^22.22.2 \|\| ^24.15 \|\| >=26`[^npm] |
| stylelint-config-standard-scss | 16.0.0 → 18.0.0 | Depende de `config-standard ^41` y `config-recommended-scss ^18`; par `stylelint ^18`[^npm] |
| stylelint-config-recommended-vue | 1.6.1 → 2.0.0 | Pares `postcss-html ^2`, `stylelint-config-html >=2`, `recommended` y `recommended-scss >=14`; mantiene `./scss`[^npm] |
| postcss-html | 1.8.0 → 2.0.1 | Node `^22.12 \|\| >=24`; par `postcss ^8.5`[^npm] |

- v17: solo ESM; Node ≥20.19; `--fix` pasa a modo `strict` (`--fix=lax` para el anterior); las reglas `selector-max-*`, `no-descending-specificity`, `no-duplicate-selectors` y `selector-no-qualifying-type` siguen el anidamiento CSS estándar y la guía recomienda desactivar algunas en SCSS[^sl17].
- v18: Node ≥22.22.2; CLI con `parseArgs` (banderas en kebab-case, `--fix` necesita `=` antes de su valor); elimina `declaration-block-single-line-max-declarations`; `declaration-property-value-no-unknown` ya no avisa de valores inválidos (lo hace `value-no-invalid`); las rutas de `extends` sin extensión exigen ruta completa[^sl18].
- Uso en el repo: `.stylelintrc.json` extiende `stylelint-config-standard-scss` y `stylelint-config-recommended-vue/scss` por nombre de paquete (válido) y ajusta cuatro reglas; los scripts usan `stylelint "**/*.{css,scss,vue}"` y `--fix` sin valor. Falsos avisos por el anidamiento de la 17: **sin verificar**. Las notas de `config-standard-scss` 17 y 18, `config-recommended-vue` 2 y `postcss-html` 2: **sin verificar**.
- Con `autoInstallPeers`, `stylelint-config-html` y `stylelint-config-recommended-scss` se instalan solos; propuesta: declararlos en `devDependencies`.
- `@nuxtjs/stylelint-module` 5.2.1 no está en `modules` y no publica desde 2025-03: retirarlo (ver [orden de subida](upgrade-order-modernize-v2-2026-12.md)).

# Hallazgos: Sass 1.94.2 → 1.108.2 y Prettier 3.7.4 → 3.10.2

- Sass: ninguna entrada marca ruptura de API pública. Cambios «potencialmente incompatibles»: `@function`/`@mixin` con nombre `--*` (1.94), `if()` antiguo obsoleto (1.95), nombres de función como `url`/`expression` y `[class]a` obsoletos (1.99 y 1.100), conversión de colores y escapes CSS (1.103 a 1.106, 1.108 deshace parte)[^sass-rel]. El SCSS del repo usa `@use`, `sass:map` y `map.get`; `rg` no encuentra `if(`, `@import` activo, `darken`, `lighten` ni `math.div`. Requisito: Node ≥20.19[^npm].
- Prettier: 3.8, 3.9 y 3.10 añaden sintaxis nuevas y arreglos de Markdown, Flow y Angular; las notas de 3.8 a 3.10 no se leyeron entera: si cambia el formato de `.vue`, `.scss` o `.json`, **sin verificar**. `format:check` es parte de `pnpm lint` y del CI: tras subir, ejecutar `pnpm format` y revisar el diff antes de aceptar[^prettier-rel].

# Hallazgos: TypeScript

- 7.0.2 es la última; 6.0.3 la última 6.0.x[^npm]. TypeScript no está declarado: el 5.9.3 del lockfile llega por pares de otros paquetes.
- 7.0 no trae API programática (se espera otra en 7.1); «proyectos con Vue necesitan seguir con 6.0 por ahora»; typescript-eslint se enlaza con un alias a `@typescript/typescript6`; `baseUrl` y `moduleResolution: node` son error[^ts7].
- `typescript-eslint` 8.75.0 declara `typescript <6.1.0`; `vue-tsc` 3.4.1 declara `typescript >=5.0.0`[^npm]. El repo no tiene script de tipos ni `vue-tsc`. **Q10 sigue abierta** ([preguntas](/product/open-questions.md)): aquí solo constan los pares; la decisión necesita su prueba de humo.

# Hallazgos: medición (lighthouse, axe-core, puppeteer-core, chrome-launcher)

- Las cuatro piezas ya están en la última (lighthouse 13.7.0, puppeteer-core 26.0.0, axe-core 4.14.1, chrome-launcher 1.2.3)[^npm]. Lighthouse depende de `puppeteer-core ^26.0.0`, `axe-core 4.14.1` y `chrome-launcher ^1.2.3`: una sola copia de cada una.
- Requisitos de Node: lighthouse ≥22.19, puppeteer-core ≥22.12[^npm]: ambos dentro del mínimo del bloque 0.
- Puppeteer 26.0.0 (2026-12-02) rompe: API de extensiones, `Keyboard` (Shift en teclas de un carácter), clic (desplaza y comprueba elementos cubiertos) y objetivos de pestañas y prerender[^pptr]. `tools/baseline-measure.mjs` solo usa `launch`, `lighthouse()`, `puppeteer.connect`, `evaluate` y lee `node_modules/axe-core/axe.min.js`: ninguna afectada. Esa ruta de `axe.min.js` solo existe si `axe-core` es dependencia directa (lo es).
- Lighthouse y axe sirven como prueba de regresión tras cada bloque; que el script siga funcionando con Chrome del sistema se comprobó en el paso 1 (bitácora), no hoy.

# Sin resolver

- Avisos nuevos de `eslint:recommended` de ESLint 10 y falsos avisos de Stylelint 17 y 18 sobre el SCSS actual.
- Notas de formato de Prettier 3.8 a 3.10; notas de `config-standard-scss` 17/18, `config-recommended-vue` 2 y `postcss-html` 2.
- TypeScript 7 con `vue-tsc` y `nuxt typecheck` (Q10): falta la declaración de soporte de `vue-tsc`.
- Si `@nuxt/eslint` 1.17 hace innecesario el bloque «workaround» de `eslint.config.mjs`.

[^npm]: Registro npm, 2026-12-08.
[^eslint10]: ESLint, migración a v10.
[^nuxt-eslint]: @nuxt/eslint, versiones.
[^sl17]: Stylelint, migración a v17.
[^sl18]: Stylelint, migración a v18.
[^sass-rel]: Dart Sass, versiones.
[^prettier-rel]: Prettier, versiones.
[^ts7]: Microsoft, TypeScript 7.0.
[^pptr]: Puppeteer, 26.0.0.
