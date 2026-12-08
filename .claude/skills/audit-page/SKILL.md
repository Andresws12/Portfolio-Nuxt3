---
name: audit-page
description: Revisa una página o componente del portfolio contra la definición de hecho (SEO, accesibilidad WCAG 2.2 AA, i18n, tokens, rendimiento) y devuelve hallazgos priorizados sin modificar código. Uso - /audit-page <ruta o fichero>
argument-hint: <ruta del sitio o fichero .vue>
---

Audita: $ARGUMENTS

1. Lee `brain/process/definition-of-done.md` y la checklist de `brain/research/accessibility-wcag-22.md`. No leas más cerebro salvo que un punto lo exija.
2. Lee el fichero y los componentes que usa. Si existe build (`.output/public`), revisa también el HTML generado de esa ruta en los dos idiomas: `<title>`, descripción, canonical, `hreflang`, Open Graph, JSON-LD, un solo `<h1>`, orden de encabezados, landmarks, enlaces.
3. Recorre la definición de hecho punto por punto. Para cada incumplimiento: criterio (WCAG o ADR), fichero y línea, por qué importa y arreglo propuesto en una línea.
4. Separa lo comprobado leyendo código de lo que necesita navegador o lector de pantalla; esto último va en una lista «por comprobar a mano», no se da por bueno.
5. No modifiques nada. Devuelve una tabla ordenada por severidad (A bloquea, M degrada, B limpieza) y, si procede, a qué paso del plan corresponde.
