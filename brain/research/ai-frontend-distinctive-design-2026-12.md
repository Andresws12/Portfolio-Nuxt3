---
type: Research
title: Frontend generado con IA sin "AI slop" — rasgos, proceso, CSS barato, fuentes y checklist
description: Rasgos de diseño de IA y cómo evitarlos (guía de Anthropic), CSS moderno con soporte, temas como ambientes, movimiento accesible, fuentes OFL y checklist por pantalla.
tags: [diseno, ia, css, tipografia, a11y, motion]
status: draft
generated: { by: claude-code/researcher, at: 2026-12-08T18:00:00Z }
stale_after: 2027-02-08
sources:
  - { id: cookbook, resource: "https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics", title: "Anthropic Cookbook: Prompting for frontend aesthetics (2025-10-21)" }
  - { id: skillblog, resource: "https://claude.com/blog/improving-frontend-design-through-skills", title: "Anthropic: Improving frontend design through Skills (2025-11-12)" }
  - { id: slop1, resource: "https://www.925studios.co/blog/ai-slop-design-tells", title: "925 Studios: AI slop fonts and gradients (blog de agencia, apoyo)" }
  - { id: slop2, resource: "https://capitalandcompute.net/blog/fix-ai-slop-design/", title: "Capital and Compute: fix AI slop tell by tell (blog, apoyo)" }
  - { id: trends1, resource: "https://www.creativebloq.com/design/graphic-design/texture-warmth-and-tactile-rebellion-the-big-graphic-design-trends-for-2026", title: "Creative Bloq: texture, warmth and tactile rebellion 2026 (prensa, apoyo)" }
  - { id: trends2, resource: "https://www.screamingfrog.co.uk/blog/design-trends-shaping-2026/", title: "Screaming Frog: design trends shaping 2026 (agencia, apoyo)" }
  - { id: webstatus, resource: "https://api.webstatus.dev/v1/features/view-transitions", title: "webstatus.dev API (web-features, Baseline): una consulta por feature_id, 2026-12-08" }
  - { id: mdnsda, resource: "https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/scroll", title: "MDN: animation-timeline scroll()" }
  - { id: mdnanchor, resource: "https://developer.mozilla.org/en-US/docs/Web/CSS/anchor-name", title: "MDN: anchor-name" }
  - { id: mdnld, resource: "https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark", title: "MDN: light-dark()" }
  - { id: mdncorner, resource: "https://developer.mozilla.org/en-US/docs/Web/CSS/corner-shape", title: "MDN: corner-shape" }
  - { id: mdnvt, resource: "https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API", title: "MDN: View Transition API" }
  - { id: chromesda, resource: "https://developer.chrome.com/docs/css-ui/scroll-driven-animations", title: "Chrome: scroll-driven animations" }
  - { id: chromexdoc, resource: "https://developer.chrome.com/docs/web-platform/view-transitions/cross-document", title: "Chrome: cross-document view transitions" }
  - { id: w222, resource: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html", title: "W3C: 2.2.2 Pause, Stop, Hide" }
  - { id: w233, resource: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html", title: "W3C: 2.3.3 Animation from Interactions" }
  - { id: w258, resource: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html", title: "W3C: 2.5.8 Target Size (Minimum)" }
  - { id: inp, resource: "https://web.dev/articles/inp", title: "web.dev: INP" }
  - { id: fontsource, resource: "https://api.fontsource.org/v1/fonts/fraunces", title: "Fontsource API: licencia, pesos y subsets (una consulta por familia)" }
  - { id: fsfiles, resource: "https://cdn.jsdelivr.net/fontsource/fonts/fraunces:vf@latest/latin-wght-normal.woff2", title: "Ficheros WOFF2 de Fontsource en jsDelivr (solo cabecera content-length)" }
---

# Pregunta

Cómo conseguir un rediseño moderno, dinámico y reconocible (ilustrado, juguetón, cálido; personaje del autor como protagonista) sin los rasgos genéricos de la IA, dentro de los límites de [traspaso visual](/product/visual-iteration-handoff.md) y la [ADR 0007](/decisions/0007-design-tokens-and-motion.md). Fecha de comprobación: 2026-12-08.

# Hallazgos

## 1. Qué delata a la IA y cómo se evita

- Causa (Anthropic): convergencia a la distribución, «las elecciones seguras dominan los datos de entrenamiento»; sin guía sale la página con Inter, degradado morado y poca animación. [^skillblog] Verificado.
- Lista oficial a evitar: Inter, Roboto, Arial, fuentes del sistema (el skill añade Open Sans y Lato), degradados morados sobre blanco, fondos planos, layouts y componentes previsibles. El propio modelo vuelve a Space Grotesk al prohibir lo anterior: hay que nombrarlo. [^cookbook][^skillblog] Verificado.
- Receta oficial: guiar cada dimensión (tipografía, color y tema, movimiento, fondos), citar inspiraciones sin ser prescriptivo y nombrar los defectos. Tipografía: pares de contraste alto, pesos extremos (100/200 frente a 800/900, no 400 frente a 600), saltos de tamaño ≥3×. Color: dominante con acentos nítidos. Movimiento: una carga bien orquestada con retardos escalonados vale más que microinteracciones sueltas. [^cookbook] Verificado.
- Límite de la guía: recomienda la librería Motion y «capas de degradados»; aquí rige ADR 0007 (sin librería sin ADR) y los degradados son un rasgo de slop. Se adopta el principio, no la técnica (propuesta).
- Rasgos citados por blogs (apoyo, no primaria): degradado `#667eea→#764ba2`, glassmorphism, tres tarjetas redondeadas con sombra uniforme y emoji como icono, hero centrado con píldora «New», ritmo y simetría monótonos. [^slop1][^slop2] Consenso entre blogs; sin verificar con medición.
- Proceso (propuesta, deducido de lo anterior): 1) brief con identidad (personaje, ambiente de cada tema) y lista de prohibiciones; 2) tokens antes que componentes (ya impuesto por Stylelint); 3) una pantalla por iteración con captura (`pnpm shots`) y revisión con el checklist del final; 4) fijar la fuente y la paleta por escrito antes de generar, para que el modelo no derive.

