---
type: Journal
title: Paso 8: rendimiento, caché y cabeceras de seguridad
description: CSP por hash generada en el build, cabeceras de seguridad, LCP con prioridad, hidratación diferida y validación en producción
tags: [frontend, seo]
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T14:53:44Z }
---

# Hecho

- Cabeceras de seguridad por `routeRules` (`/**`): HSTS (1 año, sin `includeSubDomains`), `X-Frame-Options: DENY`, `Permissions-Policy` restrictiva y `Cross-Origin-Opener-Policy: same-origin`.
- `tools/write-csp.mjs` (lo ejecuta `pnpm generate`, que es el comando de build de Pages) añade a `dist/_headers` una CSP con los hashes `sha256` de los scripts en línea del HTML generado, más `script-src-attr` por hash para el `onerror` que `@nuxt/image` emite en servidor. `style-src` conserva `'unsafe-inline'` (CSS en línea de Nuxt y atributos `style`). Permite el beacon de Cloudflare. Prueba en `tests/html` que todo script en línea está cubierto.
- Descubierto en producción: Pages ignora un segundo bloque `/*` idéntico; la CSP debe ir dentro del único bloque (corregido en `0c0924f`).
- R1: el logotipo de la página de trabajo (candidato a LCP) ya no es `lazy` y lleva `fetchpriority="high"`; la foto de la home ya la tenía.
- R2: ya estaba cerrado con la retirada del middleware (hashes `immutable` por defecto de Pages; `/img/**` 30 días). R6: sin proveedor repetido y `densities: [1, 2]`.
- Hidratación diferida (`hydrate-on-idle`) para los iconos flotantes y el personaje; `experimental.viewTransition: true`.
- Producción: Lighthouse móvil 100/100/100/100 en 8 páginas (LCP 0,8–1,8 s, CLS 0, TBT ≤60 ms), auditoría de CSP de Lighthouse superada, axe 0 en los tres temas, sin errores de consola, 10 iconos animados tras la hidratación diferida.

# Decisiones

- CSP generada en el build porque los scripts en línea de Nuxt varían con cada despliegue; no se usa `unsafe-inline` en `script-src`.
- Sin `Cross-Origin-Resource-Policy` ni `includeSubDomains`/`preload` en HSTS: riesgo mayor que el beneficio para un sitio estático.

# Siguiente

- Paso 9: pruebas y CI (Playwright e2e, ADR 0008/Q9).
- Revisar si `/_nuxt/builds/*` recibe dos `Cache-Control` (el de Nitro `max-age=1, immutable` y el `max-age=31536000, immutable` por defecto de Pages): se sirven concatenados; afecta solo a la detección de nuevas versiones.

# Bloqueos y preguntas

- Sin verificar: el efecto de las View Transitions con lector de pantalla y con foco tras navegar; compresión Brotli real servida; la CSP en navegadores distintos de Chrome.
