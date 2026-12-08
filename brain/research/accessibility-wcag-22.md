---
type: Research
title: Accesibilidad — WCAG 2.2 AA, carga cognitiva y cómo probarla
description: Criterios WCAG 2.2 que condicionan un sitio de contenido, pautas cognitivas y sensoriales, límites de las pruebas automáticas y checklist de revisión; trasladado de investigación previa.
tags: [a11y, wcag, pruebas]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
stale_after: 2027-12-08
sources:
  - { id: wcag22, resource: "https://www.w3.org/TR/WCAG22/", title: "W3C: WCAG 2.2" }
  - { id: target, resource: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html", title: "W3C Understanding 2.5.8: tamaño del objetivo (mínimo)" }
  - { id: help, resource: "https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html", title: "W3C Understanding 3.2.6: ayuda coherente" }
  - { id: pause, resource: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html", title: "W3C Understanding 2.2.2: pausar, detener, ocultar" }
  - { id: anim, resource: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html", title: "W3C Understanding 2.3.3: animación por interacción" }
  - { id: color, resource: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html", title: "W3C Understanding 1.4.1: uso del color" }
  - { id: coga, resource: "https://www.w3.org/TR/coga-usable/", title: "W3C: Making Content Usable for People with Cognitive and Learning Disabilities (Nota, 2021)" }
  - { id: motion, resource: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion", title: "MDN: prefers-reduced-motion" }
  - { id: rd193, resource: "https://www.boe.es/buscar/pdf/2023/BOE-A-2023-7417-consolidado.pdf", title: "Real Decreto 193/2023 (BOE, consolidado)" }
  - { id: npm, resource: "https://registry.npmjs.org/", title: "Registro npm: axe-core, @axe-core/playwright (consultas 2026-12-07 y 2026-12-08)" }
---

# Pregunta

Qué nivel de accesibilidad fijar y qué criterios pesan en un sitio de contenido con pocas páginas. **Trasladado** de una investigación hecha el 2026-12-07/08 para otro proyecto (una app con formularios y sesión): se conserva solo lo que aplica aquí. Las citas a criterios son de la norma[^wcag22]; lo marcado «propuesta» no tiene fuente que lo imponga.

# Hallazgos

## Nivel

- **Objetivo: WCAG 2.2 AA** (propuesta). WCAG 2.2 añade nueve criterios a la 2.1 y retira 4.1.1[^wcag22].
- El RD 193/2023 (art. 14.2) obliga a las webs privadas de bienes y servicios «a disposición del público» a cumplir A y AA desde 2029 (nuevas) y 2030 (existentes)[^rd193]. Si alcanza a un sitio personal no se ha analizado: aquí el nivel se fija por calidad, no por obligación.

## Criterios que más pesan aquí

| Criterio | Qué exige | Hallazgo de la auditoría |
|---|---|---|
| 1.3.1, 2.4.6 | Estructura y encabezados que describen el contenido | A7 |
| 1.4.1 (A) | El color no es el único medio; un enlace en línea distinguido solo por color necesita 3:1 frente al texto[^color] | — |
| 1.4.3 (AA) | Contraste 4,5:1 (3:1 en texto grande), en todos los estados y temas | A9 |
| 1.4.4, 1.4.10, 1.4.12 | Texto al 200 %, reflujo a 320 px sin desplazamiento en dos ejes, espaciado de texto modificable | A12 |
| 1.4.11 (AA) | Contraste 3:1 en componentes y foco | A3 |
| 2.2.2 (A) | Lo que se mueve solo más de 5 s se puede pausar[^pause] | — |
| 2.3.3 (AAA) | La animación por interacción se puede desactivar[^anim] | A10 |
| 2.4.1 (A) | Mecanismo para saltar bloques | A1, A2 |
| 2.4.7, 2.4.11 (AA) | Foco visible y no tapado por contenido fijo (usar `scroll-padding`) | A3 |
| 2.5.8 (AA) | Objetivos de 24×24 px CSS como mínimo, salvo separación suficiente o enlace en línea[^target]. 44×44 es AAA (2.5.5) y la recomendación práctica | A5 |
| 3.1.1, 3.1.2 | Idioma de la página y de las partes en otro idioma (`lang`) | A8 |
| 3.2.3, 3.2.4 | Navegación e identificación coherentes entre páginas | — |
| 3.2.6 (A) | Si hay contacto o ayuda, en el mismo orden relativo en todas las páginas[^help] | — |
| 4.1.2 | Nombre, rol y valor correctos | A4, A6 |
| 4.1.3 | Mensajes de estado con `role="status"`; `alert` solo para errores | A11 |

## Carga cognitiva y sensorial

- COGA es una Nota del W3C, no una norma[^coga]. Patrones útiles: como mucho cinco opciones principales por pantalla (4.6.3); controlar interrupciones y cambios de contenido (4.6.1).
- `prefers-reduced-motion: reduce`: escalados y desplazamientos amplios pueden causar malestar vestibular[^motion]. Propuesta: con la preferencia activa, solo fundidos y cambios de color.
- No suponer un tema; si se ofrece modo oscuro, su contraste se mide aparte (propuesta).
- Una acción principal por pantalla, siempre en el mismo sitio (propuesta).
- Microcopy (propuesta): enlaces y botones con verbo y objeto; un término por concepto; frases cortas sin jerga.

## Probar

- axe-core 4.14.1 cubre WCAG 2.0 a 2.2; su README dice que detecta **de media el 57 %** de los problemas; lo dudoso sale como `incomplete` y se revisa a mano[^npm].
- `color-contrast` **no funciona en JSDOM**: el contraste se mide en navegador real.
- Lo automático no basta: prueba manual con teclado y lector de pantalla en cada página. 2.5.8 y el reflujo se revisan a mano.
- Consultas de prueba por rol y nombre accesible, no por atributos de test.

# Checklist de revisión (por página)

1. Skip link: primer elemento enfocable, visible al recibir foco, lleva a `<main>`.
2. Un `<main>`, un `<h1>`, encabezados sin saltos, landmarks con nombre.
3. Todo se alcanza y se activa con teclado; el orden de tabulación sigue el visual.
4. Foco visible con 3:1 y nunca tapado.
5. Enlaces para navegar, botones para actuar; nombre accesible único (sin `aria-label` + `title` + `alt` repetidos).
6. Contraste 4,5:1 / 3:1 en todos los estados y temas, medido en navegador.
7. Nada se distingue solo por color.
8. Objetivos de 24×24 px como mínimo; 44 px en acciones principales.
9. 320 px de ancho y texto al 200 % sin desplazamiento horizontal ni contenido cortado.
10. `lang` correcto en la página y en fragmentos en otro idioma.
11. Con `prefers-reduced-motion`, sin desplazamientos ni escalados; nada se mueve solo más de 5 s.
12. Imágenes informativas con `alt` que describe; decorativas con `alt=""`.
13. Al navegar se anuncia la página nueva y el foco queda en un sitio razonable.
14. axe sin violaciones; las `incomplete`, revisadas.

# Implicaciones para el portfolio

- Decisiones en [ADR 0006](/decisions/0006-accessibility.md); la checklist entra en la [definición de hecho](/process/definition-of-done.md).

# Sin resolver

- Gestión de foco tras navegación cliente en Nuxt: la documentación del anunciador no la cubre; probar con lector de pantalla.
- Procedimiento concreto de prueba con lector de pantalla en Linux (Orca) y combinaciones lector/navegador.
- Si la normativa española alcanza a un sitio personal; declaración de accesibilidad.
- Los criterios 1.3.1, 1.4.4, 1.4.11, 2.4.1, 2.4.6, 2.4.7, 3.1.1, 3.1.2 y 4.1.2 no estaban en la investigación de origen (que era sobre una app tras login): se citan de la norma por su enunciado, sin haber leído hoy su documento «Understanding». Releerlos al llegar a los pasos 4 y 7.

[^wcag22]: WCAG 2.2.
[^target]: Understanding 2.5.8.
[^help]: Understanding 3.2.6.
[^pause]: Understanding 2.2.2.
[^anim]: Understanding 2.3.3.
[^color]: Understanding 1.4.1.
[^coga]: COGA.
[^motion]: MDN, prefers-reduced-motion.
[^rd193]: RD 193/2023.
[^npm]: Registro npm.
