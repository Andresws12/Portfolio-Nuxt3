---
type: Plan
title: Plan de modernización
description: Diez pasos ordenados, cada uno con qué hacer, hallazgos que cierra, criterio de aceptación y comando de verificación; el paso 0 son decisiones del usuario.
tags: [plan, frontend, seo, a11y]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
---

# Cómo se usa

- Un paso por sesión (`/step <n>`), en orden: cada uno deja el sitio compilando y desplegable. Un commit o PR por paso.
- Antes de empezar un paso: leer solo las ADR que cita. Al terminar: [definición de hecho](/process/definition-of-done.md), marcar el estado aquí y entrada de bitácora.
- Los códigos (S1, A3, C2…) son hallazgos de las auditorías de [SEO y accesibilidad](/product/audit-seo-a11y.md) y de [código](/product/audit-code.md).
- Los comandos de verificación con nombre nuevo (`pnpm check`, `pnpm test`) los crea el paso que los cita.

| Paso | Título | Estado |
|---|---|---|
| 0 | Decisiones previas del usuario | pendiente |
| 1 | Línea base medida | rehecha sobre origin/main (2026-12-08); plan por revisar |
| 2 | Plataforma y cadena de calidad | hecho con salvedades (2026-12-08, sin commit): faltan el hook de formato, Pinia y TS 7 |
| 3 | Limpieza | hecho (2026-12-08), sin commit |
| 4 | Estructura, contenido y semántica | hecho con salvedades (2026-12-08, sin push): sin pie de página, A13 y foco tras navegar |
| 5 | Internacionalización real | hecho y validado en producción (2026-12-08) |
| 6 | SEO | hecho y validado en producción (2026-12-08); falta la prueba de resultados enriquecidos de Google (manual) |
| 7 | Tokens, estilos y accesibilidad visual | hecho y validado en producción (2026-12-08); `sass` se mantiene (anidamiento BEM `&__`) |
| 8 | Rendimiento y caché | hecho y validado en producción (2026-12-08); revisar el doble `Cache-Control` de `/_nuxt/builds/*` |
| 9 | Pruebas y CI | hecho y validado: CI verde en GitHub Actions (2026-12-08); faltan Secret scanning y el secreto del hook de reconstrucción (ajustes del repositorio) |
| 10 | Documentación y cierre | hecho (2026-12-08); verificado desde un clon limpio |

# 0. Decisiones previas del usuario

Sin código. Responder en [preguntas abiertas](/product/open-questions.md): Las dos preguntas previas (ficheros sin commitear y `.env`) están resueltas desde el 2026-12-08; idioma bajo path con español en `/` e inglés en `/en/` (decidido) y hosting: Cloudflare Pages v3 (decidido; ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md)) ya no bloquean; **alcance visual (resuelto)**, el 7. Revisar las ADR y pasar a `stable` las aceptadas.
- Aceptación: árbol de trabajo limpio en una rama de trabajo; preguntas previas resueltas.
- Verificar: `git status --short` vacío (salvo lo nuevo de esta preparación, ya commiteado si el usuario lo decide).

# 1. Línea base medida

Comprobar que el punto de partida instala y compila tal cual, y guardar las medidas para comparar al final: Lighthouse (móvil) de la home y de una página de trabajo, axe, peso de JS/CSS/imágenes, y el HTML generado (¿hay canonical?, ¿qué JSON-LD sale?). Resultado en un concepto `Audit` nuevo (`/product/baseline.md`).
- Cierra: G4. Confirma o corrige los hallazgos marcados «comprobar».
- Aceptación: cifras guardadas con fecha, entorno y comando; lista de hallazgos de auditoría que la medición desmiente.
- Verificar: `pnpm install --frozen-lockfile && pnpm build` (si falla, ese es el primer hallazgo).

# 2. Plataforma y cadena de calidad

[ADR 0003](/decisions/0003-target-stack.md). Orden: Node 26 → pnpm 12 (`packageManager`, sin `shamefully-hoist`, ajustes de la [ADR 0008](/decisions/0008-testing-and-ci.md) punto 13) → Nuxt 4.7 (codemod, sin mover aún a `features/`) → módulos uno a uno, leyendo antes cada guía de migración con `/research` → ESLint 10 con lint de accesibilidad, Stylelint 18, Prettier, `nuxt typecheck`. Retirar `nuxt-delay-hydration` y `nuxt-purgecss`. Prueba de humo de TypeScript 7 (Q10): se adopta solo si tipos y lint pasan sin alias. Añadir el hook `PostToolUse` de formato y lint ([ADR 0002](/decisions/0002-model-routing-and-token-economy.md)).
- Cierra: H1, H2, H4, H5, H6, R3.
- Aceptación: mismo aspecto y mismas rutas que en el paso 1; sin avisos de pares en la instalación; script `pnpm check` = formato + ESLint + Stylelint + tipos + validador del cerebro.
- Verificar: `pnpm install --frozen-lockfile && pnpm check && pnpm generate`. Los errores de accesibilidad que saque el lint nuevo se anotan y se corrigen en el paso 4 (se permite dejarlos en aviso hasta entonces).

# 3. Limpieza

Borrar código muerto, dependencias sin uso, scripts duplicados, imports explícitos redundantes, bloques vacíos, utilidades de Cypress heredadas y el `createHead()` manual.
- Cierra: C8, C9, C10, H3, H7, P7, S6.
- Aceptación: ningún fichero sin referencias; cada dependencia de `package.json` se usa.
- Verificar: `pnpm check && pnpm generate`; `rg -l "FormRegEx|JokesData|ColorPalette|createHead"` sin resultados.

# 4. Estructura, contenido y semántica

