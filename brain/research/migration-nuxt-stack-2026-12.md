---
type: Research
title: Migración de la pila Nuxt a 2026-12-08 — pnpm, Nuxt 4.7, Unhead 3, i18n, módulos SEO, imagen y Pinia
description: Cambios incompatibles entre lo instalado en modernize-v2 (Nuxt 4.2.1, i18n 10.2.1) y la última estable, cruzados con el código actual; alimenta el paso 2 del plan.
tags: [nuxt, migracion, versiones, pnpm, i18n, seo]
status: draft
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T15:00:00Z }
stale_after: 2027-02-08
sources:
  - { id: npm, resource: "https://registry.npmjs.org/", title: "Registro npm: engines, dependencies y peerDependencies (consulta 2026-12-08)" }
  - { id: nuxt-rel, resource: "https://github.com/nuxt/nuxt/releases", title: "Nuxt: notas de versión 4.2.2 a 4.7.1" }
  - { id: unhead3, resource: "https://unhead.unjs.io/docs/migration-guide/v3", title: "Unhead: migración a v3" }
  - { id: i18n-mig, resource: "https://i18n.nuxtjs.org/docs/guide/migrating", title: "@nuxtjs/i18n: migración a v10 y deprecaciones de v11" }
  - { id: i18n-opt, resource: "https://i18n.nuxtjs.org/docs/api/options", title: "@nuxtjs/i18n: opciones" }
  - { id: i18n-rel, resource: "https://github.com/nuxt-modules/i18n/releases", title: "@nuxtjs/i18n: notas de versión 10.3 a 10.8" }
  - { id: seo5, resource: "https://nuxtseo.com/docs/nuxt-seo/migration-guide/v4-to-v5.md", title: "Nuxt SEO: migración v4 a v5" }
  - { id: seo6, resource: "https://nuxtseo.com/docs/nuxt-seo/migration-guide/v5-to-v6.md", title: "Nuxt SEO: migración v5 a v6 (mapa de versiones)" }
  - { id: robots7, resource: "https://nuxtseo.com/docs/robots/releases/v7.md", title: "Nuxt Robots v7: notas de versión" }
  - { id: image-rel, resource: "https://github.com/nuxt/image/releases", title: "@nuxt/image: notas de versión 2.0.0 a 2.2.1" }
  - { id: hints-rel, resource: "https://github.com/nuxt/hints/releases", title: "@nuxt/hints: notas de versión 1.0.0 y 1.1.0" }
  - { id: pinia4, resource: "https://github.com/vuejs/pinia/releases/tag/v4.0.0", title: "Pinia 4.0.0: notas de versión" }
  - { id: vr5, resource: "https://router.vuejs.org/guide/migration/v4-to-v5.html", title: "Vue Router: migración a v5" }
  - { id: pnpm-rel, resource: "https://github.com/pnpm/pnpm/releases", title: "pnpm: notas de versión 10.0.0, 11.0.0 y 12.0.0" }
---

# Pregunta

Qué cambia entre lo instalado (lockfile) y la última estable en plataforma, Nuxt y módulos, y qué toca el código de hoy. Inventario y orden: [orden de subida](upgrade-order-modernize-v2-2026-12.md). Calidad y medición: [herramientas](migration-quality-tooling-2026-12.md). «Uso en el repo» sale de `rg` y de leer los ficheros el 2026-12-08. Las versiones de este documento: registro npm[^npm].

# Hallazgos: pnpm 9.12 → 12.26

| Mayor | Cambio incompatible |
|---|---|
| 10 | Scripts de instalación de dependencias desactivados; `public-hoist-pattern` vacío (ya no se elevan paquetes con `eslint` ni `prettier` en el nombre); pnpm gestiona su propia versión según `packageManager`[^pnpm-rel] |
| 11 | Exige Node ≥22; `.npmrc` solo para autenticación y registro; `allowBuilds` sustituye a `onlyBuiltDependencies`; `minimumReleaseAge` de 1 día y `blockExoticSubdeps` por defecto[^pnpm-rel] |
| 12 | Una clave desconocida en `pnpm-workspace.yaml` falla si el proyecto fija versión de pnpm; `engineStrict` falla por `dependencies` incompatibles; `install --frozen-lockfile false` ya no existe[^pnpm-rel] |

