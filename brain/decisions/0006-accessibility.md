---
type: ADR
title: 0006 Accesibilidad — WCAG 2.2 AA construida y probada
description: Nivel WCAG 2.2 AA, HTML semántico antes que ARIA, layout único con skip link, anunciador de ruta, lint de plantillas, axe en navegador en CI y prueba manual con teclado y lector de pantalla.
tags: [a11y, wcag, pruebas]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
---

# Contexto

La accesibilidad es prioridad del sitio y parte de lo que el portfolio demuestra. Hoy los skip links no se ven, falta `<main>` en cuatro de cinco páginas y no hay estilo de foco (hallazgos A1 a A13 de la [auditoría](/product/audit-seo-a11y.md)). Evidencia y checklist en [accesibilidad](/research/accessibility-wcag-22.md).

# Decisión

1. **Nivel: WCAG 2.2 AA** en todas las páginas y en los dos idiomas. Se fija por calidad, no por obligación legal.
2. **HTML semántico primero.** ARIA solo cuando no hay elemento nativo. Enlaces para navegar, botones para actuar. Un `aria-label` no repite un texto que ya es visible, y no se combinan `aria-label`, `title` y `alt` con el mismo texto.
3. **Un layout** (`app/layouts/default.vue`) da a todas las páginas: skip link como primer elemento enfocable (visible al recibir foco, destino `<main id="main" tabindex="-1">`), `<header>` con navegación y selector de idioma, `<main>` y `<footer>` con contacto en el mismo orden en todas las páginas (3.2.6).
4. **Encabezados:** un `<h1>` por página y niveles sin saltos; los subtítulos que no encabezan contenido son `<p>`.
5. **Navegación cliente:** `<NuxtRouteAnnouncer>` en el layout; tras navegar, el foco va al `<main>` o al `<h1>`. El comportamiento exacto se decide probando con lector de pantalla (sin fuente en la documentación de Nuxt).
6. **Foco:** un estilo `:focus-visible` global definido con tokens, con contraste 3:1, nunca eliminado ni tapado (`scroll-padding` si hay cabecera fija).
7. **Objetivos:** 24×24 px CSS como mínimo; 44×44 en enlaces de contacto, navegación y llamadas a la acción.
8. **Color y contraste:** 4,5:1 en texto y 3:1 en lo no textual, medido en navegador en cada tema; nada se distingue solo por color; sin texto sobre fondos translúcidos.
9. **Movimiento:** toda animación respeta `prefers-reduced-motion`; nada se mueve solo más de 5 s ([ADR 0007](/decisions/0007-design-tokens-and-motion.md)).
10. **Idioma:** `lang` en `<html>` por versión y en fragmentos en otro idioma; ningún texto visible ni nombre accesible fuera de los locales (hoy hay `alt` y etiquetas fijas).
11. **Enlaces externos:** se indica de forma perceptible y accesible que abren pestaña nueva, o no se abre pestaña nueva. Los `mailto:` no llevan `target`.
12. **Reflujo:** sin desplazamiento horizontal a 320 px ni con texto al 200 %; unidades relativas y contenedores con ancho máximo, no paddings fijos.

## Comprobación
13. **Lint:** `eslint-plugin-vuejs-accessibility` (`flat/recommended`) como error en CI.
14. **Automática en navegador:** axe sobre cada ruta e idioma, en claro y oscuro si existe; cero violaciones; las `incomplete` se revisan a mano. El contraste no se mide en JSDOM.
15. **Manual, antes de dar por cerrado cada paso de interfaz:** recorrido completo con teclado y con un lector de pantalla, y la [checklist](/research/accessibility-wcag-22.md). axe detecta de media el 57 % de los problemas: lo automático no cierra el tema.
16. La [definición de hecho](/process/definition-of-done.md) incluye estos puntos: ningún cambio de interfaz se da por terminado sin ellos.

# Alternativas

| Opción | Por qué no |
|---|---|
| Solo Lighthouse | Da una puntuación, no un fallo por criterio; qué parte de axe ejecuta está sin verificar |
| Solo pruebas automáticas | Dejan fuera cerca de la mitad de los problemas |
| Nivel AAA | Algunos criterios no son alcanzables en todo contenido; se adoptan los AAA baratos (2.3.3, 2.5.5 en acciones principales) |
| Widget de accesibilidad de terceros | No arregla el HTML y añade un script externo |

# Consecuencias

- Ganamos: accesibilidad que no depende de acordarse, y un argumento demostrable en el propio portfolio.
- Pagamos: la prueba manual cuesta tiempo en cada cambio de interfaz y exige aprender un lector de pantalla (Orca en Linux; idealmente también VoiceOver o NVDA).
- Sin resolver: gestión de foco tras navegar en Nuxt; procedimiento de prueba con lector de pantalla; `@nuxt/a11y` cuando salga de alfa.

# Aplicación (2026-12-08)

- Hecho: layout con skip links y `<main>`, foco visible global, objetivos de 44 px, reflujo a 320 px y al 200 %, `prefers-reduced-motion`, axe en cada ruta y tema (Playwright) y lint de plantillas.
- Desviación aceptada por el usuario: sin control de pausa del movimiento decorativo (punto 9); solo se detiene con `prefers-reduced-motion`.
- Sin hacer: foco gestionado tras navegar, aviso de apertura en pestaña nueva (A13) y prueba con lector de pantalla.
