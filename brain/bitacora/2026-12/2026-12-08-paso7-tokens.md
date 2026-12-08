---
type: Journal
title: Paso 7: tokens, foco visible, movimiento y contraste
description: tokens.css, regla estricta de Stylelint, foco, reduced-motion, contraste AA en tres temas y reflujo a 320 px
tags: [frontend, a11y]
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T14:29:45Z }
---

# Hecho

- `app/assets/styles/tokens.css`: colores por tema, espaciado en base 4 px, radios, sombras, tipografía y movimiento como propiedades CSS. Se retiran las variables SCSS (`_custom-variables.scss`). Primer commit idéntico al píxel en 72 capturas (3 temas, 8 anchos, 3 rutas).
- `stylelint-declaration-strict-value` (1.13, compatible con Stylelint 18): colores, tamaños de fuente, radios, sombras, duraciones y espaciado deben salir de tokens; `tokens.css` exento. Comprobado con un fichero de prueba que falla.
- Foco visible global (`:focus-visible`, token por tema), `prefers-reduced-motion` (sin animaciones infinitas, solo fundidos), sin `transition: all` ni `-webkit-fill-available`.
- Contraste: axe da 0 violaciones en claro, oscuro y multicolor. Antes, multicolor fallaba (texto claro sobre `#a366ff`, 2,8:1); el fondo pasa a `#7b24ff` (4,67:1). Cambio visible, solo en ese tema.
- Objetivos táctiles de 44 px en enlaces de contacto y conmutador de tema; `--page-gutter` móvil primero; tarjetas sin desborde. Sin desplazamiento horizontal a 320 px ni con texto al 200 % en 4 rutas.
- Commits: `00ebf57`, `748fa36`, `2b9b7ab`, `4fa96fa`; push a `main` el 2026-12-08.
- Producción validada: Lighthouse móvil 100/100/100/100 en 9 páginas (LCP 0,8–1,9 s, CLS 0), axe 0 violaciones en claro, oscuro y multicolor en 4 rutas, sin desborde a 320 px (ni al 200 %), 0 animaciones infinitas con reduced-motion, foco visible de 3 px, 301 de `/es-ES/` y sitemap en 200.

# Decisiones

- Se mantiene el diseño actual, la fuente Yantramanav, el conmutador manual y los tres temas (Q7, parcial). No se cambia el tema inicial por preferencia del sistema: cambiaría lo que ve un visitante nuevo; queda abierto.

# Siguiente

- Paso 8: rendimiento y caché.
- Cierre del paso 7 (tras aceptar el usuario): iconos del conmutador con máscara CSS y `--color-icon` (5,7:1 mínimo en los tres temas); mixins móvil primero (`desktop` ≥769 px); tipografía fluida con `clamp()` en título y subtítulo.
- Decisión: `sass` se mantiene, porque el anidamiento nativo de CSS no admite `&__elemento` (BEM) y el cambio obligaría a reescribir todos los componentes. El arte fijo del personaje conserva un `max-width` por ser decorativo.

# Bloqueos y preguntas

- Sin verificar: lector de pantalla y contraste de elementos con degradado/`backdrop-filter` (axe los marca incompletos en multicolor).

- Retirado a petición del usuario el botón de pausa de animaciones (no se entendía en pantalla). Desviación aceptada de la ADR 0006 punto 9: el movimiento decorativo solo se detiene con `prefers-reduced-motion` del sistema.
