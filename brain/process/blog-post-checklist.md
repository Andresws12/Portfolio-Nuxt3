---
type: Process
title: Flujo y lista de un post del blog
description: Pasos para convertir un tema del usuario en un post publicado, con la lista de SEO que cumple cada post y los comandos que lo comprueban.
tags: [blog, seo, contenido, reglas]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-18T19:10:00Z }
---

Decisión y porqué: [ADR 0009](/decisions/0009-blog.md). Voz: [guía de voz](/process/blog-voice.md).

# Flujo

1. El usuario da el tema, con lo que quiera contar. Si faltan hechos, opinión o desenlace, **se le pregunta**; no se rellena.
2. Leer la guía de voz entera, incluidas las correcciones.
3. Elegir la búsqueda a la que responde el post (una intención, en palabras de quien busca) y comprobar que ningún post existente la cubre ya.
4. Crear `content/blog/<id>/es.md` (el `id` es un nombre corto en inglés). Escribir primero el español.
5. Traducir a `en.md`, con título, descripción y slug propios en inglés.
6. `pnpm check && pnpm generate && pnpm test:html`. Para verlo: `pnpm shots --routes /blog/<slug>/ --widths 390,1280 --themes dark`.
7. Enseñar el borrador al usuario. Sus correcciones de estilo se anotan en la guía de voz en la misma sesión.
8. Commit y push solo cuando él lo pida.

# Cabecera

```
---
title: 10 a 60 caracteres
description: 70 a 155 caracteres
slug: palabras-en-minusculas-sin-tildes
date: AAAA-MM-DD
updated: AAAA-MM-DD (solo si cambia el contenido de forma apreciable)
tags: de una a cuatro, separadas por comas
---
```

# Lista de SEO de cada post

| Punto | Criterio |
|---|---|
| Título | Lleva las palabras de la búsqueda cerca del principio; promete algo concreto; distinto de cualquier otro título del sitio |
| Descripción | Resume qué se lleva el lector; no repite el título; distinta en cada post |
| Slug | De tres a siete palabras con las de la búsqueda; en el idioma del post; **no se cambia una vez publicado** (si hay que cambiarlo, redirección 301) |
| Primer párrafo | Responde a la búsqueda o deja claro qué responde el post; sin introducción |
| Encabezados | `##` para secciones y `###` debajo, sin saltos; descriptivos |
| Enlaces internos | Al menos uno a otra página del sitio cuando venga a cuento (un trabajo, otro post, el CV) |
| Enlaces externos | A la fuente primaria de cada cifra o afirmación ajena; texto del enlace descriptivo, nunca «aquí» |
| Datos | Cifras con su fecha; nada sin verificar |
| Extensión | La que pida el tema; sin relleno para llegar a un número |
| Fechas | `date` no se toca; `updated` solo con cambios reales de contenido |
| Idiomas | `es.md` y `en.md` con el mismo contenido y la misma estructura de encabezados |

# Lo que comprueba la máquina

- El build rechaza: longitudes fuera de rango, slug o fechas mal formados, un `#` en el cuerpo, imágenes (pendiente, Q13) y un idioma que no sea `es` o `en`.
- `tests/html/site.test.ts`: un `h1`, canonical, `hreflang` recíproco, título y descripción únicos, Open Graph, enlaces vivos.
- `tests/html/blog.test.ts`: `BlogPosting` con fechas y autor, `article:*`, enlace desde portada, listado y RSS, slug propio por idioma.
- `pnpm test:e2e`: axe en los tres temas, teclado y reflow a 320 px. `pnpm perf:budget /blog/<slug>/`: rendimiento.

# Después de publicar

Pedir la indexación de las dos URL en Search Console y, si el post sustituye a otro, redirigir el antiguo.
