---
type: Journal
title: CV nuevo y textos de Staff Frontend Engineer
description: Los PDF del CV se generan desde HTML y el portfolio refleja el rol y el trabajo actuales en Iskaypet
tags: [contenido, seo, frontend]
generated: { by: claude-code/fable-5.2, at: 2026-12-08T20:31:23Z }
---

# Hecho

- CV: los HTML que aportó el usuario (versión «Staff Frontend Engineer», es/en) son la fuente en `cv/`, sin modificar; `pnpm cv` (`tools/build-cv.mjs`) imprime con Chrome los PDF de `public/`, con las mismas URL. Resultado: PDF etiquetado, A4, 3 páginas, una columna, fuentes incrustadas, 87 KB (antes 1,9 MB). Cierra RS8 de la [auditoría posterior al rediseño](/product/audit-post-redesign.md).
- Página `/cv/` (y `/en/cv/`): el currículum como HTML indexable, leído de la misma fuente que el PDF, con enlace desde el pie y botón de descarga. No muestra el teléfono (sí está en el PDF).
- El enlace de descarga guarda el fichero con un nombre legible (`Andres_Hernandez_CV_ES.pdf` / `_EN.pdf`).
- Textos es/en: rol «Staff Frontend Engineer», presentación de dos frases en la portada (RS2), título y descripción de la portada, página de Iskaypet reescrita con once apartados tomados del CV, y roles de CloudAPPI, Star y Pantallazo Azul alineados con el CV.
- Datos: Next.js entra en el catálogo de tecnologías (icono con aro blanco para que se vea en los temas oscuros) y `knowsAbout` del `Person` se amplía con las competencias del CV.
- Verificado: `pnpm check`, 87 pruebas del HTML, 75 e2e y contraste en verde. Lighthouse móvil en local simulado: portada 0,97 / 1 / 1 / 1, LCP 2,63 s, CLS 0; `/cv/` 1 / 1 / 1 / 1, LCP 0,78 s.

# Decisiones

- El usuario fija que los currículums no se modifican: la web se adapta a ellos. Los estilos de impresión (márgenes en cada página, cortes) los añade la herramienta al imprimir, no la fuente.
- El PDF se genera fuera del build y se commitea: el build de despliegue no tiene navegador.
- El texto del CV vive en `cv/`, no en `locales/`: una sola fuente por idioma para la página y el PDF. Es la única excepción a «ningún texto visible fuera de `locales/`».
- `/cv/` pinta el documento con una función de render y no con `v-html`: con `v-html` la hidratación de Vue 3.5 reescribe el mismo HTML (el compilador lo marca como propiedad dinámica) y el repintado daba un LCP de 3,6 s en laboratorio.
- Del material de análisis del usuario solo se publica lo que ya dice el CV; nada de nombres de terceros, repositorios ni detalles internos.
- Los títulos de la portada llevan «en Málaga» / «in Málaga» porque el rol es idéntico en los dos idiomas y la prueba exige títulos únicos.
- El usuario confirma que la portada sigue diciendo 8 años (desde agosto de 2018), aunque el CV diga «más de 7».

# Siguiente

- Imagen social (`og-image.jpg`): aún dice «Front-end Developer».
- Medir la portada y `/cv/` en producción tras el despliegue.
- Lote 2 restante: RS3, RA6 y RS9; fase D del rediseño.

# Bloqueos y preguntas

- El LCP local de la portada (2,55 a 2,63 s) supera el guardarraíl de 2,5 s. Medido en esta sesión, era 2,55 s también sin el párrafo de presentación; en producción se midió 2,1 s antes de este cambio.
- La tarjeta de Iskaypet muestra el rol actual con el periodo completo (desde 2021); el CV lo separa en tres etapas. Pendiente de que el usuario diga si se parte.
