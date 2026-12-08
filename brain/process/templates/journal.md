---
type: Template
title: Plantilla de entrada de bitácora
description: Plantilla de la entrada de bitácora de una sesión de trabajo; se crea con tools/bitacora-new.mjs.
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
---

No se copia a mano: `node tools/bitacora-new.mjs --by <actor> --area <áreas> --title "…" --desc "…" <slug>` crea la entrada y actualiza los índices. Después se rellenan las cuatro secciones.

# Hecho

- Resultados de la sesión, no un diario de pasos. Una línea cada uno, con enlace al concepto si lo hay.

# Decisiones

- Enlace a la ADR, ficha o pregunta resuelta. «Ninguna» si no hubo. Quién decidió, si no es obvio.

# Siguiente

- Lo primero que haría la próxima persona o IA, en orden. Es lo que muestra `brain-status`.

# Bloqueos y preguntas

- Lo que impide avanzar y la `Q<n>` asociada si existe. «Ninguno» si no hay.
