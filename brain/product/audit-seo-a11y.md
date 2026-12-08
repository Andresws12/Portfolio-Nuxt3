---
type: Audit
title: Auditoría — SEO, accesibilidad y rendimiento
description: Hallazgos del código a 2026-12-08 que afectan a rastreo, datos estructurados, i18n, WCAG 2.2 AA y Core Web Vitals, con severidad y paso del plan que los corrige.
tags: [seo, a11y, rendimiento, i18n]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
---

# Alcance

Lectura estática del código del árbol de trabajo (con los cambios sin commitear de marzo de 2025). **No se ejecutó** la app, ni Lighthouse, ni axe, ni un lector de pantalla: todo lo de abajo sale de leer el código. Las mediciones son el paso 1 del [plan](/product/roadmap.md). Severidad: **A** bloquea el objetivo, **M** lo degrada, **B** limpieza.

# SEO

| # | Sev. | Hallazgo | Dónde | Paso |
|---|---|---|---|---|
| S1 | A | Las tarjetas de experiencia navegan con `<button @click="$router.push">`: no hay `<a href>`, así que un rastreador no descubre las páginas de trabajo desde la home (solo por sitemap) y no se puede abrir en pestaña nueva | `HomeExperience.vue`, `CommonCardExperience.vue` | 4 **Cerrado el 2026-12-08** (paso 4) |
| S2 | A | i18n a medias: `nuxt.config` no declara `locales` ni estrategia, así que `locales/en.json` es inalcanzable y `useLocaleHead()` no puede emitir `hreflang`. El sitio es monolingüe de hecho | `nuxt.config.ts`, `nuxt-i18n.ts` | 5 **Cerrado el 2026-12-08** (paso 5) |
| S3 | M | `locale: 'es'` frente a `fallbackLocale: 'es-ES'` (código que no existe en `messages`); `vue-i18n.config.ts` no está referenciado | `nuxt-i18n.ts`, `vue-i18n.config.ts` | 5 **Cerrado el 2026-12-08** (paso 5) |
| S4 | M | Sin `og:image`, `og:type`, `og:url` ni tarjeta de Twitter/X. Canonical: no se ve en el código; depende de lo que emita el módulo (comprobar en el HTML generado) | `app.vue`, páginas | 6 **Cerrado el 2026-12-08** (paso 6) |
| S5 | M | Datos estructurados: `defineWebSite({ name: <título de la página> })` se repite en cada página con un nombre distinto; `definePerson` sin `name`, `url` ni `sameAs` de LinkedIn; `worksFor` como texto; sin `ProfilePage` ni `BreadcrumbList` | `app.vue`, `pages/**` | 6 **Cerrado el 2026-12-08** (paso 6) |
| S6 | M | `createHead()` de `unhead` invocado a mano en `app.vue`: Nuxt ya crea su instancia; esta llamada es, como mínimo, código muerto | `app.vue` | 3 **Cerrado el 2026-12-08** (paso 3) |
| S7 | M | `useServerHead` / `useServerSeoMeta`: el head no se actualiza en navegación cliente ni al cambiar de idioma | `app.vue` | 6 **Cerrado el 2026-12-08** (paso 6) |
| S8 | B | `meta keywords` (los buscadores principales la ignoran: comprobar fuente en el paso 6) y `rel="nofollow"` en los enlaces a los perfiles propios de GitHub y LinkedIn, que son justo los que conviene asociar a la persona (`sameAs`, `rel="me"`) | locales, `ButtonContact.vue` | 6 **Cerrado el 2026-12-08** (paso 6) |
| S9 | B | URLs `/works/cloudappi-view`: el sufijo `-view` no aporta. Cambiarlas exige redirecciones 301 (idioma bajo path con español en `/` e inglés en `/en/`, decidido) | `pages/works/` | 5 **Cerrado el 2026-12-08** (paso 5) |
| S10 | B | `site.name` sin tilde y con «- Website»; `baseURL` y `url` duplicados; título de home de 72 caracteres (se trunca en resultados) | `nuxt.config.ts`, locales | 6 **Cerrado el 2026-12-08** (paso 6) |
| S11 | B | `en.json` tiene una clave que `es.json` no (`common.works.star.period`); no hay comprobación de claves en CI | `locales/` | 5 **Cerrado el 2026-12-08** (paso 5) |

# Accesibilidad (objetivo WCAG 2.2 AA)

