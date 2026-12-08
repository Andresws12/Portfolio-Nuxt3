---
type: Process
title: Convenciones del cerebro
description: Reglas de escritura OKF, tipos, frontmatter, veracidad y economía de tokens para humanos y agentes.
tags: [okf, reglas]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
---

# Formato

`brain/` es un bundle [OKF v0.2](https://raw.githubusercontent.com/GoogleCloudPlatform/knowledge-catalog/main/okf/SPEC.md). Lo que sigue son reglas propias, más estrictas que la spec; las valida `node tools/okf-lint.mjs`.

# Frontmatter

Obligatorios: `type`, `title`, `description` (una frase, ≤200 caracteres: es lo que aparece en los índices), `status`, `generated`.
Opcionales: `tags`, `sources`, `verified`, `stale_after`.

| Campo | Regla |
|---|---|
| `status` | `draft` (propuesto / sin validar), `stable` (validado por el usuario), `deprecated` (sustituido) |
| `generated` | `{ by: <actor>, at: <ISO 8601 UTC> }`; se actualiza en cada cambio significativo |
| `verified` | `{ by: human:andres, at: … }`; solo lo añade el usuario o un agente por orden expresa suya |
| `sources` | lista de `{ id, resource, title }`; obligatorio en `Research` |
| `stale_after` | en investigación que caduca (versiones, soporte de navegadores, prácticas de SEO) |

Actores: `human:andres`, `claude-code/<modelo>`, `antigravity/<modelo>`.

# Tipos (vocabulario cerrado)

| `type` | Carpeta | Contenido |
|---|---|---|
| `Vision`, `Audit`, `Plan`, `Question` | `/product` | Objetivo del sitio, auditoría del estado actual, plan y preguntas abiertas |
| `Research` | `/research` | Hallazgos con fuentes |
| `ADR` | `/decisions` | Decisión y su porqué |
| `Process`, `Template` | `/process` | Reglas, definición de hecho y plantillas |
| `Journal` | `/bitacora` | Entrada de bitácora: una sesión de trabajo |

Un tipo nuevo requiere añadirlo aquí y en `tools/okf-lint.mjs`.

# Estructura

- Un concepto por fichero; nombre en `kebab-case.md`. ADR: `NNNN-slug.md`.
- Toda carpeta tiene `index.md` (sin frontmatter) que lista todos sus conceptos y subcarpetas: `* [Título](fichero.md) - descripción`.
- `log.md` solo en la raíz: una línea por cambio relevante, bajo `## YYYY-MM-DD`, lo más reciente arriba.
- Enlaces entre conceptos desde la raíz del bundle: `[Plan](/product/roadmap.md)`. En los `index.md`, relativos.
- Preguntas: se citan como `Q<n>` y deben existir en [preguntas abiertas](/product/open-questions.md) con el formato `- Q<n>. texto`. Al resolverse, la línea empieza por `Resuelta` y el validador avisa en cada concepto que aún la cite.
- Citas: nota al pie con el `id` de la fuente (`[^nuxt]`).

# Economía de tokens

- Máximo 150 líneas por concepto. Si crece, se divide y se enlaza.
- Tablas y listas antes que prosa. Sin introducciones, sin resúmenes finales, sin repetir el título.
- Cada dato vive en un solo sitio; el resto enlaza.
- No se guarda aquí lo que el código o git ya registran.
- Los índices deben bastar para decidir qué abrir: cuida `description`.
- `AGENTS.md` se carga en cada sesión: objetivo ≤60 líneas. Lo que no aplique a toda tarea baja a `/process`.

# Veracidad

Cada afirmación técnica lleva una de estas marcas, explícita o por contexto:

| Marca | Significa |
|---|---|
| verificado | Comprobado en fuente primaria (registro npm, documentación oficial, norma) en la fecha indicada |
| trasladado | Viene de investigación hecha para otro proyecto (React); el principio aplica, el detalle hay que comprobarlo en Nuxt |
| propuesta | Deducción o recomendación del agente, sin fuente que la imponga |
| sin verificar | No comprobado; no se usa para decidir |

- Versiones y soporte de navegadores caducan: llevan fecha y `stale_after`.
- Duda → [preguntas abiertas](/product/open-questions.md).
- Nada de datos personales de terceros ni contenido de proyectos privados.

# Bitácora

| Registro | Responde a | Contiene |
|---|---|---|
| `git log` | Qué ficheros cambiaron y cuándo | Commits |
| [`log.md`](/log.md) | Qué conceptos del cerebro cambiaron | Una línea por cambio |
| [Bitácora](/bitacora/index.md) | Qué se hizo, por qué y qué sigue | Una entrada por sesión |

- Una entrada por sesión en `/bitacora/AAAA-MM/AAAA-MM-DD-slug.md`, creada con `node tools/bitacora-new.mjs`.
- Secciones fijas: Hecho, Decisiones, Siguiente, Bloqueos y preguntas. Máximo 40 líneas. Sin listas de ficheros ni de commits.
- Es registro histórico: no se edita después, no lleva `status`.
- Áreas: contenido, diseno, frontend, seo, a11y, ci, ia, proceso.
