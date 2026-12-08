---
type: Research
title: Trabajo con agentes de IA — ahorro de tokens, calidad de código y herramientas
description: Qué mecanismos reducen el consumo de tokens (medidos o solo anunciados), qué herramientas de terceros se adoptan, cuáles no y por qué; trasladado de investigación del 2026-12-07.
tags: [ia, agentes, coste, herramientas]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
stale_after: 2027-03-07
sources:
  - { id: costs, resource: "https://code.claude.com/docs/en/costs.md", title: "Claude Code: gestión de costes" }
  - { id: skills, resource: "https://code.claude.com/docs/en/skills.md", title: "Claude Code: skills y carga progresiva" }
  - { id: hooks, resource: "https://code.claude.com/docs/en/hooks-guide.md", title: "Claude Code: guía de hooks" }
  - { id: styles, resource: "https://code.claude.com/docs/en/output-styles.md", title: "Claude Code: estilos de salida" }
  - { id: lsp, resource: "https://code.claude.com/docs/en/plugins/code-intelligence.md", title: "Claude Code: plugins de inteligencia de código (LSP)" }
  - { id: commands, resource: "https://code.claude.com/docs/en/commands.md", title: "Claude Code: comandos y skills incluidas" }
  - { id: advisor, resource: "https://code.claude.com/docs/en/advisor.md", title: "Claude Code: advisor" }
  - { id: chrome, resource: "https://code.claude.com/docs/en/chrome", title: "Claude Code: integración con Chrome" }
  - { id: fd, resource: "https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md", title: "Anthropic: skill frontend-design" }
  - { id: vercel, resource: "https://github.com/vercel-labs/agent-skills", title: "Vercel: skill web-design-guidelines" }
  - { id: mwg, resource: "https://developer.chrome.com/docs/modern-web-guidance/get-started", title: "Chrome: Modern Web Guidance" }
  - { id: pwcli, resource: "https://github.com/microsoft/playwright-cli", title: "Playwright CLI" }
  - { id: plugsec, resource: "https://code.claude.com/docs/en/plugins", title: "Claude Code: plugins, seguridad e instalación (leída en origen el 2026-12-07; URL exacta de la sección de seguridad sin anotar)" }
  - { id: trivy, resource: "https://github.com/aquasecurity/trivy/security/advisories", title: "Trivy: aviso de seguridad de marzo de 2026 (identificador concreto sin anotar en el traslado)" }
  - { id: pony, resource: "https://github.com/DietrichGebert/ponytail", title: "Ponytail: repositorio y benchmark del autor" }
---

# Pregunta

Cómo trabajar este repo con agentes gastando pocos tokens y sin bajar la calidad. **Trasladado** de dos conceptos de investigación del 2026-12-07 (documentación oficial leída ese día; nada se instaló ni ejecutó). Las cifras «≈ tokens» de origen son bytes/4: deducción, no medida.

# Hallazgos

## Lo que reduce consumo (mecanismos oficiales)

| Mecanismo | Qué hace | Evidencia |
|---|---|---|
| `AGENTS.md` / `CLAUDE.md` cortos | Se cargan en **cada** sesión: cada línea cuesta siempre. Recomendación oficial: <200 líneas[^costs]; aquí objetivo ≤60 | Oficial |
| Conocimiento en ficheros con índices | El agente abre el índice y solo el concepto que necesita; nada de leer carpetas | Diseño propio |
| Skills | Al inicio solo entran nombre y descripción (cortada a 1.536 caracteres); el cuerpo, al invocar[^skills]. Los flujos repetidos van en skills, no en `AGENTS.md` | Oficial |
| Subagentes | La salida larga (páginas web, logs) se queda en el subagente; a la sesión principal vuelve un informe corto[^costs] | Oficial |
| Modelo por tarea | Modelo medio para el trabajo rutinario, el caro para decidir, el pequeño para lo mecánico; el advisor consulta a un modelo superior solo en puntos de decisión[^advisor] | Oficial; sin cifra |
| Una sesión = una tarea, `/clear` al acabar | El historial no se arrastra; lo aprendido se escribe en el cerebro | Oficial[^costs] |
| Hook `SessionStart` con estado generado | ≈40 líneas de estado en vez de reconstruirlo leyendo | Diseño propio |
| Hook `PreToolUse` que recorta salidas | «De decenas de miles de tokens a cientos» en el ejemplo oficial con logs[^costs] | Ejemplo oficial |
| Hooks `PostToolUse` de formato y lint | Deterministas: no dependen de que el modelo obedezca[^hooks] | Oficial |
| Estilo de salida `Concise` | Menos tokens de salida[^styles] | Sin cifra publicada |
| MCP con búsqueda de herramientas; CLI antes que MCP | Solo los nombres entran al contexto[^costs] | Sin cifra |
| Plugin `typescript-lsp` (y Vue) | Diagnósticos tras cada edición y navegación sin leer ficheros enteros[^lsp] | Sin medición independiente |
| `/usage`, `/context` | Miden y atribuyen el consumo a skills, subagentes y MCP[^commands] | Oficial |

## Calidad de código

- `/code-review`, `/simplify` y `/security-review` vienen incluidos[^commands]; lanzan varios agentes, así que cuestan tokens: usarlos al cerrar un paso, no en cada edición.
- Límite de 150 líneas por fichero y fronteras comprobadas en CI: el agente sabe dónde tocar sin explorar.
- Las reglas que una máquina puede comprobar van en lint, tipos y pruebas, no en prosa de `AGENTS.md`.