- Uso en el repo: `.npmrc` solo tiene `shamefully-hoist=true` (pnpm ≥11 lo ignora); no hay `pnpm-workspace.yaml` ni campo `packageManager`; el CI ejecuta `pnpm install` sin banderas. Dependen de ese hoisting `eslint.config.mjs` (`@typescript-eslint/parser`) y cinco ficheros que importan `useI18n` de `'vue-i18n'` (propuesta: declarar el primero y borrar los imports de los segundos; el autoimport de Nuxt los cubre).
- Que pnpm 12 lea sin cambios un lockfile `9.0`: **sin verificar**; basta instalar para saberlo.
- `eslint-config-prettier` 10.2.0 salió hoy: con `minimumReleaseAge` de 1 día pnpm ≥11 no la resolverá hasta 24 h después (deducción de [^pnpm-rel]).

# Hallazgos: Nuxt 4.2.1 → 4.7.1

- 4.4.0: Vue Router 5 y fuera `unplugin-vue-router`; 4.5.0: Vite 8, Unhead 3, unctx 3 («para la mayoría de apps, transparente»); 4.6.0: Node ≥22.21 y CLI 4 sin cambios incompatibles para Nuxt 4; 4.7.0: Nitro v3 solo si `nitro` está en `package.json`[^nuxt-rel]. El 4.4.8 devolvió Unhead a v2.
- Vue Router 5 solo afecta a quien usa `unplugin-vue-router`[^vr5]. El repo no lo usa y no tiene clave `vite:` en `nuxt.config.ts`: nada que migrar. La clave `nitro: { compressPublicAssets }` es de Nitro v2 y sigue válida mientras no se añada `nitro` v3 (propuesta: no añadirlo).
- Seguridad: 4.6.3 corrige tres avisos del servidor de desarrollo de Vite (GHSA-x287-wcfc-q46c, GHSA-648h-gw55-m2g7, GHSA-3xf4-9g3c-4h4w)[^nuxt-rel]; el 4.2.1 no los tiene.
- Cambios de datos (`useAsyncData`, `useFetch`): `rg` no encuentra ninguna llamada.
- **Unhead 3** elimina `useServerHead`, `useServerSeoMeta`, `createHeadCore`, `children`/`hid`/`vmid` y exige `TemplateParamsPlugin` para `%siteName`; `link`/`script` pasan a uniones discriminadas y `meta.content` es obligatorio[^unhead3]. Uso hoy: `app.vue` y las páginas solo llaman a `useHead` (`htmlAttrs`, `link`, `meta`), `useSeoMeta` y `useSchemaOrg`; `rg` no encuentra `useServerHead`, `useServerSeoMeta` ni `createHead`. El tipado estricto puede quejarse del `link: [...i18nHead.value.link]` de `app.vue` (solo en comprobación de tipos; no hay script de tipos): **sin verificar**.

# Hallazgos: @nuxtjs/i18n 10.2.1 → 10.8.0

- Sin cambios incompatibles dentro del mayor 10. 10.7.0: si el proyecto instala `vue-i18n`, se compila con esa copia[^i18n-rel]: no declararlo. 10.8.0 avisa de deprecaciones de v11: `defineI18nRoute()`, `$localeHead()`, `$getRouteBaseName()`, `baseUrl` como función, `types: 'legacy'`[^i18n-mig]. El repo usa `useLocaleHead()`, `useSwitchLocalePath()` y `baseUrl` como cadena; `rg` no encuentra las deprecadas.
- `vueI18n: './nuxt-i18n.ts'` apunta a un fichero **que no existe**; la opción se resuelve desde `i18n/` y una ruta sin resolver registra un aviso y se omite[^i18n-opt]. `langDir: 'locales/'` sí resuelve a `i18n/locales/`. Propuesta: borrar la opción o crear `i18n/i18n.config.ts`.
- La documentación no define `iso` en los locales y exige `language` para las funciones SEO[^i18n-opt]; el repo declara ambos (inofensivo). Con `defaultLocale: 'es-ES'` y `strategy: 'prefix_and_default'` cómo quedan las URL: idioma bajo path con español en `/` e inglés en `/en/` (decidido); no se supone.

# Hallazgos: módulos SEO (robots 5→7, sitemap 7→9, schema-org 5→7)

