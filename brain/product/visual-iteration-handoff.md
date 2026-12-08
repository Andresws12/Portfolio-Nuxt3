---
type: Plan
title: Traspaso a la iteración visual
description: Estado al cierre (Lighthouse 100), inventario de la interfaz, qué conservar, qué se puede cambiar y cómo medir la siguiente iteración visual.
tags: [diseno, frontend, rendimiento, a11y]
status: draft
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T17:00:00Z }
---

Punto de partida de la iteración de interfaz (estado al cierre de la modernización). **Para retomar el rediseño empieza por el [plan de implementación](/product/redesign-plan.md); este concepto conserva los límites y la medición de partida.** El porqué de cada regla está en las ADR; aquí solo el estado, el inventario y los límites. Medidas: [resultado frente a la línea base](/product/result-vs-baseline.md) (producción, 2026-12-08).

# Estado al cierre

| Área | Estado |
|---|---|
| Rendimiento | Lighthouse móvil 100/100/100/100 en 10 páginas; LCP 0,8 a 1,7 s; CLS 0; TBT 0 a 60 ms |
| Accesibilidad | axe 0 violaciones (WCAG 2.0 a 2.2 AA) en claro, oscuro y multicolor; sin desborde a 320 px ni al 200 % |
| Salida | Sitio estático (Nitro `cloudflare-pages-static`), 10 páginas es/en, CSP por hash |
| Peso | JS 351 206 B (124 525 B gzip); CSS 6 099 B (1 695 B gzip); `public/img` 628 KB |
| Calidad | `pnpm check` + 81 pruebas unitarias/HTML + 64 e2e, CI verde |
| Sin verificar | Lector de pantalla, foco tras navegar, Search Console, navegadores distintos de Chrome |

# Inventario visual

| Pieza | Fichero | Notas |
|---|---|---|
| Tokens | `app/assets/styles/tokens.css` | Única fuente de colores, tamaños, radios, sombras y duraciones. Una capa semántica; temas `:root` (claro), `.dark`, `.multicolor` |
| Estilos globales | `app/assets/styles/{main,modules,modifiers,mixins,transitions}` | SCSS solo por el anidamiento BEM `&__`; mixin móvil primero `desktop` ≥769 px |
| Fuente | `assets/fonts/Yantramanav.woff2` | Un solo fichero, `preload` en `app.vue`, `font-display: swap` |
| Layout | `app/layouts/default.vue` | Cabecera (idioma + tema), `<main id="main">`, tech icons y personaje con `hydrate-on-idle` |
| Home | `pages/index.vue` → `ProfileIntro`, `ExperienceList`, `ProjectList` | Gutter de página 16 / 56 / 150 px (móvil, ≥769, ≥1046) |
| Trabajo | `pages/works/[slug].vue` → `WorkDetail`, `TechStack` | 4 trabajos en `app/data/works.ts` |
| UI | `ThemeToggle`, `LanguageSwitch`, `SkipLinks`, `FloatingTechIcons`, `CharacterMe` | Los dos últimos son decorativos y animados |
| Tarjetas / contacto | `ExperienceCard`, `ProjectCard`, `ContactLinks` | Ancho de tarjeta `--card-width: 332px` |
| Imágenes | `public/img` (webp, svg) servidas con `@nuxt/image` | Foto de la home a 175 px y 350 px (2×) |

Temas: claro, oscuro y multicolor, en ciclo con `ThemeToggle` (`useTheme`). El tema inicial es **oscuro** y no depende de `prefers-color-scheme`; el estado no se persiste. Con SSR/estático el servidor pinta `dark` y el cliente cambia tras `onMounted`.

# Qué hay que conservar (no negociable)

Lo vigilan las pruebas; romperlo rompe CI.

