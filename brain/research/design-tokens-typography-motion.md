---
type: Research
title: Sistema de diseño — tokens, color, tipografía, tema y movimiento
description: Capas de tokens en CSS, OKLCH y contraste, carga de fuentes, tema por preferencias del sistema, escala de movimiento y soporte de CSS moderno; trasladado de investigación previa.
tags: [diseno, tokens, tipografia, motion, css]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
stale_after: 2027-06-08
sources:
  - { id: dtcg, resource: "https://w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/", title: "W3C Design Tokens CG: primera versión estable (2025.10)" }
  - { id: oklch, resource: "https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch", title: "MDN: oklch()" }
  - { id: mix, resource: "https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix", title: "MDN: color-mix()" }
  - { id: wcag3, resource: "https://www.w3.org/WAI/WCAG3", title: "W3C: WCAG 3 (borrador)" }
  - { id: radix, resource: "https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale", title: "Radix Colors: la escala de 12 pasos" }
  - { id: fonts, resource: "https://web.dev/articles/font-best-practices", title: "web.dev: buenas prácticas de fuentes" }
  - { id: utopia, resource: "https://utopia.fyi/", title: "Utopia: escalas fluidas" }
  - { id: contrast, resource: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-contrast", title: "MDN: prefers-contrast" }
  - { id: nng, resource: "https://www.nngroup.com/articles/animation-duration/", title: "NN/g: duración de animaciones" }
  - { id: emil, resource: "https://emilkowal.ski/ui/great-animations", title: "Emil Kowalski: great animations (blog de practicante)" }
  - { id: webmotion, resource: "https://web.dev/learn/accessibility/motion", title: "web.dev: accesibilidad y movimiento" }
  - { id: vt, resource: "https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API", title: "MDN: View Transition API" }
  - { id: wf, resource: "https://web-platform-dx.github.io/web-features-explorer/", title: "web-features explorer: estado Baseline por característica" }
  - { id: perf, resource: "https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/CSS_JavaScript_animation_performance", title: "MDN: rendimiento de animaciones CSS y JS" }
  - { id: lcp, resource: "https://web.dev/articles/optimize-lcp", title: "web.dev: optimizar LCP" }
---

# Pregunta

Cómo sustituir las variables SCSS y los valores mágicos actuales por un sistema pequeño y mantenible. **Trasladado** de investigación del 2026-12-08 hecha para otro proyecto; los ejemplos de origen usaban Tailwind y React, aquí se conserva lo que es CSS puro. «Propuesta» = sin fuente que lo imponga.

# Hallazgos

## Tokens y color

- Capas (propuesta): **primitivos** (`--ref-blue-9`, nunca usados en componentes) → **semánticos** (`--color-text`, `--color-surface`, `--color-accent`: lo único que ve un componente). Capa de componente solo si hace falta.
- Temas sobrescribiendo los semánticos con `[data-theme="dark"]` o media queries; los componentes no cambian.
- El formato DTCG alcanzó versión estable 2025.10[^dtcg]. Con decenas de tokens, un `tokens.css` a mano basta; una herramienta de transformación solo cuando haya una segunda salida (propuesta).
- `oklch()` y `color-mix()` son Baseline amplia desde 2023[^oklch][^mix]. Escala de 12 pasos al estilo Radix: 1-2 fondos, 3-5 componentes, 6-8 bordes, 9-10 sólidos, 11-12 texto[^radix].
- WCAG 3 sigue en borrador; el W3C recomienda cumplir WCAG 2.2[^wcag3]. Puerta: 4,5:1 texto y 3:1 no textual; APCA solo como referencia informativa.
- Medir el color de marca **antes** de construir sobre él: el azul `#3655b3` y el morado `#884dff` actuales no se han medido contra sus fondos.

## Tipografía y espaciado

- Carga[^fonts]: WOFF2; subconjuntos con `unicode-range`; fuente variable solo si se usan varios pesos; `font-display: swap` u `optional`; `size-adjust` en la alternativa para evitar saltos; precargar solo las críticas; SVG para iconos, nunca fuentes de iconos.
- Autoalojar las fuentes (ya se hace) es coherente con una CSP `font-src 'self'`.
- Escala fluida: interpolar entre una escala móvil y otra de escritorio con `clamp()`[^utopia]. Combinar `clamp()` con `rem` para respetar el zoom al 200 % es propuesta: hay que probarlo.
- Sin fuente (práctica común): escala de espaciado de 4 px, tres radios, sombras mínimas, 45-75 caracteres por línea.
- Iconos con nombre accesible, y con texto al lado si significan algo.

## Tema y preferencias

- `prefers-color-scheme`, `prefers-contrast`[^contrast], `prefers-reduced-motion` y `forced-colors` permiten claro, oscuro, alto contraste y menos movimiento **sin almacenar nada ni ejecutar JS**.
- Un conmutador manual necesita `data-theme`, `localStorage` y un script en `<head>` contra el parpadeo; ese script en línea choca con una CSP `script-src 'self'` (propuesta sin probar: script externo síncrono o resolverlo solo con CSS).
- NN/g: el tema claro rinde mejor para leer; ofrecer el oscuro sin imponerlo. Fondo oscuro en gris, no negro puro.
- Sin texto sobre fondos translúcidos (hoy hay un `backdrop-filter: blur` detrás de texto).

## Movimiento

Rangos con fuente: 100-500 ms en general, ~100 ms un conmutador, 200-300 ms un modal; la entrada dura más que la salida; ease-out al entrar, ease-in al salir[^nng]. Menos de 300 ms y no animar acciones de teclado[^emil].

Escala propuesta (anclada en esos rangos; los valores son propuesta):

| Token | Duración | Curva |
|---|---|---|
| `--motion-fast` | 120 ms | `cubic-bezier(0.2, 0, 0, 1)` |
| `--motion-base` | 200 ms | `cubic-bezier(0.2, 0, 0, 1)` |
| `--motion-slow` | 280 ms | `cubic-bezier(0.05, 0.7, 0.1, 1)` |
| `--motion-exit` | 160 ms | `cubic-bezier(0.3, 0, 1, 1)` |

- Con `prefers-reduced-motion`: solo opacidad y color, ≤150 ms, sin desplazamiento ni escala. No hay consenso entre «menos» y «cero»[^webmotion].
- Solo `transform` y `opacity` se componen fuera del hilo principal; `box-shadow` y `color` repintan; `width`, `margin` y `top` recalculan el layout[^perf]. `transition: all` (hoy en `.button`) anima también lo caro.
- Orden de preferencia (propuesta): CSS → View Transitions → librería JS. Todo como mejora progresiva.

Soporte a 2026-12 (datos de web-features[^wf]; no se abrió caniuse):

| Característica | Chrome | Firefox | Safari | Baseline |
|---|---|---|---|---|
| View Transitions, mismo documento | 111 | 144 | 18 | nueva (2025-10-14) |
| View Transitions entre documentos | 126 | no | 18.2 | no |
| Animaciones dirigidas por scroll | 115 | 159 | 26 | nueva (2026-10-27) |
| `@starting-style`, `transition-behavior` | 117 | 129 | 17.5 | nueva (2024-08) |
| `popover` | 116 | 125 | 17 | nueva (2025-01) |
| `content-visibility` | — | — | — | 2024 |
| `interpolate-size`, anclas CSS | — | no | no | no |

- Las View Transitions hay que desactivarlas a mano con `animation: none` sobre `::view-transition-old/new` dentro de la media query; MDN avisa de pérdida de foco[^vt].
- Pruebas: Playwright permite emular `reducedMotion`.

## Rendimiento visual

- La imagen LCP nunca en carga diferida; `fetchpriority="high"` en una o dos como mucho; reservar siempre el tamaño de lo que carga después[^lcp].
- Indicadores de carga: ninguno por debajo de 1 s (aquí, con páginas prerenderizadas, ninguno).

## Componentes copiados de terceros

- El código copiado al repo no aparece en la auditoría de dependencias: se revisa como propio, con `git diff`, sin sobrescrituras automáticas.
- Las colecciones de componentes animados no suelen respetar `prefers-reduced-motion`: revisar uno a uno.

# Implicaciones para el portfolio

- Decisiones en [ADR 0007](/decisions/0007-design-tokens-and-motion.md).

# Sin resolver

- Patrones propios de un portfolio (hero, casos de estudio, animación de entrada al hacer scroll): la investigación de origen era sobre aplicaciones de trabajo. Falta una pasada de referencias (alcance visual: rediseño completo, decidido el 2026-12-08).
- Tamaño base, interlineado y medida: sin fuente leída.
- Si Yantramanav trae los pesos y cifras necesarios o conviene otra fuente (alcance visual: rediseño completo, decidido el 2026-12-08).
- Accesibilidad de View Transitions con lector de pantalla.

[^dtcg]: Design Tokens CG.
[^oklch]: MDN, oklch.
[^mix]: MDN, color-mix.
[^wcag3]: WCAG 3.
[^radix]: Radix Colors.
[^fonts]: web.dev, fuentes.
[^utopia]: Utopia.
[^contrast]: MDN, prefers-contrast.
[^nng]: NN/g.
[^emil]: Kowalski.
[^webmotion]: web.dev, movimiento.
[^vt]: MDN, View Transitions.
[^wf]: web-features.
[^perf]: MDN, rendimiento de animaciones.
[^lcp]: web.dev, LCP.
