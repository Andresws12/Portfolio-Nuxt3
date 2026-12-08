---
name: adr
description: Redacta una ADR del portfolio (decisión de arquitectura, stack o proceso) en brain/decisions/. Uso - /adr <decisión a tomar>
argument-hint: <decisión>
---

Redacta una ADR sobre: $ARGUMENTS

1. Lee `brain/decisions/index.md` y `brain/process/templates/adr.md`. Abre solo las ADR y los conceptos `Research` que afecten a esta decisión; mira su `stale_after`.
2. Si es una decisión difícil de revertir, consulta al advisor antes de fijar la recomendación.
3. Compara al menos dos alternativas reales, con su coste. Si falta investigación para decidir, dilo y propón `/research` en vez de decidir a ciegas.
4. Indica el origen de cada elección: verificado (con fecha), trasladado, propuesta o sin verificar.
5. Crea `brain/decisions/NNNN-slug.md` con el siguiente número libre, `status: draft`. Si sustituye a otra, enlázala; la antigua pasa a `deprecated` solo cuando el usuario acepte la nueva.
6. Actualiza `brain/decisions/index.md` y `brain/log.md`; ejecuta `node tools/okf-lint.mjs`.
7. Termina con la decisión en una frase, la alternativa principal descartada y lo que cuesta.
