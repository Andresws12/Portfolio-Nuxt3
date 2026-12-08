---
type: Journal
title: Paso 2: plataforma y cadena de calidad
description: Node 22.23.4, pnpm 12, Nuxt 4.7.1 y módulos, ESLint 10, Stylelint 18, tipos con TS 6.0.3; pnpm check en verde.
tags: [proceso, frontend, a11y]
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T11:52:25Z }
---

# Hecho

- Bloque 0: Node 22.23.4 (`.nvmrc`, `.node-version`, CI), pnpm 12.26.0 con `packageManager` y `pnpm-workspace.yaml` (`allowBuilds`), sin `.npmrc`; declarado `@typescript-eslint/parser`; borrados 5 imports de `vue-i18n`; eslint, `@nuxt/eslint` y `@nuxt/hints` a `devDependencies`; acciones del CI actualizadas.
- Bloque 1: Nuxt 4.7.1, Vue 3.5.47, i18n 10.8.0, image 2.2.1, schema-org 7.1.3, robots 7.1.0, sitemap 9.3.0, `@nuxt/hints` 1.1.6; sin `vue-router` directo; quitada la opción `vueI18n` que apuntaba a un fichero inexistente.
- Bloque 2: ESLint 10.16, `@nuxt/eslint` 1.17, Prettier 3.10.2, `@typescript-eslint/parser` 8.75.0 y `eslint-plugin-vuejs-accessibility` (3 avisos).
- Bloque 3: Stylelint 18, configs 18 y 2, `postcss-html` 2, Sass 1.108.2; retirado `@nuxtjs/stylelint-module`; `.stylelintignore` con `dist`.
- Tipos: TypeScript 6.0.3 y `vue-tsc`; `keywords` movido de `useSeoMeta` a `useHead` en 5 páginas (Unhead 3 lo quitó del tipo).
- `pnpm check` = formato, ESLint, Stylelint, tipos y validador del cerebro; en verde. Sin avisos de pares. `pnpm generate` prerrenderiza 86 rutas.

# Decisiones

- Node 22.23.4 en lugar del 26 del plan: es el de la imagen v3 de Cloudflare Pages y cumple `^22.22.3`.
- TypeScript 7.0.2 probado y descartado (Q10): rompe `vue-tsc` 3.4.1 (`ERR_PACKAGE_PATH_NOT_EXPORTED`) y los pares de Volar y `typescript-eslint`. Se queda 6.0.3.
- No se acepta la excepción de `minimumReleaseAge` que pnpm añadió solo para `@nuxt/hints@1.1.7`: se fija 1.1.6. `yargs` se re-resolvió a 18.2.0.
- ADR 0003 y 0008 tratadas como propuesta (siguen `draft`).

# Siguiente

- Paso 3 (limpieza), tras revisar auditoría y plan contra el código de `origin/main`.
- Usuario: instalar pnpm 12 en local; definir `PNPM_VERSION` y poner Pages en v3; decidir si commitear (ver abajo).
- Fuera de alcance, anotado: hook `PostToolUse` (`.claude/settings.json` está protegido); Pinia 4 (la ADR 0004 la retira); `nitro.preset` de Cloudflare; JS cliente +10 KB gzip; 3 avisos de accesibilidad (`ButtonContact.vue:75`, `ToggleThemeButton.vue:17`) para el paso 4; `keywords` (S8) para el paso 6.

# Bloqueos y preguntas

- Sin commit: todo el paso está sin commitear en `modernize-v2`; instantáneas del diff por bloque en el scratchpad de la sesión.
- Sin verificar: build con preset de Cloudflare Pages; el CI en GitHub (versiones de acciones tomadas de la investigación); `pnpm install` con la caché de Pages.
- El `pnpm` global (9.12.3) rompe los scripts anidados con el nuevo `pnpm-workspace.yaml`: hace falta pnpm 12 en el `PATH`.
