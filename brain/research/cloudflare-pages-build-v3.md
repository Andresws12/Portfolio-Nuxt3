---
type: Research
title: Cloudflare Pages, imagen de build v3
description: Versiones por defecto, cómo fijar Node y pnpm, límites de v3, comando de build que funciona (pnpm generate) y el fallo 500 del SSR en Worker, a 2026-12-08.
tags: [cloudflare, despliegue, node, pnpm]
status: draft
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T13:00:00Z }
stale_after: 2027-02-23
sources:
  - { id: cf-build-image, resource: "https://developers.cloudflare.com/pages/configuration/build-image/", title: "Cloudflare Pages: build image (última actualización 2026-11-28; texto pegado por el usuario, página no leída por el agente)" }
---

# Proyecto actual (panel, dato del usuario)

Pages (no Workers), proyecto `andres-hernandez`, rama de producción `main`, comando `pnpm build`, salida `dist`, build system **v2**, sin variables definidas. v2 pasa a v3 solo el 2027-02-23; el usuario va a usar v3.

# Imagen v3[^cf-build-image]

| Herramienta | Por defecto | Se fija con |
|---|---|---|
| Node.js | 22.23.4 | `NODE_VERSION`, `.nvmrc` o `.node-version` |
| pnpm | 10.11.1 | `PNPM_VERSION` |
| npm | 10.9.9 | sigue a Node |

Cualquier versión posterior a la de defecto es válida. Ubuntu 22.04, x86_64, gVisor.

# Límites de v3 que afectan al repo

- No lee la versión de pnpm de `pnpm-lock.yaml` ni de `package.json` (`engines`): hay que definir `PNPM_VERSION` en el panel.
- No admite codenames de Node (`lts/jod`): usar el número exacto.
- Node por defecto 22.23.4 cumple `^22.22.3` (engines de Nuxt 4.7 y módulos SEO, ver [orden de subida](/research/upgrade-order-modernize-v2-2026-12.md)). Node 24 o 26 exigen fijar la versión.

# Configuración que funciona (probada en producción, 2026-12-08)

- Comando de compilación: **`pnpm generate`** (sin punto final: un `pnpm build.` falló), salida `dist`, build system v3, `PNPM_VERSION` = 12.26.0; Node sale de `.nvmrc`.
- Con `pnpm generate`, Nitro elige `cloudflare-pages-static`: 86 rutas prerrenderizadas, sin Worker. Con `pnpm build` elige `cloudflare-pages` (SSR en Worker, aviso «Node.js compatibility is not enabled») y **todas las páginas devolvían 500**; los estáticos respondían. Causa exacta sin verificar (probable: falta `nodejs_compat`).
- Pages sirve las páginas como `/ruta/` y responde 308 desde `/ruta`. La regla `/* /404.html 404` de `_redirects` la rechaza Pages (solo admite 200, 301, 302, 303, 307, 308); el 404 funciona igual.
- No hay `_redirects` ni `_headers` en `public/`: los genera Nitro en `dist`.

- Desde la rama `fix/pages-static-preset`, `nuxt.config.ts` fija `nitro.preset: 'cloudflare-pages-static'` y prerrenderiza `/`, `/en-US`, `/robots.txt` y `/sitemap_index.xml` con `crawlLinks`. `pnpm build` y `pnpm generate` dan los mismos 86 rutas y 295 ficheros (comprobado en local; diferencias solo de sello de tiempo y orden de `xhtml:link`). Sin desplegar aún.

# Hallazgo SEO abierto

`canonical`, `hreflang` y sitemap usan URL sin barra final (`/en-US`), que redirigen con 308 a `/en-US/`. Cada canonical apunta a una URL que redirige. Decidir la política de barra final en el paso 5 o 6. Además `/` y `/es-ES/` sirven lo mismo y el sitemap lista las dos (decisión de idioma y URL).