[ADR 0004](/decisions/0004-structure-and-content-model.md) y [ADR 0006](/decisions/0006-accessibility.md) (puntos 2 a 5 y 11). Requiere la forma de las URL (idioma bajo path con español en `/` e inglés en `/en/`, decidido); el nombre de las URL de trabajo se fija en este paso, y la redirección 301 desde `/es-ES` y las URL antiguas, en el paso 5. Modelo de contenido tipado y catálogo de tecnologías; ruta dinámica; composable en lugar de store (retirar Pinia); módulo único de fechas con pruebas unitarias; props planas; layout con skip link, `<header>`, `<main>`, `<footer>`; enlaces reales en las tarjetas; encabezados; anunciador de ruta; `error.vue`.
- Cierra: S1, A1, A2, A4, A6, A7, A11, A13, C1 a C6, C11, R4, R7.
- Aceptación: añadir un trabajo de prueba toca un fichero de datos y los locales; ningún `.vue` supera 150 líneas; el HTML de la home contiene un `<a href>` a cada trabajo; recorrido con teclado completo.
- Verificar: `pnpm check && pnpm test && pnpm generate`; `rg -c "router.push" app/` sin resultados; `rg "<a [^>]*href=\"/" .output/public/index.html`.

# 5. Internacionalización real

[ADR 0005](/decisions/0005-seo.md) puntos 4 a 7 (requiere idioma bajo path con español en `/` e inglés en `/en/` (decidido) y, para las redirecciones, hosting: Cloudflare Pages v3 (decidido; ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md))). Configurar locales y estrategia de URL, selector de idioma como enlace, todos los textos y nombres accesibles a los locales, plurales para la duración, fechas con el idioma activo, prueba de claves, redirecciones si cambian las URL.
- Cierra: S2, S3, S9, S11, A8, C7.
- Aceptación: cada página existe en `es` y `en` con su URL; ningún texto visible fijo en plantillas; las claves coinciden entre idiomas.
- Verificar: `pnpm test` (prueba de locales); `ls .output/public/en/`; `rg "hreflang" .output/public/index.html`.

# 6. SEO

[ADR 0005](/decisions/0005-seo.md) puntos 8 a 18 (Q6 si se quiere decidir bots). Composable `usePageSeo`, Open Graph e imagen por página, grafo schema.org, limpieza de `keywords` y `nofollow`, `site` bien configurado, comprobador de enlaces, prueba del HTML generado.
- Cierra: S4, S5, S7, S8, S10.
- Aceptación: la prueba de HTML pasa en todas las rutas e idiomas; la prueba de resultados enriquecidos de Google valida el JSON-LD (manual, anotar el resultado).
- Verificar: `pnpm generate && pnpm test`.

# 7. Tokens, estilos y accesibilidad visual

[ADR 0007](/decisions/0007-design-tokens-and-motion.md) y [ADR 0006](/decisions/0006-accessibility.md) puntos 6 a 9 y 12 (requiere el alcance visual para el alcance visual). `tokens.css`, migración de todos los estilos, regla de Stylelint de valores estrictos, foco visible, objetivos táctiles, móvil primero, tema oscuro por preferencia, movimiento con reduced-motion, iconos SVG con `currentColor`, fuente.
- Cierra: A3, A5, A9, A10, A12, E1 a E5, R5.
- Aceptación: ningún color, tamaño, radio, sombra o duración literal fuera de `tokens.css`; contraste AA en los dos temas; sin desplazamiento horizontal a 320 px ni con texto al 200 %.
- Verificar: `pnpm check` (Stylelint estricto); axe en navegador en claro y oscuro; checklist manual de la [investigación de accesibilidad](/research/accessibility-wcag-22.md).

# 8. Rendimiento y caché

Imagen LCP sin `lazy` y con prioridad; configuración de `@nuxt/image` (densidades, proveedor una sola vez, SVG sin proveedor); `preload` de fuente; hidratación diferida donde aplique; View Transitions; cabeceras de caché y seguridad en el alojamiento (requiere hosting: Cloudflare Pages v3, decidido; ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md)) y retirada del middleware.
- Cierra: R1, R2, R6.
- Aceptación: LCP ≤ 2,5 s, CLS ≤ 0,1 en Lighthouse móvil y mejora frente a la línea base del paso 1; cabeceras válidas en producción.
- Verificar: Lighthouse sobre `pnpm preview`; `curl -sI <url>` tras desplegar.

# 9. Pruebas y CI

[ADR 0008](/decisions/0008-testing-and-ci.md) (herramienta de e2e: Playwright, decidido). e2e mínimos por rol, axe en CI, Lighthouse CI con presupuesto, flujo nuevo de Actions, Dependabot, auditoría de dependencias, secret scanning, reconstrucción programada, retirada de `data-cy`.
- Cierra: P1 a P6.
- Aceptación: el flujo pasa en un PR; una regresión provocada a propósito (quitar un `alt`, romper un `hreflang`) lo hace fallar.
- Verificar: ejecución verde en GitHub Actions; `pnpm check && pnpm test && pnpm test:e2e` en local.

# 10. Documentación y cierre

README real (qué es, cómo se ejecuta, decisiones con enlace al cerebro), `AGENTS.md` con los comandos finales, comparación con la línea base, ADR revisadas, investigación caducada marcada.
- Cierra: H8.
- Aceptación: alguien que clona el repo lo arranca siguiendo el README; el cerebro no tiene avisos.
- Verificar: `node tools/okf-lint.mjs`; `pnpm install --frozen-lockfile && pnpm check && pnpm test && pnpm generate` desde un clon limpio.

# Después (fuera de este plan)

Rediseño visual y contenido nuevo (proyectos, sobre mí, blog), pruebas de regresión visual, conmutador de tema, analítica sin cookies, PWA. Cada uno necesita su decisión.
