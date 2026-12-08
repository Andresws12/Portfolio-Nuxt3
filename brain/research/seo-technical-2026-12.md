---
type: Research
title: SEO técnico para un portfolio bilingüe — qué dicen las fuentes oficiales a 2026-12
description: hreflang, canonical, datos estructurados (Person, ProfilePage, WebSite, BreadcrumbList), Core Web Vitals, bots de IA, llms.txt, prerender en Nuxt y Speculation Rules, con fuente oficial.
tags: [seo, i18n, datos-estructurados, rendimiento]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
stale_after: 2027-06-08
sources:
  - { id: hreflang, resource: "https://developers.google.com/search/docs/specialty/international/localized-versions", title: "Google Search Central: versiones localizadas (hreflang)" }
  - { id: canonical, resource: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls", title: "Google Search Central: consolidar URL duplicadas (canonical)" }
  - { id: profile, resource: "https://developers.google.com/search/docs/appearance/structured-data/profile-page", title: "Google Search Central: datos estructurados ProfilePage" }
  - { id: sitename, resource: "https://developers.google.com/search/docs/appearance/site-names", title: "Google Search Central: nombres de sitio (WebSite)" }
  - { id: gallery, resource: "https://developers.google.com/search/docs/appearance/structured-data/search-gallery", title: "Google Search Central: galería de datos estructurados" }
  - { id: cwv, resource: "https://web.dev/articles/vitals", title: "web.dev: Web Vitals" }
  - { id: ai, resource: "https://developers.google.com/search/docs/appearance/ai-features", title: "Google Search Central: funciones de IA y tu sitio" }
  - { id: crawlers, resource: "https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers", title: "Google Search Central: rastreadores comunes" }
  - { id: llms, resource: "https://llmstxt.org/", title: "llms.txt: propuesta" }
  - { id: prerender, resource: "https://nuxt.com/docs/4.x/getting-started/prerendering", title: "Nuxt: prerenderizado" }
  - { id: spec, resource: "https://developer.chrome.com/docs/web-platform/implementing-speculation-rules", title: "Chrome: implementar Speculation Rules" }
  - { id: vt, resource: "https://nuxt.com/docs/4.x/getting-started/transitions", title: "Nuxt: transiciones y View Transitions" }
  - { id: announcer, resource: "https://nuxt.com/docs/4.x/api/components/nuxt-route-announcer", title: "Nuxt: NuxtRouteAnnouncer" }
---

# Pregunta

Qué exige hoy el SEO técnico de un sitio personal en es/en y qué es ruido. Todo **verificado** en la fuente citada el 2026-12-08 salvo lo marcado. La investigación previa (hecha para una app privada tras login) no cubría SEO: esto es nuevo.

# Hallazgos

## Idiomas

- `hreflang` puede ir en HTML, en cabecera HTTP o en el sitemap: son equivalentes y usar los tres no aporta[^hreflang]. **Un solo método.**
- Cada versión enlaza a todas las demás **y a sí misma**; los enlaces son bidireccionales. `x-default` sirve para la página de selección de idioma o la redirección automática[^hreflang].
- El canonical de cada página apunta a una URL **de su mismo idioma**, nunca a la otra versión[^canonical].
- Redirección y `rel=canonical` son señales fuertes; el sitemap, débil[^canonical].

## Datos estructurados

| Tipo | Dónde | Qué pide Google |
|---|---|---|
| `WebSite` | **Solo en la raíz del dominio**; no cuenta en subdirectorios como `/en/`[^sitename] | `name` y `url`; define el nombre del sitio en resultados |
| `ProfilePage` + `Person` | Página cuyo foco es la persona | `mainEntity` de tipo `Person` con `name`; recomendados `sameAs`, `image`, `description`, `dateCreated`, `dateModified`[^profile] |
| `BreadcrumbList` | Páginas interiores | Sigue en la galería de resultados enriquecidos[^gallery] |

- `ProfilePage` está pensado para páginas «sobre mí»; Google dice que no encaja en una portada con mucho contenido ajeno al perfil[^profile]. Que la home de un portfolio encaje es **propuesta**, no afirmación de la fuente: validar con la herramienta de resultados enriquecidos.
- El cuadro de búsqueda de enlaces de sitio ya no aparece en la galería[^gallery]: no añadir `SearchAction`.

## Core Web Vitals

Umbral «bueno» en el percentil 75, medido por separado en móvil y escritorio: **LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1**[^cwv]. No hay métrica nueva anunciada.

## IA y bots

- Para aparecer en las funciones de IA de Google no hacen falta ficheros ni marcado especiales; **Google Search ignora `llms.txt`**[^ai].
- `llms.txt` es una propuesta, no un estándar; su propia web no afirma que ningún proveedor lo consuma[^llms]. Opcional, coste casi nulo, beneficio sin demostrar.
- `Google-Extended` es un token de control en `robots.txt`, sin agente propio[^crawlers]. Qué bots de IA permitir es decisión del usuario (Q6).

## Nuxt

- `nuxt generate` equivale a `nuxt build --prerender`; el rastreador **sigue los `<a>` desde `/`**. Lo que no esté enlazado hay que declararlo en `nitro.prerender.routes` o `routeRules`[^prerender]. Consecuencia directa: las tarjetas con `<button>` (hallazgo S1 de la [auditoría](/product/audit-seo-a11y.md)) tampoco las descubre el prerender.
- La clave `generate` de nivel superior desapareció en Nuxt 4; la salida está en `.output/public`[^prerender].
- View Transitions sigue siendo `experimental.viewTransition`; con `true` respeta `prefers-reduced-motion`, con `'always'` no[^vt].
- `<NuxtRouteAnnouncer>` anuncia el cambio de página a lectores de pantalla (desde Nuxt 3.12); va en `app.vue` o en los layouts[^announcer]. La documentación no cubre la gestión de foco tras navegar.
- Speculation Rules: empezar por `prefetch`; `prerender` solo para una o dos páginas[^spec].

# Implicaciones para el portfolio

- Decisiones concretas en [ADR 0005](/decisions/0005-seo.md).
- Enlaces reales en toda navegación: lo exigen el rastreo, el prerender y la accesibilidad a la vez.
- Cada regla de arriba se convierte en una comprobación automática del HTML generado ([ADR 0008](/decisions/0008-testing-and-ci.md)).

# Sin resolver

- Tamaño recomendado de la imagen Open Graph y soporte de `alternates` en `@nuxtjs/sitemap` 9: no leídos.
- Umbrales «deficiente» de Core Web Vitals; soporte de Speculation Rules en Safari y Firefox.
- Si los buscadores siguen ignorando `meta keywords`: no se abrió fuente; se retira por no aportar, no por estar verificado.
- Tokens de `robots.txt` de bots de IA de otros proveedores.
- Las páginas de Google Search Central no muestran fecha de actualización.

[^hreflang]: Google, versiones localizadas.
[^canonical]: Google, URL duplicadas.
[^profile]: Google, ProfilePage.
[^sitename]: Google, nombres de sitio.
[^gallery]: Google, galería.
[^cwv]: web.dev, Web Vitals.
[^ai]: Google, funciones de IA.
[^crawlers]: Google, rastreadores.
[^llms]: llms.txt.
[^prerender]: Nuxt, prerenderizado.
[^spec]: Chrome, Speculation Rules.
[^vt]: Nuxt, transiciones.
[^announcer]: Nuxt, NuxtRouteAnnouncer.