- Mapa: robots 5→6→7, sitemap 7→8→9, schema-org 5→6→7, site-config 3→4→5; v6 pide Nuxt `^4.6.1 || ^5`, Node `^22.22.3 || ^24.15 || >=26` e i18n ≥10[^seo6]. Pasar por dos mayores de cada uno: leer las dos guías[^seo5].
- Site Config 4: `site.name` explícito, y `siteUrl`/`siteName` fuera de `runtimeConfig`[^seo5]. El repo declara `site.name` y `site.url`; que `site.baseURL` y `site.autoI18n` sigan siendo claves válidas: **sin verificar**.
- Robots 7: los `robots.txt` de `assets/` y `pages/` se leen de `srcDir` (en Nuxt 4, `app/`); «`public/` no cambia»[^robots7]. El repo usa `public/_robots.txt` (`User-Agent: *`, `Disallow:` vacío): sin impacto documentado; que `_robots.txt` siga reconocido: **sin verificar**. Las reglas de ruta mandan sobre `definePageMeta({ robots })`; el repo usa `useSeoMeta({ robots })` en `app.vue`.
- Sitemap 9: los hooks reciben `RequestEvent`[^seo6]; el repo no tiene hooks ni clave `sitemap`.
- Schema.org 7: los imports `#schema-org` pasan a `#schema-org/app` o `/server`[^seo6]; el repo usa solo autoimports (`useSchemaOrg`, `definePerson`, `defineWebPage`, `defineWebSite`) y `rg` no encuentra `#schema-org`.

# Hallazgos: @nuxt/image, @nuxt/hints y Pinia

- `@nuxt/image` 2.0.0 (ya instalada) **quitó las pantallas `xs` (320 px) y `xxl`**[^image-rel]. `LayoutWork.vue:84` usa `sizes="100vw xs:25vw sm:50vw md:400px"` con `provider="cloudflare"`: ese `xs:` ya no existe hoy (propuesta: quitarlo o definir `image.screens`). 2.1.0 pasa a IPX 4 (ESM, SVG siempre saneado) y 2.2.1 añade soporte de Nuxt 5; sin cambios incompatibles anunciados para el proveedor `cloudflare`.
- `@nuxt/hints` 1.0.0 (2026-03-12) sale de alfa con integración de `html-validate` y opciones de funcionalidad[^hints-rel]; qué opciones cambiaron entre alpha.3 y 1.1.7: **sin verificar**. Solo se usa en desarrollo.
- Pinia 4: solo cambios «técnicamente incompatibles» (solo ESM y `@vue/devtools-api` aparte); sin guía oficial de migración[^pinia4]. `@pinia/nuxt` 1.0.3 exige `pinia ^4.1.0`[^npm]. El repo usa `defineStore` en dos tiendas con sintaxis `setup`. [ADR 0004](/decisions/0004-structure-and-content-model.md) (borrador) propone retirarla en el paso 4: propuesta, no migrarla antes.

# Sin resolver

- Compilar con 4.7.1 muestra si hay avisos de Unhead 3 con `useHead` y `link`/`meta` de i18n.
- Claves `site.*`, `_robots.txt` y opciones de `@nuxt/hints`: sin documentación leída.
- Si robots 5.6.1 y sitemap 7.4.8 funcionan con Nuxt 4.7 (no declaran pares).
- URL y estrategia de i18n: idioma bajo path con español en `/` e inglés en `/en/` (decidido). Hosting: Cloudflare Pages v3 (decidido; ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md)).

[^npm]: Registro npm, 2026-12-08.
[^nuxt-rel]: Nuxt, notas de versión.
[^unhead3]: Unhead, migración a v3.
[^i18n-mig]: @nuxtjs/i18n, migración.
[^i18n-opt]: @nuxtjs/i18n, opciones.
[^i18n-rel]: @nuxtjs/i18n, versiones.
[^seo5]: Nuxt SEO, v4 a v5.
[^seo6]: Nuxt SEO, v5 a v6.
[^robots7]: Nuxt Robots v7.
[^image-rel]: @nuxt/image, versiones.
[^hints-rel]: @nuxt/hints, versiones.
[^pinia4]: Pinia 4.0.0.
[^vr5]: Vue Router, migración a v5.
[^pnpm-rel]: pnpm, notas de versión.
