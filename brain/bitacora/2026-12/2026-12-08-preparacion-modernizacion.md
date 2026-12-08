---
type: Journal
title: Preparación de la modernización: cerebro, auditoría, ADR y plan
description: Se crea el cerebro digital del portfolio con auditoría del código, ocho ADR en borrador, investigación con fuentes y un plan de diez pasos; no se toca código de la app.
tags: [proceso, ia, frontend, seo, a11y]
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:42:37Z }
---

# Hecho

- Cerebro digital creado (bundle OKF recortado), con validador, estado generado y bitácora; reglas en `AGENTS.md` y `CLAUDE.md`.
- [Auditoría de SEO, accesibilidad y rendimiento](/product/audit-seo-a11y.md) y [de código, herramientas y CI](/product/audit-code.md): lectura estática, sin ejecutar la app.
- Ocho ADR en borrador ([índice](/decisions/index.md)) y seis conceptos de [investigación](/research/index.md): versiones de Nuxt y SEO verificados el 2026-12-08; el resto, trasladado de investigación previa hecha para un proyecto React.
- [Plan de diez pasos](/product/roadmap.md) con criterio de aceptación y comando de verificación, y [definición de hecho](/process/definition-of-done.md).
- Configuración de Claude Code: hook de inicio con el estado, subagentes `researcher` y `brain-keeper`, skills `/step`, `/adr`, `/research` y `/audit-page`.
- No se modificó ningún fichero de la app, no se instaló nada y no se hizo commit.

# Decisiones

- Ninguna tomada por el usuario: todas las ADR están en `draft`.

# Siguiente

- Paso 0 (usuario): responder Q1 (los 35 ficheros sin commitear y la rama de trabajo) y Q2 (`.env` versionados); después Q3, Q7 y Q8.
- Revisar las ADR 0001 a 0008 y pasar a `stable` las aceptadas.
- Paso 1 (`/step 1`): comprobar que el punto de partida instala y compila, y guardar la línea base (Lighthouse, axe, HTML generado).
- Paso 2 (`/step 2`): Node 26, pnpm 12, Nuxt 4.7 y cadena de calidad; leer antes las guías de migración con `/research`.

# Bloqueos y preguntas

- Q1 y Q2 bloquean el paso 1; Q3, los pasos 4 a 6; Q8, parte del 5, el 8 y el 9; Q7, el paso 7.
- Sin verificar: TypeScript 7 con vue-tsc (Q10), fronteras con autoimports (Q4), CSP con el HTML de Nuxt y guías de migración de los módulos (no leídas).
