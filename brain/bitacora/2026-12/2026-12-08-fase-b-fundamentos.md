---
type: Journal
title: Rediseño: fase B (tokens y fuentes)
description: Tokens y fuentes del rediseño en la app sobre los componentes antiguos; línea base verde y contraste medido
tags: [diseno, frontend, a11y]
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T17:35:16Z }
---

# Hecho

- Línea base verde antes de tocar `app/`: `pnpm check`, 73 pruebas del HTML, 64 e2e y presupuesto (LCP 1,43 s, JS 348 KB, imágenes 166 KB). Para lograrlo: `.prettierignore` (`/design`, `/.claude/settings.local.json`), `.stylelintignore` (`design`) e `ignores: ['design/**']` en ESLint.
- Fuentes Bricolage Grotesque (titulares) y Familjen Grotesk (cuerpo) en `app/assets/fonts/` con sus licencias OFL, `fonts.scss` con respaldos de métricas ajustadas (`size-adjust`) y `preload` de ambas. Fuera Yantramanav. Glifos ñ, ¿, ¡ y tildes comprobados en los dos ficheros.
- `tokens.css` con la paleta nueva de los tres temas, tokens `--color-tile*`, `--color-text-muted`, `--color-highlight`, `--color-support`, `--aurora`, radios y sombra de tarjeta; los nombres antiguos se conservan como alias para los componentes actuales hasta la fase C.
- Aurora de fondo en una capa fija (`.app-container::before`) y titulares con la fuente de display.
- Contraste medido de verdad (ocultando el texto y muestreando el fondo): el multicolor con vidrio blanco al 12 % daba 3,8:1; se pasó a vidrio oscuro translúcido y todo el texto real supera 4,5:1.
- Resultado de la fase: `pnpm check` verde, 73 HTML, 64 e2e (axe en los tres temas) y presupuesto respetado (LCP 1,58 s, JS 348,6 KB, imágenes 173 KB).

# Decisiones

- Propuesta B aprobada por el usuario; la tarjeta «Bienvenido» se elimina y la foto pasa a avatar; logos en silueta; «8 años» en vez de «2018»; personaje libre con escenario por tema. Ver [dirección visual](/product/visual-direction.md).
- Tema inicial por preferencia del sistema (Q12, resuelta); aún sin implementar.
- Se añade `pnpm contrast` (`tools/contrast-probe.mjs`): mide el contraste real sobre fondos translúcidos; 0 textos bajo el límite en 3 rutas y 3 temas.
- Radios de tarjeta nuevos (12, 24, 36 px) y `overflow-wrap: anywhere` en titulares por el reflujo a 320 px con texto al 200 % (Bricolage es más ancha que la fuente anterior).

# Siguiente

- Fase C ([plan](/product/redesign-plan.md)): cabecera y pie, hero, experiencia, proyectos, detalle y movimiento. Antes, leer los specs e2e (consultan por nombre accesible) y acotar la transición de tema circular a un cambio de tema (no a las rutas).
- Fase D: regenerar capturas y cerrar con una ADR.
- Tema inicial por preferencia del sistema (decidido): se implementa al empezar la fase C; diseño propuesto en el plan.

# Bloqueos y preguntas

- Commits hechos en `redesign` (documentación y prototipo; app y herramientas) a petición del usuario; sin push.
- Sin medir: Lighthouse del prototipo completo, teclado, lector de pantalla, Firefox y Safari.


# Siguiente

- 

