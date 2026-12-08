---
type: Journal
title: Rediseño: fase C (componentes y páginas)
description: Tema inicial por preferencia del sistema, cabecera, pie, hero con escenario, tiles de experiencia y proyectos, detalle y movimiento; verificación completa en verde.
tags: [diseno, frontend, a11y]
generated: { by: claude-code/fable-5.2, at: 2026-12-08T18:03:24Z }
---

# Hecho

- Tema inicial por preferencia del sistema sin JS: sin clase de tema decide `prefers-color-scheme`; `themes.scss` emite los valores oscuros dos veces desde un mixin (no pueden divergir).
- Lo que depende del tema sale de tokens (`--show-light|dark|multicolor`, `--logo-filter`): escena, gafas, casco y nombre del tema en el conmutador; el HTML estático es correcto antes de hidratar.
- Componentes nuevos según el [prototipo](/product/visual-direction.md): cabecera, pie con CV, hero (nombre, cifras y escenario SVG), tiles de experiencia con logos en silueta, proyectos en rejilla `auto-fill`, detalle de trabajo y página de error.
- Movimiento: entrada escalonada, aparición por scroll bajo `@supports`, foco de luz y parallax solo con ratón, cambio de tema circular acotado a `html.theme-switch`; nada en bucle y nada con `prefers-reduced-motion`.
- Corregido un fallo de la fase B: el `preload` de las fuentes se duplicaba al hidratar (URL absoluta) y cada fuente se descargaba dos veces.
- Verificado (2026-12-08, Chrome): `pnpm check` (81 unitarias), 73 del HTML, 65 e2e, `pnpm contrast` con 0 textos bajo el límite en 5 rutas × 3 temas, capturas a 320, 390, 768 y 1280 px.
- Lighthouse móvil, portada: rendimiento 0,97; LCP 2,55 s (línea base 1,58 s); CLS 0; JS 347 KB; imágenes 241 KB. Detalle: LCP 0,78 s.

# Decisiones

- Los valores oscuros se comparten con un mixin SCSS en vez de duplicarlos a mano en `tokens.css` (que además pasaba de 150 líneas).
- Botón de tema con texto visible («Tema: Oscuro») como nombre accesible; pruebas y herramientas lo buscan por `/^(tema|theme)/i`.
- Titulares de sección con el texto del prototipo («Dónde he trabajado», «Proyectos personales y pruebas»); pendiente de confirmar por el usuario.
- La prueba «las animaciones decorativas corren» se sustituye por «el hero entra con movimiento y nada se repite»; nueva prueba del tema por sistema (tokens iguales a `.dark` y axe).
- El personaje entra sin fundido (solo desplazamiento y escala) por ser el LCP.

- A petición del usuario (misma sesión): logos sin filtro de silueta, iconos de contacto y de tecnologías sin placa blanca, y enlace «Volver» en las páginas de empresa. Revierte «logos en silueta» de la [dirección visual](/product/visual-direction.md).

# Siguiente

- Fase D ([plan](/product/redesign-plan.md)): ADR de cierre, `result-vs-baseline`, capturas de referencia nuevas y decidir el destino de `design/`.
- Revisión visual del usuario del detalle de trabajo y de la página de error (no tenían prototipo).

# Bloqueos y preguntas

- Sin filtro ni placa, las partes oscuras de los logos (IskayPet, CloudAPPI, Pantallazo) y el icono de GitHub casi no se ven en oscuro y multicolor; pendiente de que el usuario decida.
- El LCP de la portada sube a 2,55 s porque ahora es la imagen del personaje; bajar su calidad a 60 no lo cambia (medido). Dentro del presupuesto (3,5 s), fuera del objetivo de 2,5 s.
- Sin medir: lector de pantalla, Firefox y Safari. Sin commit (el usuario no lo ha pedido).
- Huérfanos anteriores a esta sesión: `public/img/planet.svg`; la descripción SEO de la portada dice «más de 6 años».
