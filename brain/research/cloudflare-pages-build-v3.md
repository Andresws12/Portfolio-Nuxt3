---
type: Research
title: Cloudflare Pages, imagen de build v3
description: Versiones por defecto, cómo fijar Node y pnpm, límites de v3 y fechas de migración, a partir de la documentación de Cloudflare pegada por el usuario el 2026-12-08.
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

# Efecto sobre el repo (comprobado en el código)

`nuxt.config.ts` no fija `nitro.preset`. En local sale un servidor Node (`.output/`); en Pages, Nitro autodetecta Cloudflare y publica en `dist` (sin verificar: la detección por `CF_PAGES` no se probó). Por tanto la [línea base](/product/baseline.md) se midió con otro preset que producción. `@nuxt/image` incluye `sharp` para Node, que no aplica a Workers.

[^cf-build-image]: Ver `sources`.
