---
type: Audit
title: Rendimiento en producción (HAR y Lighthouse, 2026-12-08)
description: Análisis del HAR de andres-hernandez.com y de Lighthouse móvil sobre producción: CLS por los iconos animados, imágenes sobredimensionadas, caché, bundle y contraste, con arreglos y paso del plan.
tags: [rendimiento, cwv, imagenes, cache, a11y]
status: draft
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T13:30:00Z }
---

# Fuentes y límites

- HAR del usuario (50 peticiones, 2026-12-08 12:12Z, build `13829d4d`): **visita con caché caliente**, solo 9 KB transferidos; sirve para el orden de carga y los tamaños decodificados, no para el peso en frío. Repetir con «Disable cache».
- El JSON de Lighthouse adjunto **no es del sitio**: es del visor `googlechrome.github.io/lighthouse/viewer` (falló la petición a PageSpeed). Descartado.
- Lighthouse 13.7.0, móvil simulado, ejecutado contra producción por el agente (`/`, `/en-US/`, `/works/iskaypet-view/`). Un solo run por página: ruido esperable en LCP.

# Resultado

| Ruta | Rend. | Acc. | LCP | CLS | TBT |
|---|---|---|---|---|---|
| `/` | 91 | 95 | 1,8 s | **0,183** | 40 ms |
| `/en-US/` | 94 | 95 | 1,9 s | **0,142** | 50 ms |
| `/works/iskaypet-view/` | 100 | 97 | 1,0 s | 0,017 | 10 ms |

Mejor que la base local (home 90, CLS 0,15), pero el CLS pasa de «mejorable» (>0,1). TTFB 109 ms, HTTP/3 en todo, HTML 55 KB (8 KB brotli).

# Hallazgos priorizados

| # | Sev. | Hallazgo | Arreglo | Paso |
|---|---|---|---|---|
| P1 | A | **CLS**: 0,17 de 0,18 viene de `.technology-icon` (`TechnologiesIcons.vue`). En `onMounted` se **reasignan `xPos`/`yPos` al azar**, y las posiciones son `top`/`left`: los iconos saltan tras la hidratación | Posiciones deterministas (o aleatorias con semilla en SSR) y mover con `transform`; quitar `isClient` sin uso | 8 |
| P2 | A | **Imágenes sobredimensionadas, 205 KiB** según Lighthouse: `andres-personaje.webp` 74 KB para 175×263 CSS; `dragonball.webp` 61 KB (origen 1520×842 para 438×242); `asafe` 33 KB; `pokemon` 23 KB. Los `/_ipx/q_80/img/projects/*` no llevan `width` ni `sizes` | `width`/`sizes` y `densities` en `LayoutTestProjects`; regenerar los originales a ≤880 px | 8 |
| P3 | M | **Hero con `loading="lazy"`**: `andres-personaje.webp` (367×550) | `loading="eager"` y `fetchpriority="high"` si es LCP (comprobar el elemento LCP, que Lighthouse no desglosó) | 8 |
| P4 | M | **Dos proveedores de imagen**: `provider="cloudflare"` (`/cdn-cgi/image/…`, `HomeDescription`, `LayoutWork`) y IPX prerrenderizado. `/cdn-cgi/image` depende del plan y de cuota de transformaciones. La foto de 440 px se pide a 700 px (2×) | Un solo proveedor (IPX en build) | 8 |
| P5 | M | **SVG por el pipeline de imágenes**: 22 SVG (54 KB) por `_ipx` y `cdn-cgi`; cada icono de tecnología se pide **dos veces** (75×75 de fondo y 20×20 en tarjetas) | `<img src="/img/tech/x.svg">` directo (sin transformar), o sprite | 8 |
| P6 | M | **CSS bloqueante**: `entry.CM7m5jMI.css` (7 KB) retrasa 169 ms el FCP | Inlinar el CSS de entrada (`features.inlineStyles`), sin verificar en Nuxt 4.7 | 8 |
| P7 | M | **JS**: 3 chunks, 350 KB (≈116 KB brotli); `BSuji5k3.js` con 39 KB sin usar. Pesos en el bundle: Nuxt ≈18 %, Vue ≈20 %, vue-router 7 %, @nuxtjs/i18n 7 %, unhead 5 %, intlify (core, compilador, vue-i18n) ≈15 % | Probar `i18n.bundle.dropMessageCompiler` y `runtimeOnly` (sin verificar); retirar Pinia si la ADR 0004 se acepta | 8 |
| P8 | M | **Caché de imágenes**: `max-age=86400, must-revalidate` en `/img/*` y `/_ipx/*` | `routeRules` con `cache-control: public, max-age=2592000` (nombres sin hash: 30 días, no 1 año) | 8 |
| P9 | B | `_payload.json` (120 B) se pide como `preload` en la ruta crítica; `messages.json` (10,7 KB) se pide **tras** ejecutar el JS (a 318 ms) | `experimental.payloadExtraction: false`; mensajes del idioma por defecto dentro del bundle (sin verificar) | 8 |
| P10 | B | Fuente `Yantramanav.woff2` 54 KB, sin `preload` (se descubre a 178 ms, tras el CSS) | `preload` de la fuente; subconjunto latino | 7 |
| P11 | B | `favicon.ico` 15 KB, pedido a 385 ms | Favicon SVG o ICO ≤5 KB | 8 |
| P12 | B | Beacon de Cloudflare Web Analytics (10 KB, caché 1 día, JS antiguo), bloqueado por el navegador del usuario (estado 0) | Decidir si se mantiene; sin cookies, no exige banner (sin verificar con la AEPD) | 8 |
| A1 | M | **Contraste 3,65:1** en `.button.is-secondary` de `LayoutTestProjects` (texto `#313131` sobre `#a366ff`; mínimo 4,5:1). Única violación de axe y de Lighthouse en la home | Texto más oscuro o fondo `#884dff` con texto blanco; en tokens | 7 |
| A2 | M | `/works/*`: falta `<main>` (`landmark-one-main`) | `<main>` en el layout | 4 |
| A3 | M | Iconos de fondo con `alt` ("Vue", "Angular"…) pero decorativos y a opacidad 0,2: un lector los lee dos veces | `alt=""` y `aria-hidden` | 4 |
| S1 | M | `canonical`, `hreflang` y sitemap sin barra final, pero Pages redirige a `/ruta/` (308) | Política de barra final | 5 y 6 |

