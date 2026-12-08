---
type: Plan
title: Dirección visual del rediseño
description: Dirección B aprobada: evolución de la identidad actual (marino, violeta y turquesa, bento, personaje libre con escenario por tema), decisiones, capturas de referencia y estado.
tags: [diseno, frontend]
status: draft
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T21:30:00Z }
---

Aprobada por el usuario el 2026-12-08 («me gusta mucho más»), tras descartar una primera propuesta. Rama `redesign`. Base: [investigación](/research/ai-frontend-distinctive-design-2026-12.md), [traspaso](/product/visual-iteration-handoff.md) y [plan de implementación](/product/redesign-plan.md). Prototipo estático en `design/prototype/`; capturas en `design/reference/`.

# Historial de decisiones

| Fecha | Decisión |
|---|---|
| 2026-12-08 | Rediseño completo conservando la idea: tres temas, es/en, mostrar trabajo y personaje; estilo entre ilustrado y juguetón, resto a criterio del agente |
| 2026-12-08 | Propuesta A (taller de papel: crema, terracota, Fraunces, pegatinas) descartada: se aleja de lo actual |
| 2026-12-08 | Propuesta B (evolución de la identidad actual) elegida |
| 2026-12-08 | El personaje no va en una tarjeta: vive libre sobre un escenario que cambia con el tema |
| 2026-12-08 | Logos sin placa blanca: siluetas del color del texto |
| 2026-12-08 | «2018» se sustituye por «8 años» y cifras (4 empresas, 7 tecnologías, 11 proyectos) |
| 2026-12-08 | Tema inicial: sigue la preferencia del sistema (hoy es siempre oscuro); el conmutador lo sobrescribe sin almacenamiento. Implementación en la fase C (ver [plan](/product/redesign-plan.md)) |
| 2026-12-08 | Multicolor: vidrio oscuro translúcido en vez de blanco al 12 % por contraste (cambio leve sobre lo aprobado) |
| 2026-12-08 | La tarjeta «Bienvenido a mi rincón digital» se elimina; la foto pasa a avatar junto al saludo |

# Referencia visual

Antes (sitio actual, escritorio 1280 px):

![Actual, oscuro](../../design/reference/actual-dark-1280.webp)
![Actual, claro](../../design/reference/actual-light-1280.webp)
![Actual, multicolor](../../design/reference/actual-multicolor-1280.webp)

Propuesta B (prototipo):

![Propuesta, oscuro](../../design/reference/propuesta-dark-1280.webp)
![Propuesta, claro](../../design/reference/propuesta-light-1280.webp)
![Propuesta, multicolor](../../design/reference/propuesta-multicolor-1280.webp)
![Propuesta, móvil oscuro](../../design/reference/propuesta-dark-390.webp)
![Propuesta, móvil multicolor](../../design/reference/propuesta-multicolor-390.webp)

# Qué se conserva de lo actual

Fondo marino en oscuro, claro frío con índigo y multicolor violeta; acentos violeta y turquesa; superficies suaves y redondeadas; personaje con gafas (claro) y casco (multicolor); iconos de tecnologías alrededor; logos y capturas de proyectos; idioma y tema arriba a la derecha.

# Qué cambia

| Aspecto | Propuesta B |
|---|---|
| Composición | Bento: tarjeta del nombre con avatar, saludo, rol y contactos; tarjeta de experiencia en cifras alineada con ella; el personaje queda fuera de las tarjetas; experiencia en tiles asimétricos; proyectos en rejilla `auto-fill` con captura arriba (hoy una columna estrecha) |
| Tipografía | Bricolage Grotesque variable (titulares, pesos 250 frente a 800) y Familjen Grotesk (cuerpo); ≈60 KB WOFF2 latino, sustituyen a Yantramanav |
| Superficies | Vidrio suave (`backdrop-filter`), borde fino y brillo superior; aurora de dos radiales fijos por tema |
| Personaje | Libre sobre un escenario SVG: sol con nubes (claro, con gafas), luna con estrellas (oscuro), planeta con anillo y estrellas amarillas (multicolor, con casco). Parallax leve del cursor; accesorios en % del personaje (`stage.css`) |
| Experiencia | «8 años construyendo interfaces web, desde agosto de 2018» más 4 empresas, 7 tecnologías y 11 proyectos, todo derivable de `works.ts`, `technologies.ts` y los locales; los años se calcularán en build con `buildDate` |
| Logos | Siluetas por `filter` (oscuras en claro, blancas en oscuro y multicolor). Star conserva su bloque negro y rojo (`data-keep`); CloudAPPI lleva margen transparente y se recorta (`data-pad`) |
| Iconos de tecnología | De flotar sin fin a «órbita» estática con parallax del cursor (cumple WCAG 2.2.2) |
| Interacción | Foco de luz que sigue al cursor; tile entero como enlace (un `<a>` estirado); aparición por scroll con `animation-timeline` bajo `@supports`; cambio de tema como círculo que crece desde el botón (View Transitions) |
| Nuevo | Pie de página con CV |

# Prototipo

`design/prototype/` (HTML y CSS estático, sin build, no se publica): `tokens.css`, `base.css`, `hero.css`, `stage.css`, `tiles.css`, `motion.css`, `app.js`, `fonts/`. Se abre con `index.html`; `?theme=light|dark|multicolor` fija el tema.

Medido (Chrome, 390 y 1280 px): axe WCAG 2.2 AA sin violaciones en los tres temas (34 a 37 comprobaciones de contraste quedan «incompletas» por las transparencias); sin desborde horizontal. **Contraste real sobre el vidrio:** se ocultó el texto, se muestreó el fondo bajo cada elemento y se calculó el peor caso; con el vidrio blanco al 12 % del multicolor el texto atenuado daba 3,8:1 (fallo), por eso el multicolor usa vidrio oscuro translúcido (`rgb(32 8 90 / 28%)`) y todo el texto real pasa en los tres temas (el único aviso es el enlace «Saltar al contenido», fuera de pantalla). Sin medir: Lighthouse, teclado, lector de pantalla, Firefox y Safari. `hero.css` y `tiles.css` pasan de 150 líneas (se dividen al migrar).

# Pendiente de decidir

- Enfoque alternativo de la tarjeta de experiencia (p. ej. años en la empresa actual).
- Colores del escenario SVG: pasarlos a tokens.
