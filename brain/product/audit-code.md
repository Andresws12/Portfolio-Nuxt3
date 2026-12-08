---
type: Audit
title: Auditoría — código, estructura, herramientas y CI
description: Hallazgos del código a 2026-12-08 sobre duplicación, modelo de datos, estilos, código muerto, dependencias, pruebas y CI, con severidad y paso del plan que los corrige.
tags: [frontend, calidad, ci, dependencias]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
---

# Alcance

Lectura estática; no se instaló ni compiló nada (el `pnpm-lock.yaml` tiene cambios sin commitear). Mismas severidades que en [SEO y accesibilidad](/product/audit-seo-a11y.md).

# Estado del repositorio

| # | Sev. | Hallazgo |
|---|---|---|
| G1 | A | **35 ficheros modificados sin commitear**, con fecha de marzo de 2025 (`git status` muestra 37, pero `.env.local` y `.env.production` aparecen modificados por el sandbox del agente, que los oculta; su estado real no se pudo comprobar): cambio de comillas dobles a simples (Prettier), ESLint reescrito, `package.json` y lockfile. Hay que decidir si se commitean o se descartan antes de empezar. **Resuelto el 2026-12-08**: commit `3a21479` y rama `modernize` |
| G2 | A | `.env.local` y `.env.production` **están versionados** en un repo con remoto en GitHub, y `.gitignore` no cubre ningún `.env`. No se han leído. Revisar si contienen secretos; si los hubo alguna vez, rotarlos. **Resuelto el 2026-12-08**: el usuario confirma que solo contienen valores públicos; el agente no los leyó. Falta sacarlos del índice y crear `.env.example` (paso 2) |
| G3 | M | Ramas remotas `develop` y `copy` además de `main`: aclarar cuál es la de trabajo. Resuelto: `modernize`, creada desde `main` |
| G4 | B | `.output/` y `.nuxt/` de marzo de 2025 en disco (ignorados): borrar antes de medir |

# Código

| # | Sev. | Hallazgo | Dónde | Paso |
|---|---|---|---|---|
| C1 | A | ~110 líneas de lógica de fechas **duplicadas** letra a letra, con «meses»/«años» fijos en español y un mes aproximado a 30 días (`Math.ceil` infla la duración) | `CommonCardExperience.vue`, `LayoutWork.vue` | 4 **Cerrado el 2026-12-08** (paso 4) |
| C2 | A | Modelo de datos por banderas: `hasVue`, `hasAngular`… (siete booleanos, siete bloques `<img v-if>` copiados dos veces). Añadir una tecnología toca cuatro sitios | componentes, store | 4 **Cerrado el 2026-12-08** (paso 4) |
| C3 | A | El contenido de cada trabajo está repartido entre la store, cuatro páginas `.vue` casi idénticas, `models/ImagesHeight.ts` y los locales. Añadir un trabajo toca cinco ficheros | `pages/works/*`, store | 4 **Cerrado el 2026-12-08** (paso 4) |
| C4 | M | La store guarda el resultado de `t()` dentro de un `ref`: no reacciona al cambio de idioma. `useI18n()` dentro de una store depende del contexto de quien la llama | `stores/worksExperienceStore.ts` | 4 **Cerrado el 2026-12-08** (paso 4) |
| C5 | M | Prop única `args` (objeto) + `toRefs(props.args)` + valores por defecto de cadena vacía: se pierde el tipado por prop y la validación; nombre heredado de Storybook | componentes | 4 **Cerrado el 2026-12-08** (paso 4) |
| C6 | M | Las páginas eligen su dato por índice: `workArgs[1]` | `pages/works/*` | 4 **Cerrado el 2026-12-08** (paso 4) |
| C7 | M | `ButtonTranslation.vue` usa `changeLanguage` y `locale` que están comentados: rompería al montarse. Hoy no se usa | `components/common/` | 5 **Cerrado el 2026-12-08** (paso 4): el selector vive en `components/ui/LanguageSwitch.vue`; el `reload` forzado queda para el paso 5 **Cerrado de verdad el 2026-12-08** (paso 5): selector como enlace, sin `reload` |
| C8 | B | Código muerto: `utils/colorPalette.ts` (paleta distinta de la real), `models/formUtils/FormRegEx.ts`, `models/user/JokesData.ts`, `models/utils/MediaQueries.ts`, `models/Language.ts`, `models/utils/Code.ts`, `models/icons/fontawesome/`; claves de locale `maintenancePage`, `inputs`, `notifications`, `errors` | varios | 3 **Cerrado el 2026-12-08** (paso 3; H3, H7, P7 ya en el paso 2) |
| C9 | B | Imports explícitos de componentes que Nuxt autoimporta, e `import { NuxtImg, NuxtPage } from '#components'` añadido en cinco ficheros (`NuxtPage` no se usa en cuatro) | componentes | 3 **Cerrado el 2026-12-08** (paso 3; H3, H7, P7 ya en el paso 2) |
| C10 | B | Bloques `<script>` y `<style>` vacíos con comentarios `// Code`, `//styles` | varios | 3 **Cerrado el 2026-12-08** (paso 3; H3, H7, P7 ya en el paso 2) |
| C11 | B | `CommonCardExperience.vue` tiene 380 líneas; el límite objetivo es 150 | — | 4 **Cerrado el 2026-12-08** (paso 4) |

