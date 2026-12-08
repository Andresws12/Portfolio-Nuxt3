---
type: Process
title: Definición de hecho
description: Lista que cumple todo cambio antes de darse por terminado, por tipo de cambio (cualquiera, interfaz, página nueva, dependencia) con su comprobación.
tags: [calidad, seo, a11y, reglas]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
---

Resume lo exigible de las ADR; el porqué está en ellas. Los comandos `pnpm check` y `pnpm test` existen desde el paso 2 del [plan](/product/roadmap.md); antes de ese paso vale `pnpm check:all && pnpm build`.

# Cualquier cambio

- [ ] `pnpm check` sin errores (formato, ESLint, Stylelint, tipos, validador del cerebro).
- [ ] `pnpm test` y `pnpm generate` sin errores.
- [ ] Ningún fichero propio supera 150 líneas; sin código muerto, comentado ni `console.*`.
- [ ] Sin dependencia nueva, o justificada (ver abajo).
- [ ] El cambio se limita al paso del plan en curso.
- [ ] Si cambia un comando o una regla, `AGENTS.md` actualizado en el mismo cambio.

# Cambio de interfaz

Estructura y semántica ([ADR 0006](/decisions/0006-accessibility.md)):
- [ ] Elemento nativo correcto: enlace para navegar, botón para actuar; ARIA solo si no hay nativo.
- [ ] Un `<h1>`, encabezados sin saltos, contenido dentro de los landmarks del layout.
- [ ] Nombre accesible único en cada control e imagen (`alt` descriptivo, o `alt=""` si es decorativa).

Teclado y foco:
- [ ] Todo se alcanza y se activa con teclado, en el orden visual.
- [ ] Foco visible y no tapado.

Visual ([ADR 0007](/decisions/0007-design-tokens-and-motion.md)):
- [ ] Solo tokens semánticos: ningún color, tamaño, radio, sombra o duración literal.
- [ ] Contraste 4,5:1 en texto y 3:1 en lo no textual, en los tres temas; sobre vidrio o degradado, `pnpm contrast`.
- [ ] Objetivos de 24×24 px como mínimo; 44 px en acciones principales.
- [ ] Sin desplazamiento horizontal a 320 px ni con texto al 200 %.
- [ ] Animación solo con `transform` y `opacity`, con alternativa en `prefers-reduced-motion`.

Idioma:
- [ ] Ningún texto visible ni nombre accesible fuera de los locales; claves en `es` y `en`.
- [ ] Fechas, números y plurales con el idioma activo.

Rendimiento:
- [ ] Imágenes con `width` y `height`; la candidata a LCP sin `loading="lazy"`.
- [ ] Sin JS de cliente nuevo que el contenido estático no necesite.

Comprobación:
- [ ] axe en navegador sin violaciones en las páginas tocadas.
- [ ] Recorrido manual con teclado; con lector de pantalla si cambia estructura o navegación.

# Página o ruta nueva

[ADR 0005](/decisions/0005-seo.md):
- [ ] Llama una vez al composable de SEO: título único (≤60 caracteres), descripción única (≤155), imagen.
- [ ] Existe en los dos idiomas, con su pareja `hreflang` y su canonical propio.
- [ ] Enlazada con `<a>` desde otra página y presente en el sitemap.
- [ ] Datos estructurados que correspondan (migas en páginas interiores).
- [ ] La prueba del HTML generado la cubre.

# Dependencia nueva o subida mayor

[ADR 0008](/decisions/0008-testing-and-ci.md):
- [ ] No hay solución nativa (plataforma web, Nuxt, Vue) razonable.
- [ ] Mantenida (versión reciente), licencia compatible, soporta la versión de Node y de Nuxt del proyecto.
- [ ] Guía de migración leída (subagente `researcher`) si es subida mayor.
- [ ] Versión acotada; lockfile revisado; `pnpm audit --prod` limpio.
- [ ] Si cambia una pieza de la [ADR 0003](/decisions/0003-target-stack.md): ADR nueva o actualización aceptada por el usuario.

# Cambio en el cerebro

- [ ] `index.md` de la carpeta y `log.md` al día; `node tools/okf-lint.mjs` sin errores.
- [ ] Afirmaciones técnicas con fuente y fecha, o marcadas «sin verificar».
