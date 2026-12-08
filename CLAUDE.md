@AGENTS.md

<!-- Solo lo específico de Claude Code va debajo; lo común, en AGENTS.md -->
- Actor para `generated.by`: `claude-code/<modelo>` (p. ej. `claude-code/sonnet-5.5`).
- Delegación (ADR 0002): investigación web → subagente `researcher` (`/research`); índices, log y validador → subagente `brain-keeper`.
- Flujos: `/step <n>` ejecuta un paso del plan; `/adr <decisión>` redacta una ADR; `/audit-page <ruta>` revisa una página contra la definición de hecho.
- Al compactar, conserva: paso del plan en curso, ficheros tocados, decisiones del usuario y preguntas pendientes.
