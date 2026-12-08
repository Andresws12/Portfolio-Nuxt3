---
type: Journal
title: Paso 4: contenido tipado, ruta dinámica y layout semántico
description: Datos de trabajos en un fichero, ruta única, fechas con pruebas, Pinia retirada, layout con skip link y enlaces reales
tags: [frontend, a11y, seo]
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T13:34:06Z }
---

# Hecho

- Contenido tipado: `app/data/works.ts` (4 trabajos) y `app/data/technologies.ts`; tipos en `shared/types/work.ts`; textos en `works.<id>` de los locales. Añadir un trabajo = 1 fichero de datos + 1 bloque por idioma.
- Una ruta `pages/works/[slug].vue` sustituye a las cuatro páginas; `useWorks()` (composable) sustituye a la store; Pinia retirada (`useTheme()` con `useState`).
- Fechas: `shared/utils/dates.ts` (meses de calendario, `Intl` en UTC) con 6 pruebas Vitest 5 (`pnpm test`, ya dentro de `pnpm check`); «hoy» = fecha del build (`runtimeConfig.public.buildDate`).
- Props planas; tarjetas con `<NuxtLink>` real (la home enlaza a cada trabajo, con barra final para evitar el 308); carpetas `app/features/{profile,experience,projects}` y `app/components/ui`.
- Layout `layouts/default.vue`: skip link primero y visible al foco, `<header>`, `<main id="main" tabindex="-1">`, `<NuxtRouteAnnouncer>`, `error.vue`, selector de tema como `<button>`.
- Verificado en local: `pnpm check`, 84 rutas (15 HTML, mismos ficheros y sitemap que antes), 15 rutas × 3 temas sin errores de consola ni imágenes rotas, un `h1` y un `main` por página, clic en tarjeta, idioma, Tab/Enter del skip link y tema por teclado, Lighthouse 100 y axe 0, capturas de 3 temas y 2 tamaños comparadas con la línea base (misma altura de página).
- Corregido de paso: `star` pintaba dos veces «smartSearch» y nunca «productListing».

# Decisiones

- Las URL de trabajo no cambian (`/works/<id>-view/`): renombrarlas exige el 301 del paso 5. Hasta entonces se siguen prerrenderizando `/es-ES/works/*` desde `nuxt.config.ts` (duplicados de `/works/*`).
- Las duraciones pasan de `ceil(días/30)` a meses de calendario exactos: p. ej. IskayPet 5 años 3 meses → 5 años 1 mes; CloudAPPI 9 → 8 meses.
- Carpetas: la ADR 0004 sigue en `draft`; se aplicó su estructura como propuesta.

# Siguiente

- Revisión del usuario de lo no verificado y push. Después, paso 5 (i18n real: 301 desde `/es-ES`, selector de idioma sin `reload`, eliminar los duplicados `/es-ES/works/*`).
- Pendientes de este paso: pie de página (cambia el aspecto, Q7), aviso de pestaña nueva (A13), gestión de foco tras navegar (A11), `ContactLinks` (A6), textos fijos del personaje.

# Bloqueos y preguntas

- Sin verificar: lector de pantalla, comportamiento del 404 real en Cloudflare Pages para un slug inexistente, y producción tras el push.
- Las ADR 0004 y 0006 siguen en `draft`; solo el usuario las pasa a `stable`.