## 2. Tendencias 2025-2026 que encajan

- Hecho a mano y capas: collage, pegatinas, texturas, ilustración «imperfecta» como respuesta a la IA («pulir es fácil, la personalidad no»); tipografía enorme y expresiva; calidez y color más suave. [^trends1][^trends2] Prensa y agencias; verificado solo que lo afirman, no que sea medido.
- Neo-brutalismo suave, bento no genérico, cursor o personaje reactivo, scroll narrativo: sin fuente primaria hallada. Sin verificar; tratar como propuesta de diseño.
- Propuesta para el portfolio: composición asimétrica con el personaje grande y recortado (borde tipo pegatina), trabajos como «hojas» ligeramente rotadas y de tamaños distintos, texturas con SVG o ruido en `data:` (la CSP lo permite), un acento saturado dominante por tema, un solo momento orquestado al cargar.

## 3. CSS barato: soporte (webstatus.dev y MDN, 2026-12-08)

| Técnica | Soporte | Uso y riesgo |
|---|---|---|
| View Transitions (mismo documento) | Baseline nuevo desde 2025-10-14 (Chrome 111, Safari 18, Firefox 144) [^webstatus] | Ya activo en Nuxt. Con reduced-motion: `animation: none` en `::view-transition-*` [^mdnvt] |
| View Transitions entre documentos | Limitado: Chrome 126, Safari 18.2; webstatus sin Firefox, Chrome Docs rotula Firefox 162 (discrepancia) [^webstatus][^chromexdoc] | No aplica (Nuxt es SPA tras hidratar); `blocking=render` solo midiendo [^chromexdoc] |
| Scroll-driven (`animation-timeline`) | Baseline nuevo 2026-10-27 (Chrome 115, Safari 26, Firefox 159) [^webstatus][^mdnsda] | Fuera del hilo principal si se anima `transform` [^chromesda]; el artículo no trata reduced-motion: ponerlo a mano (propuesta) |
| `@starting-style` | Baseline nuevo 2024-08-06 [^webstatus] | Entradas sin JS; solo `opacity` y `transform` |
| Popover | Baseline nuevo 2025-01-27 [^webstatus] | Menús y paneles sin JS; foco lo gestiona el navegador |
| Anchor positioning | MDN: Baseline 2026 desde enero; webstatus: limitado (Chrome 157, Safari 27, sin Firefox) [^mdnanchor][^webstatus] | Discrepancia: tratar como mejora, con posición de respaldo |
| `light-dark()` | Muy extendido desde 2024-05 (colores) [^mdnld] | Solo dos esquemas: los tres temas siguen con clases |
| Container queries / subgrid | Muy extendido (2023-02-14 / 2023-09-15) [^webstatus] | Seguras |
| `text-wrap: balance` / `pretty` | balance muy extendido (2024-05-13); pretty limitado (Chrome 117, Safari 26, sin Firefox) [^webstatus] | `pretty` es solo estético |
| Relative color, `color-mix()` | Nuevo 2024-09-16 / muy extendido 2023-05-09 [^webstatus] | Derivar sombras y hover de un acento |
| `corner-shape` | Limitado, solo Chrome 139 [^webstatus] | Adorno opcional; sin él queda `border-radius` [^mdncorner] |
| `@property` | Sin verificar (consulta 404 en webstatus) | No depender de él |