- **Tokens:** ningún color, tamaño, radio, sombra ni duración fuera de `tokens.css` (Stylelint estricto). Un tema nuevo o un cambio de marca se hace ahí.
- **Presupuesto** (`tools/perf-budget.mjs`): rendimiento ≥0,95; accesibilidad, buenas prácticas y SEO = 1; LCP ≤3,5 s en CI (meta 2,5 s); CLS ≤0,1; TBT ≤200 ms; scripts ≤400 KB; imágenes ≤600 KB.
- **Accesibilidad:** axe sin violaciones en cada ruta y cada tema; contraste 4,5:1 (texto) y 3:1 (no textual) en los tres temas; foco visible de 3 px; objetivos ≥44 px en acciones principales; sin desborde a 320 px; `prefers-reduced-motion` sin animaciones infinitas.
- **Textos:** nada visible fuera de `locales/` (es y en). Navegación con `<NuxtLink>`.
- **CSP:** `img-src 'self' data:`, `font-src 'self'`, `style-src 'self' 'unsafe-inline'`, scripts solo propios o con hash. Sin fuentes, imágenes ni scripts de terceros; sin `<script>` en línea nuevo sin pasar por `tools/write-csp.mjs`.
- **CLS 0:** imágenes con `width` y `height`; la candidata a LCP (foto de la home) sin `loading="lazy"` y con tamaño real de pantalla.
- **Ficheros ≤150 líneas**, sin código muerto.

# Qué se puede cambiar

- Paleta, tipografía, espaciado, formas y movimiento: tocando `tokens.css` y los componentes. Alcance visual resuelto (2026-12-08): el usuario quiere un **rediseño completo** que conserve la idea: tres temas, es/en, mostrar su trabajo y su personaje dibujado. Quedan por decidir fuente, tema inicial y conmutador.
- Fuente: sigue Yantramanav. Cambiarla exige otro WOFF2 autoalojado, `preload` y revisar `size-adjust` del respaldo.
- Desviaciones de la [ADR 0007](/decisions/0007-design-tokens-and-motion.md) aceptables de retomar si el rediseño las pide: capa `--ref-*` y `oklch()`, escala de movimiento 120/200/280 ms (hoy 0,3 s y 0,6 s), container queries, `forced-colors` y `prefers-contrast`.

# Dónde está el coste de rendimiento

Antes de añadir, mide; esto es lo que más pesa hoy.

| Riesgo | Por qué |
|---|---|
| JS del chunk de entrada | 38 KiB sin usar (Vue, router, i18n); no hay margen para una librería de animación (ADR 0007: sin ADR no entra) |
| `i18n.bundle` `runtimeOnly` | Probado y descartado (−16 KB pero desajustes de hidratación) |
| `FloatingTechIcons` y `CharacterMe` | Decorativos y animados; hidratan en reposo. Cualquier animación nueva: solo `transform` y `opacity` |
| Imágenes | Sin hash en el nombre: caché de 30 días. Una imagen nueva entra por `<NuxtImg>` con tamaños reales |
| `beacon.min.js` de Cloudflare | Aviso ajeno de PageSpeed; se quita desactivando Web Analytics en Cloudflare |

# Cómo trabajar la iteración

1. `node tools/brain-status.mjs`; leer solo la [ADR 0007](/decisions/0007-design-tokens-and-motion.md), la [definición de hecho](/process/definition-of-done.md) y este concepto.
2. Alcance decidido: rediseño completo con la misma idea. Falta fijar referencias, tema inicial, pie de página y movimiento sin fin.
3. Cambiar tokens primero, componentes después. `pnpm dev` para iterar; antes de cerrar, `pnpm generate`.
4. Ver, no suponer: `pnpm shots --widths 320,390,768,1280 --themes light,dark,multicolor` y comparar con la versión anterior (las animaciones salen congeladas, así que dos capturas del mismo build son idénticas). El navegador de Playwright MCP sirve `pnpm serve:dist`.
5. Verificar: `pnpm check`, `pnpm generate`, `pnpm test:html`, `pnpm test:e2e`, `pnpm perf:budget`.
6. Si cambia el aspecto a propósito, regenerar capturas y anotar en la bitácora qué cambia para el visitante.

# Pendientes que afectan a la interfaz

- Sin pie de página (paso 4, salvedad) ni foco tras navegar entre páginas.
- Animaciones sin fin solo se detienen con `prefers-reduced-motion`; se retiró el botón de pausa (ADR 0006, punto 9: desviación aceptada).
- Contraste de elementos con degradado o `backdrop-filter` en multicolor: axe los marca como incompletos.
- Lector de pantalla sin probar; solo se ha probado Chrome.
- Doble `Cache-Control` en `/_nuxt/builds/*`.
