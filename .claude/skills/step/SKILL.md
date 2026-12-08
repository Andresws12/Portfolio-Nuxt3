---
name: step
description: Ejecuta un paso del plan de modernización del portfolio (brain/product/roadmap.md) de principio a fin, con verificación y cierre de sesión. Uso - /step <número>
argument-hint: <número de paso>
---

Ejecuta el paso $ARGUMENTS del plan.

1. Lee la sección de ese paso en `brain/product/roadmap.md` y solo las ADR que cita. No leas el resto del cerebro.
2. Comprueba los bloqueos: si el paso anterior no está «hecho», si depende de una pregunta sin resolver de `brain/product/open-questions.md`, o si una ADR citada sigue en `draft`, para y pregúntaselo al usuario en un solo mensaje con tu recomendación.
3. `git status`: no toques cambios que no sean tuyos.
4. Propón en pocas líneas qué ficheros vas a crear, cambiar y borrar. Si el paso es grande, divídelo en commits lógicos.
5. Las guías de migración y cualquier lectura web van al subagente `researcher`, no a esta sesión.
6. Implementa solo lo que pide el paso. Lo que encuentres fuera de alcance se anota en la bitácora, no se arregla.
7. Verifica con el comando «Verificar» del paso y con `brain/process/definition-of-done.md`. Pega la salida relevante. Lo que no hayas podido verificar (lector de pantalla, despliegue) dilo explícitamente.
8. Marca el estado del paso en la tabla del plan y anota en la auditoría los hallazgos cerrados o desmentidos. Usa el subagente `brain-keeper` para índices, log y validador.
9. Crea la entrada de bitácora (`node tools/bitacora-new.mjs …`) con «Siguiente» apuntando al próximo paso.
10. Termina con: qué quedó hecho, qué no se verificó y qué debe revisar el usuario. No hagas commit ni push salvo que lo pida.