- Impacto: cambiar `transform` y `opacity` no provoca CLS; animar `width`, `top` o `box-shadow` sí cuesta. Ninguna de estas técnicas añade JS. INP bueno ≤200 ms al percentil 75. [^inp][^chromesda] Verificado el umbral; el resto, propuesta.
- Patrón (propuesta): contenido visible por defecto y animación dentro de `@supports (animation-timeline: scroll())` y `@media (prefers-reduced-motion: no-preference)`.

## 4. Tres temas como ambientes

- `light-dark()` no basta para tres temas; se mantienen las clases `.dark` y `.multicolor` sobre los tokens semánticos (propuesta). Cada tema cambia además de la paleta: textura de fondo, forma del borde, acento y un detalle del personaje (propuesta).
- Ejemplo de ambientes: claro = papel y tinta de día; oscuro = noche con luz cálida de lámpara; multicolor = risografía con dos tintas planas. Contraste 4,5:1 se mide por par con axe, como hoy. Con `oklch()` y `color-mix()` se derivan los pasos de cada tema desde un matiz y un acento (ver [sistema de diseño](/research/design-tokens-typography-motion.md), trasladado).
- Personaje reactivo al tema: un SVG con `currentColor` y variables CSS pesa poco y cambia gratis, pero exige redibujar el dibujo en vectores. Con el webp actual solo se pueden cambiar el fondo, el borde y las sombras alrededor, o servir variantes por tema (coste: un webp más por tema, sin medir). `public/img` ya suma 628 KB frente a un tope de 600 KB de imágenes por página: medir qué carga cada ruta antes (sin verificar).

## 5. Movimiento juguetón y accesibilidad

- 2.2.2 (nivel A): lo que se mueve solo y dura más de 5 s necesita pausa, parada u ocultación. [^w222] Propuesta: bucles decorativos de ≤5 s en total (`animation-iteration-count`) o pausa visible; hoy `FloatingTechIcons` es infinito y se detiene solo con reduced-motion.
- 2.3.3 (AAA, objetivo del proyecto): el movimiento provocado por interacción debe poder desactivarse salvo esencial; técnica C39 con `prefers-reduced-motion`. [^w233] Con reduce: sin desplazamiento ni escala, solo fundidos.
- 2.5.8 (AA): objetivo ≥24×24 px o separación suficiente; el proyecto usa 44 px. [^w258] Un personaje que se mueve o sigue el cursor no debe mover objetivos pulsables ni tapar el foco.
- Seguimiento del cursor con JS: solo `transform`, un `pointermove` pasivo con `requestAnimationFrame`, y apagado en reduce; medir INP (propuesta, sin medir).

## 6. Fuentes OFL autoalojables (Fontsource, 2026-12-08)

Tamaños: WOFF2 subset `latin` (cubre á é í ó ú ü ñ ¿ ¡; renderizar la prueba «ÁÉÍÓÚÜÑ ñ ¿¡» antes de decidir: sin verificar). Hoy Yantramanav ocupa 16,7 KB. [^fontsource][^fsfiles]

