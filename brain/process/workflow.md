---
type: Process
title: Flujo de trabajo
description: Ciclo de una sesión, de un paso del plan, de una decisión y de una investigación; lo siguen por igual personas, Claude Code y Antigravity.
tags: [proceso]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
---

Las skills de `.claude/skills/` automatizan estos ciclos en Claude Code; Antigravity y las personas siguen los mismos pasos leyendo esta página.

# Ciclo de una sesión

1. `node tools/brain-status.mjs` (en Claude Code lo ejecuta el hook de inicio).
2. `git status`: los cambios que no son tuyos no se tocan.
3. Una sola tarea: un paso del plan, una ADR o una investigación.
4. Cierre: índices y `log.md` al día, `node tools/okf-lint.mjs`, entrada de bitácora con `node tools/bitacora-new.mjs`.

# Ciclo de un paso del plan (`/step <n>`)

1. Leer el paso en el [plan](/product/roadmap.md) y **solo** las ADR que cita. Si una ADR citada sigue en `draft`, preguntar al usuario si la acepta antes de construir sobre ella.
2. Si el paso depende de una pregunta abierta sin resolver, parar y plantearla.
3. Proponer en pocas líneas qué ficheros se tocan; ejecutar.
4. Si hay que subir una dependencia mayor: su guía de migración se lee en un subagente (`/research`), no en la sesión principal.
5. Verificar con el comando del paso y la [definición de hecho](/process/definition-of-done.md). Lo que no se pudo verificar se dice, no se da por bueno.
6. Marcar el estado del paso en el plan, anotar en la auditoría los hallazgos cerrados o desmentidos, y cerrar la sesión.

# Ciclo de una decisión (`/adr`)

1. ADR desde la [plantilla](/process/templates/adr.md), `status: draft`, con al menos dos alternativas reales y su coste.
2. El usuario acepta → `stable` (y `verified`). Rechazada → se borra o queda `deprecated` con el motivo.
3. Una ADR `stable` no se edita: se crea otra que la sustituye.
4. Si una tarea contradice una ADR `stable`, se para y se avisa.

# Ciclo de una investigación (`/research`)

1. Siempre en subagente. Fuentes primarias (registro npm, documentación oficial, norma); los blogs, como apoyo y marcados.
2. Concepto `Research` desde la [plantilla](/process/templates/research.md), con `sources` y `stale_after`.
3. Lo que no tiene fuente va a «Sin resolver», no a «Hallazgos».
4. Devuelve a la sesión principal un informe de diez líneas como máximo.

# Caducidad

Antes de apoyarse en un concepto `Research`, mirar su `stale_after`. Si ha pasado, se vuelve a comprobar lo que se vaya a usar (versiones sobre todo) antes de decidir.