# Estilos

| # | Sev. | Hallazgo | Paso |
|---|---|---|---|
| E1 | M | Variables SCSS en tiempo de compilación (`$main-color`): no permiten tema oscuro, alto contraste ni preferencias en ejecución. Sin capa semántica: los componentes usan el color crudo | 7 **Cerrado el 2026-12-08** (paso 7) |
| E2 | M | Valores mágicos por todas partes: `55px 200px`, `25px`, `15px`, radios 5/15/25, cinco sombras distintas. Sin escala de espaciado, radios ni tipografía | 7 **Cerrado el 2026-12-08** (paso 7, espaciado en tokens) |
| E3 | M | Breakpoints de escritorio primero (`width <= 768px`) y layout por paddings fijos en vez de contenedor con ancho máximo | 7 **Cerrado el 2026-12-08** (paso 7, salvo el arte fijo decorativo del personaje) |
| E4 | B | Filtros CSS precalculados para teñir SVG (`$main-filter-color`): sustituir por `currentColor` en SVG en línea | 7 **Cerrado el 2026-12-08** (paso 7): máscara CSS con `--color-icon` |
| E5 | B | `-webkit-fill-available`, `transition: all`, `font-size: 1.15rem` en `body`; `.stylelintignore` apunta a rutas `src/` que no existen | 7 **Cerrado el 2026-12-08** (paso 7) |

# Herramientas y dependencias

| # | Sev. | Hallazgo | Paso |
|---|---|---|---|
| H1 | A | Versiones de marzo de 2025: Nuxt 3.15, i18n 9.2, ESLint 9, Cypress 14. Estado actual en [ecosistema Nuxt](/research/nuxt-ecosystem-2026-12.md) | 2 |
| H2 | M | `.nvmrc` y `.node-version` en 20.9.0 (Node 20 terminó su soporte el 2026-04-30); la máquina local tiene Node 26.14 y pnpm 9.12.3; `engines.pnpm: "*"`, sin `packageManager` | 2 |
| H3 | M | `eslint-plugin-jest` en `dependencies` y configurado en ESLint para `src/**/*.spec.ts` (ni hay Jest ni existe `src/`); `vitest` instalado sin ninguna prueba; `@intlify/unplugin-vue-i18n` sin uso aparente | 3 **Cerrado el 2026-12-08** (paso 3; H3, H7, P7 ya en el paso 2) |
| H4 | M | `.npmrc` con `shamefully-hoist=true` oculta dependencias no declaradas: `eslint.config.js` importa `typescript-eslint`, que no está en `package.json` y solo resuelve por el hoisting | 2 |
| H5 | M | `@nuxt/devtools: "latest"`: versión sin fijar | 2 |
| H6 | M | Sin `nuxt typecheck` / `vue-tsc` en ningún script; `tsconfig.json` solo extiende el de Nuxt | 2 |
| H7 | B | Doce scripts `test:*` casi iguales; `name: "nuxt-app"`; `lint` con `npx` | 3 **Cerrado el 2026-12-08** (paso 3; H3, H7, P7 ya en el paso 2) |
| H8 | B | `README.md` describe un proyecto Vue 3 + Vite con Storybook que ya no es este | 10 **Cerrado el 2026-12-08** (paso 10) |

# Pruebas y CI

| # | Sev. | Hallazgo | Paso |
|---|---|---|---|
| P1 | A | El job de Cypress usa `matrix.node-version` **sin definir matriz**: la versión de Node queda vacía. El de lint usa Node 18 | 9 **Cerrado el 2026-12-08** (paso 9) |
| P2 | A | Sin prueba automática de accesibilidad ni de SEO (títulos, canonical, hreflang, JSON-LD, enlaces rotos) | 9 **Cerrado el 2026-12-08** (paso 9) |
| P3 | M | e2e contra `pnpm dev`, no contra el build de producción; un solo fichero que comprueba textos fijos en español | 9 **Cerrado el 2026-12-08** (paso 9) |
| P4 | M | Acciones en `@v3` (obsoletas), sin fijar a SHA, sin `permissions`, pnpm instalado con `npm i -g`, sin `--frozen-lockfile`, se ejecuta en cada push de cada rama | 9 **Cerrado el 2026-12-08** (paso 9) |
| P5 | M | Sin Dependabot, sin auditoría de dependencias, sin escáner de secretos, sin presupuesto de rendimiento | 9 **Cerrado el 2026-12-08** (paso 9) |
| P6 | B | Selectores `data-cy` en cada elemento (42): ruido en el HTML de producción; preferir consultas por rol y nombre accesible | 9 **Cerrado el 2026-12-08** (paso 9) |
| P7 | B | Carpeta `cypress/e2e/utilities` con `loginCredentials.ts` y `RequestStatus.ts`, heredados de otro proyecto | 3 **Cerrado el 2026-12-08** (paso 3; H3, H7, P7 ya en el paso 2) |
