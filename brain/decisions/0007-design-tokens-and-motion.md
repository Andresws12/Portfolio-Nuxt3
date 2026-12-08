---
type: ADR
title: 0007 Sistema de diseño — tokens en CSS, tema por preferencias y movimiento
description: Custom properties en dos capas (primitivos y semánticos) en OKLCH, escalas de espaciado y tipografía fluida, tema claro y oscuro por preferencias del sistema y escala de movimiento con reduced-motion.
tags: [diseno, css, tokens, motion]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
---

# Contexto

Los estilos usan variables SCSS de compilación, colores crudos en los componentes y valores sueltos (cinco sombras, tres radios, paddings fijos): hallazgos E1 a E5 de la [auditoría](/product/audit-code.md). No permiten tema oscuro ni responder a preferencias del usuario. Evidencia en [sistema de diseño](/research/design-tokens-typography-motion.md) (trasladada; lo marcado propuesta no tiene fuente que lo imponga). **Esta ADR fija el mecanismo, no el aspecto**: el rediseño visual es la el alcance visual.

# Decisión

1. **Tokens como custom properties** en `app/assets/styles/tokens.css`, a mano, en dos capas:
   - Primitivos (`--ref-*`): paleta en `oklch()`, escalas. No se usan en componentes.
   - Semánticos (`--color-text`, `--color-text-muted`, `--color-surface`, `--color-border`, `--color-accent`, `--color-focus`, `--space-*`, `--radius-*`, `--shadow-*`, `--font-*`, `--motion-*`): lo único que usa un componente.
2. **Stylelint lo impone:** `stylelint-declaration-strict-value` (ya instalado) prohíbe colores, tamaños de fuente, radios, sombras y duraciones literales fuera de `tokens.css`.
3. **SCSS solo para lo que CSS no da** (mixins de media queries si hacen falta). Si tras migrar no queda nada, se retira `sass`. Anidamiento nativo de CSS.
4. **Escalas:** espaciado en base 4 px; tres radios; dos sombras; tipografía fluida con `clamp()` en `rem` entre una escala móvil y otra de escritorio (probar zoom al 200 %).
5. **Layout:** móvil primero (`min-width`), contenedor con `max-inline-size` y `padding-inline` de token; propiedades lógicas; sin paddings fijos de página. *Container queries* para las tarjetas.
6. **Tema:** claro y oscuro definidos sobrescribiendo los semánticos con `prefers-color-scheme`; `color-scheme: light dark`; ajustes para `prefers-contrast: more` y `forced-colors`. **Sin JS y sin almacenamiento.** Un conmutador manual (con `@nuxtjs/color-mode`) es opcional y posterior: el alcance visual.
7. **Contraste medido antes de fijar la paleta:** cada par texto/fondo de los semánticos cumple 4,5:1 (3:1 no textual) en los dos temas; se comprueba con axe en navegador.
8. **Iconos:** SVG en línea con `currentColor` (adiós a los filtros CSS para teñir). Decorativos con `aria-hidden`; informativos con nombre accesible. Los logotipos de tecnologías van acompañados de su nombre en texto.
9. **Fuente:** autoalojada, WOFF2, solo los pesos que se usan (o variable), `font-display: swap`, alternativa del sistema con `size-adjust`, `preload` de la principal. Mantener Yantramanav o cambiar: el alcance visual.
10. **Movimiento:** tokens `--motion-fast` 120 ms, `--motion-base` 200 ms, `--motion-slow` 280 ms, `--motion-exit` 160 ms con sus curvas (valores propuestos, tope 300 ms). Solo `transform` y `opacity`; prohibido `transition: all`. Con `prefers-reduced-motion: reduce`, solo fundidos y color, sin desplazamiento ni escala.
11. **Transiciones de página:** `experimental.viewTransition: true` de Nuxt (respeta reduced-motion) como mejora progresiva; sin soporte, el cambio es instantáneo. Se prueba que el foco y el anunciador siguen funcionando.
12. **Orden de preferencia:** CSS → View Transitions → librería JS. Ninguna librería de animación sin ADR.
13. **Código de terceros copiado** (componentes, fragmentos): se revisa como propio, incluida su accesibilidad y su respeto a reduced-motion.

# Alternativas

| Opción | Por qué no |
|---|---|
| Seguir con variables SCSS | No existen en ejecución: sin temas ni preferencias |
| Tailwind 4 | Reescribir todo; menos demostrativo de dominio de CSS; el módulo de Nuxt está parado |
| Librería de componentes (Nuxt UI, etc.) | Cinco componentes propios no la justifican y oculta el HTML que se quiere cuidar |
| Style Dictionary y formato DTCG | Una sola salida (CSS) y decenas de tokens: sobra la herramienta |
| Conmutador de tema desde el principio | Exige JS en `<head>` contra el parpadeo y choca con una CSP estricta |

# Consecuencias

- Ganamos: cambiar de tema o de marca toca un fichero; el lint impide valores sueltos.
- Pagamos: migrar todos los estilos existentes; los valores de la escala son propuesta y se ajustarán al ver el diseño.
- Sin resolver: fuente y conmutador (el rediseño completo se decidió el 2026-12-08; ver [preguntas abiertas](/product/open-questions.md)); tamaño base e interlineado (sin fuente leída); referencias visuales propias de un portfolio.

# Actualización del rediseño (2026-12-08)

El usuario aprobó un rediseño completo ([dirección visual](/product/visual-direction.md)): fuentes Bricolage Grotesque y Familjen Grotesk (autoalojadas, con respaldo de métricas ajustadas), paleta nueva en los tres temas, aurora de fondo, radios de 12, 24 y 36 px y tema inicial por preferencia del sistema (a implementar en la fase C). Las duraciones y la escala de movimiento se fijarán en la fase C. Falta la ADR de cierre en la fase D.

# Aplicación (2026-12-08)

- Hecho: `tokens.css` con custom properties, Stylelint estricto, espaciado en base 4 px, tipografía fluida, SVG con máscara y `currentColor`, mixins móvil primero, contraste AA medido en los tres temas, `viewTransition` activo.
- Se mantuvo el diseño actual (alcance visual, parcial): fuente Yantramanav, conmutador manual de tres temas (claro, oscuro, multicolor) y tema inicial oscuro, no por `prefers-color-scheme`.
- Desviaciones: una sola capa semántica sin primitivos `--ref-*` ni `oklch()`; sin container queries, `forced-colors` ni `prefers-contrast`; `sass` se mantiene por el anidamiento BEM `&__`; duraciones 0,3 s / 0,6 s en lugar de la escala propuesta.
