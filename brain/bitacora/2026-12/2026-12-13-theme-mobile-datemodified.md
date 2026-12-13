---
type: Journal
title: Fluidez del cambio de tema en móvil y dateModified
description: Sin desenfoque en pantallas táctiles, revelado sin escala y dateModified con hora y zona
tags: [frontend, seo]
generated: { by: claude-code/opus-5.5, at: 2026-12-13T17:20:25Z }
---

# Hecho

- Cambio de tema poco fluido en móvil: durante la view transition la vista nueva es viva y cada fotograma recalculaba el `backdrop-filter` de tarjetas, botones y chips sobre la aurora fija. Con `(hover: none)` se quita el desenfoque (tiles, buttons, hero-stage); sobre la aurora apenas se notaba.
- `.reveal` (animación ligada al scroll) solo desplaza; ya no escala la tarjeta.
- Search Console (Página de perfil): «El valor de fecha y hora de dateModified no es válido». Ahora `dateModified` usa `buildTime` (ISO completo con zona) en vez de `buildDate`.
- Verificado: `pnpm check`, `pnpm test:html` (87) y `pnpm test:e2e` (75) en verde.

# Decisiones

- Ninguna.

# Siguiente

- Probar el cambio de tema en un móvil real tras desplegar; en Chrome headless (sin GPU real) la mejora no se puede medir.
- Pedir en Search Console la validación de la corrección de `dateModified`.

# Bloqueos y preguntas

- Ninguno.