| # | Sev. | Hallazgo | Criterio | Paso |
|---|---|---|---|---|
| A1 | A | Skip links al final de `<main>` (deben ser lo primero enfocable), ocultos con `left: -9999px` **sin estilo de foco**: un usuario de teclado vidente nunca los ve. Uno apunta a `#main-content`, que es su propio contenedor | 2.4.1, 2.4.7 | 4 **Cerrado el 2026-12-08** (paso 4) |
| A2 | A | Las páginas de trabajo no tienen `<main>` ni skip link; el layout es un `<section>` con dos `<article>` | 1.3.1, 2.4.1 | 4 **Cerrado el 2026-12-08** (paso 4) |
| A3 | A | Ningún estilo `:focus-visible` en todo el proyecto; `.button` quita el borde. Se depende del anillo por defecto del navegador sobre fondos de color | 2.4.7, 2.4.11 | 7 **Cerrado el 2026-12-08** (paso 7) |
| A4 | M | Navegación con botón (S1): rol incorrecto para un destino | 4.1.2 | 4 **Cerrado el 2026-12-08** (paso 4) |
| A5 | M | Enlaces de contacto de 25×25 px con 10 px de margen: en el límite de 24×24; el recomendable es 44 px | 2.5.8 | 7 **Cerrado el 2026-12-08** (paso 7) |
| A6 | M | `aria-label` + `title` + `alt` con el mismo texto en cada icono: triple anuncio en algunos lectores. `aria-label` en un `<div>` sin rol (no se anuncia de forma fiable) | 4.1.2 | 4 **Parcial** (paso 4): tarjetas, tecnologías, selector de tema y proyectos sin triple texto; quedan `ContactLinks` y los `alt` fijos del personaje |
| A7 | M | Jerarquía de encabezados: en la home, `h1` → `h2` (subtítulo, que no es un encabezado) → `h2` → `h3`/`h4` por tarjeta (el `h4` es un subtítulo). En las páginas de trabajo, `h1` y `h2` en la columna lateral y el contenido empieza en `h3` | 1.3.1, 2.4.6 | 4 **Cerrado el 2026-12-08** (paso 4) |
| A8 | M | Textos fijos fuera de i18n: `'Technologies '`, `alt="vue"`, `title="vue logo"`, «meses», «años» | 3.1.1, 3.1.2 | 5 **Cerrado el 2026-12-08** (paso 5) |
| A9 | M | Contraste sin medir: `.is-light` (peso 300), `.is-extra` (0,85rem), etiquetas sobre fondos de color y `backdrop-filter: blur` detrás de texto | 1.4.3 | 7 **Cerrado el 2026-12-08** (paso 7: axe 0 en los tres temas; multicolor corregido de 2,8:1 a 4,67:1) |
| A10 | M | `transition: all 0.3s` sin `prefers-reduced-motion`; no hay ninguna media query de preferencias del usuario | 2.3.3 | 7 **Cerrado el 2026-12-08** (paso 7) |
| A11 | M | Sin anuncio de cambio de ruta ni gestión de foco en navegación cliente | 2.4.3, 4.1.3 | 4 **Parcial** (paso 4): `<NuxtRouteAnnouncer>` añadido; sin gestión de foco tras navegar (a decidir con lector de pantalla) |
| A12 | B | Paddings fijos (`55px 200px`, `100px 150px`), tarjeta de 300 px y botón en posición absoluta: comprobar reflujo a 320 px y texto al 200 % | 1.4.10, 1.4.4 | 7 **Cerrado el 2026-12-08** (paso 7: sin desborde a 320 px ni al 200 %) |
| A13 | B | `target="_blank"` sin aviso de «se abre en pestaña nueva»; también en el `mailto:` | 3.2.5 (AAA) | 4 **Abierto** tras el paso 4: los enlaces con `target="_blank"` siguen sin aviso |

# Rendimiento

| # | Sev. | Hallazgo | Paso |
|---|---|---|---|
| R1 | M | La imagen principal de cada página de trabajo (candidata a LCP) lleva `loading="lazy"`; la foto de la home no declara `fetchpriority` ni `preload` | 8 **Cerrado el 2026-12-08** (paso 8) |
| R2 | M | `server/middleware/cache-control.ts` emite `max-age=N s-maxage=N` **sin coma**: cabecera inválida. Además la regex cachea un año cualquier URL que contenga `.js` o `.css`, tenga o no hash, y el HTML una hora | 8 **Cerrado el 2026-12-08** (paso 8) |
| R3 | M | `nuxt-delay-hydration` y `nuxt-purgecss`: parches de 2023; comprobar si siguen mantenidos y si hacen falta (ver [stack](/research/nuxt-ecosystem-2026-12.md)): el primero está archivado y el segundo sin versión desde 2022 | 2 |
| R4 | M | `new Date()` y `toLocaleDateString(undefined)` dentro de un `computed` renderizado en servidor: el texto depende del reloj y del idioma del servidor, distinto del cliente → desajuste de hidratación y contenido prerenderizado que caduca | 4 **Cerrado el 2026-12-08** (paso 4) |
| R5 | B | `@font-face` sin `unicode-range`, sin `size-adjust` en la alternativa y sin `preload`; peso único declarado pero se usan 300, 400 y negrita | 7 |
| R6 | B | `densities: [0.5, 1]` en la config de imagen (media densidad en pantallas 2x) y `provider="cloudflare"` repetido en cada `<NuxtImg>`, también en SVG | 8 **Cerrado el 2026-12-08** (paso 8) |
| R7 | B | Pinia y una store entera para una lista estática de cuatro elementos | 4 **Cerrado el 2026-12-08** (paso 4) |

# Lo que ya está bien

- Renderizado en servidor con `@nuxt/image`, robots, sitemap y schema.org instalados.
- `width` y `height` en todas las imágenes (CLS).
- Fuente autoalojada en WOFF2 con `font-display: swap`.
- Atributo `lang` en `<html>`, landmarks con nombre en la home, `alt` en todas las imágenes.
- `rel="noopener noreferrer"` en enlaces externos.
