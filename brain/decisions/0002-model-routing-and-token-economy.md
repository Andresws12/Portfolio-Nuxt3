---
type: ADR
title: 0002 Reparto de modelos, subagentes y economía de tokens
description: Qué modelo y qué agente hace cada trabajo, qué flujos son skills y qué hooks se usan, para gastar el modelo caro solo en decisiones y no arrastrar contexto.
tags: [proceso, agentes, coste, ia]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
---

# Contexto

Usar el modelo más potente para todo es caro y no mejora el trabajo mecánico. El conocimiento persiste en el [cerebro](/decisions/0001-digital-brain-and-agent-rules.md), así que las sesiones pueden ser cortas. Evidencia y herramientas evaluadas en [trabajo con agentes](/research/agent-tools-and-token-efficiency.md).

# Decisión

| Trabajo | Quién | Modelo |
|---|---|---|
| Ejecutar un paso del plan (código, pruebas) | Sesión principal | `sonnet` |
| Puntos de decisión dentro de esa sesión | Advisor | `fable` u `opus` |
| ADR nueva o cambio de arquitectura | Sesión dedicada y corta | `fable` u `opus` |
| Investigación web (versiones, guías de migración) | Subagente `researcher` (`/research`) | `sonnet` |
| Índices, log, validador, formato del cerebro | Subagente `brain-keeper` | `haiku` |

**El modelo por defecto no se fija en `.claude/settings.json`:** el usuario eligió `fable` como predeterminado global el 2026-12-08. Fijar `sonnet` para este proyecto es la Q11.

Hábitos:
- Una sesión = un paso del [plan](/product/roadmap.md); `/clear` al terminar. Lo aprendido se escribe en el cerebro antes de cerrar.
- Nada de páginas web ni salidas largas en la sesión principal: se delega.
- Los flujos repetidos son skills (`/step`, `/adr`, `/research`, `/audit-page`), no texto en `AGENTS.md`.
- Lo que una máquina puede comprobar va en lint, tipos y pruebas, no en instrucciones.

Hooks (`.claude/settings.json`):
- `SessionStart`: ejecuta `tools/brain-status.mjs`. **Activo desde ya.**
- `PostToolUse` sobre `Edit|Write` con formato y lint del fichero tocado: se añade en el paso 2, cuando la cadena de calidad esté al día.
- Recorte de salidas largas (`PreToolUse`): solo si `/usage` muestra que hace falta.

Herramientas de terceros: ninguna por defecto. `frontend-design` y `web-design-guidelines` solo como material de apoyo leído y recortado dentro de la skill propia `/audit-page`; cualquier otra exige leer su código, fijar versión y una ADR.

Medición: `/usage` antes y después en dos pasos reales del plan antes de dar por bueno cualquier cambio de esta ADR.

# Alternativas

| Opción | Por qué no |
|---|---|
| Modelo más potente para todo | Coste alto sin mejora en tareas rutinarias |
| Modelo barato sin advisor | Malas decisiones en puntos que luego cuesta rehacer |
| Muchos agentes especializados | Cada delegación pierde contexto y gasta tokens; se añaden cuando un trabajo se repite |
| Plugins de «ahorro» de terceros | Ahorro anunciado por el autor, hooks sin auditar |

# Consecuencias

- Antigravity no usa `.claude/`: sigue los mismos flujos leyendo [flujo de trabajo](/process/workflow.md).
- El hook de inicio añade ≈40 líneas a cada sesión; a cambio evita la exploración inicial.
- El advisor es experimental; si no aporta se desactiva con `/advisor off`.
