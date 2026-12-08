---
type: Journal
title: Despliegue del rediseño y auditoría de producción
description: Rediseño subido a main y desplegado; auditoría de SEO, accesibilidad, CSS y rendimiento sobre producción con lotes de trabajo.
tags: [seo, a11y, frontend]
generated: { by: claude-code/fable-5.2, at: 2026-12-08T18:41:29Z }
---

# Hecho

- A petición del usuario: logos sin filtro, iconos sin placa blanca, enlace «Volver» en las páginas de empresa y botón «Descargar CV (PDF)» en lugar del icono del CV.
- `redesign` subida a `main` (avance rápido, `922a22f`); CI en verde y producción sirviendo la versión nueva.
- Analizados cuatro ficheros aportados por el usuario (informe accessScan, Project Wallace, HAR y un JSON de Lighthouse) y medida producción con Lighthouse móvil: portada 0,99 / 1 / 1 / 1, LCP 2,1 s, CLS 0.
- Todo documentado en la [auditoría tras el rediseño](/product/audit-post-redesign.md): hallazgos RS, RA, RC y RP, veredicto de cada uno y tres lotes de trabajo.
- Lote 1 de la auditoría aplicado en local (ver su tabla de estado); los PDF del CV no se comprimen porque la herramienta disponible les quita el etiquetado.
- Lote 1 en producción (`9cb0ed1`) y lote 3 investigado: duplicación de CSS = artefacto de medida, avisos de `main` no reproducidos, composición del JS medida.

# Decisiones

- Guardarraíl para lo que venga: Lighthouse móvil a 1 en accesibilidad, buenas prácticas y SEO, rendimiento ≥ 0,97, LCP < 2,5 s y CLS 0.
- El «no conforme» de accessScan no se toma literal: de 43 incidencias, 36 son una sola causa (aparición por scroll con opacidad) y varias son falsos positivos.

# Siguiente

- Lote 2 cuando el usuario dé el enfoque del texto y decida sobre los logos; valorar el recorte de i18n (RP1) tras leer su documentación.
- Fase D del [plan del rediseño](/product/redesign-plan.md): ADR de cierre y comparación con la línea base.

# Bloqueos y preguntas

- El presupuesto de Lighthouse falló una vez en el CI (portada 0,92) y pasó al repetirlo (0,98) sin cambios: ruido del runner, a vigilar.
- El JSON de Lighthouse aportado analizó la página del visor, no el sitio.
- Pendiente del usuario: enfoque del texto de presentación (RS2), logos en temas oscuros (RA6) y bots de IA (Q6).
- Sin datos de Search Console ni de usuarios reales.
