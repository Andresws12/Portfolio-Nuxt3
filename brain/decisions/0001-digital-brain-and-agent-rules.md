---
type: ADR
title: 0001 Cerebro digital OKF y AGENTS.md como fuente única de reglas
description: La documentación del porqué vive en un bundle OKF en brain/ con validador; las reglas de agentes en AGENTS.md (≤60 líneas), que CLAUDE.md solo importa; estado generado por script.
tags: [proceso, agentes, okf]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
sources:
  - { id: spec, resource: "https://raw.githubusercontent.com/GoogleCloudPlatform/knowledge-catalog/main/okf/SPEC.md", title: "Open Knowledge Format, versión 0.2" }
---

# Contexto

El portfolio lo mantiene una persona con dos agentes (Claude Code y Antigravity), en sesiones cortas y espaciadas. Sin memoria escrita, cada sesión vuelve a explorar el repo y a re-decidir lo mismo. El mismo esquema funciona ya en otro proyecto del usuario; aquí se adopta recortado al tamaño de un sitio de cinco páginas.

# Decisión

- `brain/` es un bundle OKF v0.2[^spec]: Markdown con frontmatter, un concepto por fichero, `index.md` por carpeta y `log.md` en la raíz. Reglas en [convenciones](/process/conventions.md); las valida `tools/okf-lint.mjs` (sin dependencias).
- Tipos recortados a nueve: `Vision`, `Audit`, `Plan`, `Question`, `Research`, `ADR`, `Process`, `Template`, `Journal`. Sin dominio, fichas funcionales ni vault de Obsidian.
- `AGENTS.md` en la raíz: reglas comunes, ≤60 líneas, solo lo que aplica a toda tarea. `CLAUDE.md` contiene `@AGENTS.md` y lo exclusivo de Claude Code. El detalle baja a `/process` y se lee bajo demanda.
- `status` separa lo propuesto por IA (`draft`) de lo validado por el usuario (`stable`). Un agente no valida su propio trabajo.
- Una entrada de [bitácora](/bitacora/index.md) por sesión; el estado no se escribe, lo genera `tools/brain-status.mjs` (git, validador, preguntas abiertas, «Siguiente» de la última entrada).
- El cerebro guarda el **porqué** y el plan; lo que el código, los tipos o el lint ya expresan no se repite aquí.

# Alternativas

| Opción | Por qué no |
|---|---|
| Solo `README.md` y comentarios | Sin índices ni estado: el agente lo lee todo o no lee nada |
| Todo el detalle en `AGENTS.md` | Coste fijo de tokens en cada sesión |
| Copiar el cerebro completo del otro proyecto | Tipos, vistas y flujos de producto que aquí no existen |
| Memoria del agente (no versionada) | No la comparten los dos agentes ni queda en el repo |

# Consecuencias

- Una sesión nueva arranca con ≈40 líneas de estado y sabe qué paso toca.
- Cuesta un minuto de cierre por sesión y mantener índices (lo vigila el validador).
- El repo es público: el cerebro también lo será. No contiene nada privado, y sirve además de muestra de método de trabajo.
- OKF es joven (v0.2); al ser Markdown plano, migrar es barato.

[^spec]: Spec de OKF.
