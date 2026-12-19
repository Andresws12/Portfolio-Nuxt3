---
type: Question
title: Preguntas abiertas
description: Decisiones que solo puede tomar el usuario o que necesitan una prueba antes de fijarse, con la recomendación del agente y el paso del plan que bloquean.
tags: [preguntas]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
---

Formato fijo (`- Q<n>. texto`): lo leen el validador y `brain-status`. Al resolver una, su línea pasa a empezar por `Resuelta (fecha): …` tras el número.

# Bloquean el arranque

- Q1. Resuelta (2026-12-08: commit 3a21479 y rama `modernize`). ¿Qué se hace con los 35 ficheros modificados sin commitear desde marzo de 2025 (formato Prettier, ESLint, `package.json`, lockfile) y en qué rama se trabaja (`main`, `develop`)? Recomendación: revisarlos, commitearlos como «chore: format and tooling (2025-03)» si compilan, y abrir una rama `modernize` desde ahí. Bloquea el paso 1.
- Q2. Resuelta (2026-12-08: el usuario confirma que solo contienen valores públicos; sin verificar por el agente, el sandbox oculta los ficheros). `.env.local` y `.env.production` están versionados y el agente no los ha leído. ¿Contienen o contuvieron algún secreto? Recomendación: sacarlos del índice, añadir `.env*` a `.gitignore` con un `.env.example`, y rotar cualquier clave que haya estado en el historial. Bloquea el paso 1.

# Bloquean pasos concretos

- Q3. Resuelta. Respuesta del usuario (2026-12-08): idioma bajo path; español principal por el SEO en España. Se aplica la recomendación: español solo en `/`, inglés en `/en/`, 301 desde `/es-ES` y desde las URL antiguas. Nombre de las URL de trabajo decidido en el paso 5: `/works/<id>/` (sin `-view`), con 301 desde las antiguas.
- Q8. Resuelta. Respuesta del usuario (2026-12-08): Cloudflare Pages, build system v3, Node por defecto del proyecto (22.23.4) y `PNPM_VERSION` en el panel. Ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md). Falta confirmar el preset de Nitro en Pages.
- Q7. Resuelta (2026-12-08: el usuario pide un rediseño completo conservando la idea: tres temas, bilingüe, mostrar su trabajo y su personaje dibujado; fuente, conmutador y tema inicial se deciden en el rediseño). Alcance visual: ¿se mantiene el diseño actual pasándolo a tokens (recomendado para este plan) o se rediseña? ¿Se mantiene la fuente Yantramanav? ¿Hace falta un conmutador manual de tema o basta la preferencia del sistema (recomendado)? Bloquea el paso 7.

# Se resuelven con una prueba o al llegar al paso

- Q4. ¿Cómo se comprueban en CI las fronteras entre funcionalidades si los autoimports de Nuxt no son sentencias `import` y no consta soporte de `.vue` en `dependency-cruiser`? Opciones: imports explícitos dentro de `features/` con `eslint-plugin-boundaries`, *layers* de Nuxt, o solo convención. Prueba en el paso 4.
- Q5. ¿Contenido de los trabajos como datos TypeScript más locales (recomendado: cuatro trabajos) o como Markdown con Nuxt Content (mejor si habrá casos de estudio largos o blog)? Paso 4.
- Q9. Resuelta (2026-12-08: el usuario acepta Playwright). ¿e2e con Playwright (recomendado: un solo ejecutor para e2e, axe, tema y reduced-motion) o se mantiene Cypress 16? Paso 9.
- Q10. ¿Funciona TypeScript 7 con `vue-tsc`, `nuxt typecheck` y el lint con tipos? Solo hay indicios. Prueba de humo en el paso 2; si falla algo, se queda la última versión que soporte `typescript-eslint`. **Respuesta del usuario (2026-12-08):** el usuario quiere usar TypeScript 7. Sigue abierta la prueba de humo: la investigación indica que Volar y `vue-tsc` piden TS 6.0 y que `typescript-eslint` declara `typescript <6.1.0`. **Prueba de humo (2026-12-19, TypeScript 7.1.2):** falla. `vue-tsc` 3.4.3 no arranca (`typescript/lib/tsc` ya no se exporta), `@volar/typescript` 2.4.34 pide `<7` y `@typescript-eslint/parser` 8.76.0 pide `<6.1.0`. Se queda TypeScript 6.0.3 hasta que esas tres lo admitan.

# Preferencias

- Q6. ¿Se permite a los bots de IA rastrear el sitio (recomendado para un portfolio: sí) y se publica `llms.txt` (opcional; Google lo ignora)? Paso 6.
- Q12. Resuelta (2026-12-08: el usuario decide que el tema inicial siga la preferencia del sistema; el conmutador la sobrescribe durante la visita). ¿El tema inicial sigue `prefers-color-scheme` o sigue siempre oscuro? Se implementa en la fase C del rediseño.
- Q11. ¿Se fija `sonnet` como modelo por defecto de este proyecto en `.claude/settings.json`, con advisor para las decisiones (recomendación de la ADR 0002), o se mantiene el predeterminado global del usuario? No bloquea nada.
- Q13. Blog: ¿se admiten imágenes dentro de los posts (hoy el build las rechaza porque necesitan dimensiones), imagen Open Graph propia por post, resaltado de código y páginas por etiqueta? Recomendación: imagen Open Graph por post primero, que es lo que más se ve al compartir. No bloquea publicar. Ver [ADR 0009](/decisions/0009-blog.md).