| Fuente | Peso fichero | Personalidad | Encaja con |
|---|---|---|---|
| Fraunces (variable 100-900, cursiva aparte) | 36,6 KB solo `wght`; 121 KB con todos los ejes | Serif suave «con carácter», cálida, editorial | Titulares de un portfolio ilustrado y cálido |
| Bricolage Grotesque (200-800) | 41,3 KB | Grotesca rara, de tinta, expresiva | Titulares y cuerpo, tono juguetón |
| Young Serif (400) | 27,0 KB | Serif robusta de libro | Titulares gruesos, calidez retro |
| Instrument Serif (400, cursiva) | 21,0 KB | Serif condensada, elegante | Contraste con una grotesca gruesa; frases cortas |
| Gabarito (400-900) | 34,2 KB | Geométrica redondeada, amable | Etiquetas y botones, tono amable |
| Familjen Grotesk (400-700) | 18,9 KB | Grotesca compacta con rarezas | Cuerpo ligero y legible |
| Shantell Sans (300-800) | 79,3 KB | Rotulador informal, humano | Solo notas y rótulos cortos; pesada |
| Caveat (400-700) | 74,9 KB | Manuscrita | Bocadillos del personaje, nunca texto largo |
| Baloo 2 (400-800) | 33,2 KB | Redondeada y gorda, muy infantil | Riesgo de tono infantil |

Todas OFL-1.1 según Fontsource. Propuesta: titulares con Fraunces o Young Serif y cuerpo con Familjen Grotesk o Bricolage; 2 ficheros ≈ 55-80 KB, `preload` solo del titular visible en el LCP; evitar Inter, Roboto, Open Sans, Lato y Space Grotesk. [^cookbook]

## 7. Checklist anti-slop por pantalla (propuesta)

1. Sin degradado morado/azul ni glassmorphism; el fondo tiene textura o forma propia.
2. Fuente fuera de la lista prohibida; contraste de pesos extremo y salto de tamaño ≥3×.
3. Un acento dominante por tema; el resto neutro con matiz.
4. Sin emojis como iconos, sin píldora de novedad, sin tres tarjetas iguales en fila.
5. Composición asimétrica: al menos un elemento rompe la rejilla (personaje, pegatina, rotación).
6. Radios, sombras y bordes con intención (no 12 px y sombra suave por defecto).
7. Cada tema se distingue en blanco y negro (forma y textura), no solo por color.
8. Movimiento: un momento orquestado al cargar; solo `transform` y `opacity`; bucles ≤5 s o con pausa; reduce probado.
9. Foco visible de 3 px y objetivos ≥44 px; nada animado tapa el foco; 320 px y zoom 200 % sin desborde.
10. Presupuesto: `pnpm generate`, `pnpm test:e2e`, `pnpm perf:budget` en verde; captura comparada con la anterior.
11. Textos solo en `locales/`; es y en revisados con la misma composición (el inglés rara vez ocupa lo mismo).
12. Prueba del desenfoque: sin el logotipo, ¿se reconoce que es este portfolio? Si no, repetir.

# Implicaciones para el portfolio

- Escribir un brief de diseño (identidad, ambientes, prohibiciones y checklist) y pasarlo al agente en cada pantalla; fijar fuente y paleta antes de generar (propuesta).
- Retomar de la ADR 0007: capa `--ref-*`, `oklch()`, escala de movimiento, container queries y `forced-colors`; decisión de fuente pendiente (ver [traspaso](/product/visual-iteration-handoff.md)).
- Una ADR si se adopta cursor reactivo con JS o un SVG del personaje.

# Sin resolver

- Soporte real de `@property`, anchor positioning (discrepancia MDN/webstatus) y vista entre documentos en Firefox.
- Tendencias neo-brutalismo, bento y personaje reactivo sin fuente primaria.
- Glifos de ñ, ¿ y ¡ en cada candidata y peso de la cursiva y de los ejes de Fraunces; coste real del personaje en SVG o por tema.
- Qué imágenes carga cada ruta frente al tope de 600 KB.