## Herramientas de terceros evaluadas

| Herramienta | Veredicto de origen | Motivo |
|---|---|---|
| `frontend-design` (Anthropic)[^fd] | Adoptar leída y recortada, con criterios propios añadidos | Solo markdown, ≈60 tokens fijos; trae mínimos de foco y movimiento pero no WCAG |
| `web-design-guidelines` (Vercel)[^vercel] | Como lista de apoyo en una skill propia | Reglas locales sin red; no sustituye a WCAG |
| `modern-web-guidance` (Chrome)[^mwg] | Condicional | Aporta CSS y HTML nativos, pero cada uso ejecuta `npx -y …@latest`: solo con versión fijada y código leído |
| Playwright con `@playwright/test` | Adoptar para verificar en navegador | Perfil aislado y `localhost`; evita duplicar con Playwright CLI[^pwcli], que arrastra una versión alfa |
| Claude in Chrome[^chrome] | Evaluar aparte | Usa el Chrome real con sus sesiones iniciadas |
| Ponytail[^pony] | Condicional, tras una prueba A/B propia | El autor anuncia −26 % de coste; una prueba independiente dio −10 % sin diferencia de calidad; instala ≈60 KB de hooks sin auditar |
| ub-mode | Solo ideas (cambio mínimo, TDD, causa raíz) | Incluye «push a la rama principal», contrario a las reglas |
| taste-skill, unslop, awesome-design-md | No adoptar | Hook `Stop` que ejecuta código del repo, red, estética sin accesibilidad, imitación de marcas ajenas |
| rtk, ccusage, EGM, `claude-security` | No adoptar | Binario y hook de terceros con ahorro sin verificar; duplica `/usage`; muchos subagentes por revisión; coste alto |

## Riesgo de skills, plugins y MCP de terceros

- Una skill es texto que el agente obedece con tus permisos; un plugin puede ejecutar código con tus privilegios (hooks, servidores MCP y LSP, `bin/` en el `PATH`), y eso corre **fuera del sandbox**[^plugsec].
- Un servidor MCP que trae contenido externo expone a inyección de instrucciones; un `.mcp.json` del repo se carga **sin preguntar** en modo no interactivo y en sesiones en la nube[^plugsec].
- Cifras de origen (dos preprints, dependen de la definición): 157 skills maliciosas confirmadas entre 98.380 de registros comunitarios; en otro análisis, el 26 % de 31.132 tenía alguna vulnerabilidad, y las que traen scripts, el doble.
- En marzo de 2026 se reescribieron 76 de 77 etiquetas de una acción de GitHub muy usada con un ladrón de credenciales[^trivy]: por eso las acciones se fijan a SHA completo ([ADR 0008](/decisions/0008-testing-and-ci.md)).

Auditoría antes de instalar nada de terceros (procedimiento propuesto en origen):

1. Origen: marketplace oficial o commit fijado. Las estrellas no cuentan.
2. Leer `hooks/`, `.mcp.json`, `bin/` y cada script; `claude plugin details <nombre>` da el inventario y el coste fijo de contexto.
3. En cada `SKILL.md`, buscar: órdenes de ocultar acciones al usuario, descargas, `curl | sh`, lectura de `~/.ssh` o `.env`, URL externas.
4. Versión o SHA fijados, sin autoactualización, ámbito de proyecto y no de usuario; desinstalar lo que no se use.
5. Primera prueba en un directorio vacío, sin credenciales, dentro de un contenedor `podman` rootless.
6. Registrar la decisión en una ADR.

# Implicaciones para el portfolio

- Lo adoptado está en [ADR 0001](/decisions/0001-digital-brain-and-agent-rules.md) y [ADR 0002](/decisions/0002-model-routing-and-token-economy.md).
- Aquí, a diferencia del proyecto de origen, **sí hay código**: los hooks de formato y lint y el plugin LSP pasan de «al empezar el código» a «ahora», en el paso 2 del [plan](/product/roadmap.md).
- El repo es público y sin datos sensibles: las revisiones que envían código a un modelo no tienen la restricción de origen.

# Sin resolver

- Si la búsqueda de herramientas y el LSP ahorran tokens de verdad: medir con `/usage` en dos pasos reales del plan.
- Existencia y estado de un plugin LSP oficial para Vue (el de origen citaba `typescript-lsp` y `gopls-lsp`).
- Las URL exactas de la sección de seguridad de plugins y del aviso de Trivy no se copiaron en el traslado: localizar antes de citar.
- Licencia de `frontend-design` y de `agent-skills` (no leídas en origen).

[^costs]: Claude Code, costes.
[^skills]: Claude Code, skills.
[^hooks]: Claude Code, hooks.
[^styles]: Claude Code, estilos de salida.
[^lsp]: Claude Code, LSP.
[^commands]: Claude Code, comandos.
[^advisor]: Claude Code, advisor.
[^chrome]: Claude Code, Chrome.
[^fd]: Anthropic, frontend-design.
[^vercel]: Vercel, web-design-guidelines.
[^mwg]: Chrome, Modern Web Guidance.
[^pwcli]: Playwright CLI.
[^pony]: Ponytail.
[^plugsec]: Claude Code, plugins.
[^trivy]: Trivy, aviso.