# Cabeceras de seguridad (producción)

Solo `x-content-type-options` y `referrer-policy`. Sin CSP, HSTS ni `permissions-policy` (HSTS puede ponerlo Cloudflare). Paso 8.

# Orden sugerido

1. P1 (CLS) y A1 (contraste): mayor efecto y cambio mínimo.
2. P2, P3, P4, P5 en una sola pasada sobre imágenes.
3. P8, P9, P6 (configuración) y medir de nuevo con `tools/baseline-measure.mjs`.
4. P7 solo si tras lo anterior el JS sigue siendo el cuello.

# Aplicado (2026-12-08, medido en local con `dist` estático)

| Hallazgo | Cambio | Resultado local |
|---|---|---|
| P1 CLS | `TechnologiesIcons.vue`: posiciones deterministas, sin reasignar tras montar | CLS 0,183 → 0,012 (home), 0,142 → 0,015 (`/en-US/`) |
| A1 contraste | Tokens `on-secondary-color` y `on-secondary-hover-color` por tema (claro 4,61:1, oscuro 4,89:1, hover 6,76:1) | Accesibilidad 95 → 100; axe 0 violaciones |
| A3 y P5 (parcial) | Iconos decorativos de fondo como `<img alt="" aria-hidden>` sin transformar; `CommonTechStack` sin `role="img"` y sin `cdn-cgi` | Menos peticiones; `role-img-alt` resuelto |
| P2 (parcial) | `sizes` reales en `CharacterMe` y `width="250"` en `LayoutTestProjects` | Sin medir el peso en red |

| Regresión de producción | Iconos del selector de tema (sol, multicolor) y accesorios del personaje (gafas, casco): `<img>` directo en vez de `NuxtImg`. En hosting estático no existe `/_ipx` en ejecución y solo se prerrenderizan las imágenes presentes en el HTML inicial; al cambiar de tema daban 404 | 0 respuestas ≥400 y 0 imágenes rotas en 11 rutas, 3 cambios de tema cada una (Chrome headless) |

| A2 `<main>` | `LayoutWork.vue`: `<section>` → `<main id="main-content">` con la etiqueta traducida de la home | Páginas de trabajo: accesibilidad 97 → 100 |
| P8 caché | `routeRules` en `nuxt.config.ts`: `cache-control: public, max-age=2592000` para `/img/**` y `/_ipx/**` (Nitro lo emite en `_headers`) | Pendiente de medir en producción |

| P3/P4 imágenes | Se quita `provider="cloudflare"` de las 3 `NuxtImg` que lo usaban (IPX en build, un solo proveedor); sin `sizes` ya que no aporta con `width` fijo | Imágenes prerrenderizadas, 0 rotas |
| P6/P9 CSS y payload | `features.inlineStyles: true` y `experimental.payloadExtraction: false` | Lighthouse local 100/100/100/100, FCP 0,9 s, CLS 0 |
| P10/P11 fuente y favicon | Precarga de `Yantramanav.woff2`; `favicon.ico` de 15,4 KB a 5,4 KB (16 y 32 px) | Verificado en HTML generado |
| S1 barra final | `site.trailingSlash` y canonical, `og:url` y `hreflang` con barra, como sirve Pages | Verificado en 4 rutas |
| Descartado | `i18n.bundle.dropMessageCompiler`: provoca «Hydration completed but contains mismatches» en todas las rutas | Aislado compilando variantes |

Regla derivada: toda imagen que aparezca solo tras una interacción (tema, idioma, menús) debe ser `<img>` con ruta de `public/` o tener su URL de `_ipx` prerrenderizada.

Sin verificar: el LCP local (3,1 a 3,5 s) usa un servidor sin compresión y no es comparable con producción; hay que medirlo tras desplegar. Siguen abiertos P3, P4, P6, P7, P9 a P12 y S1. Las rutas prerrenderizadas bajan de 86 a 75 porque ya no se generan los SVG transformados.

# Estado final en producción (2026-12-08, tras los pasos 4 y 5)

Lighthouse móvil sobre las 10 páginas (commit `70ebfef`): rendimiento 100 en 9 y 99 en `/works/iskaypet/` (documento raíz de 1,6 s en esa pasada), accesibilidad 100, buenas prácticas 100 y SEO 100 en todas. LCP 0,8–1,9 s, CLS 0–0,011, TBT ≤ 20 ms.

Lo que queda por debajo de 1 son avisos de insight, sin efecto en la nota:

| Aviso | Causa | Acción |
|---|---|---|
| Caché y JS heredado | Solo el script de analítica de Cloudflare (`beacon.min.js`), que inyecta Pages | Desactivar Web Analytics en el panel si no se usa (decisión del usuario) |
| JS sin usar | Chunk de entrada de Nuxt: 39 KB de 114 KB sin ejecutar al inicio | Revisar en el paso 8 |
| Entrega de imágenes | Foto de la home (18 KB de ahorro) y logo de Pantallazo (4,8 KB) por tamaños de `_ipx` mayores que el mostrado | Paso 8 |

