---
type: ADR
title: 0004 Estructura del código y modelo de contenido
description: Estructura app/ de Nuxt 4 con carpetas por funcionalidad, contenido de trabajos como datos tipados en un solo sitio, una ruta dinámica, props planas y ficheros de 150 líneas como máximo.
tags: [arquitectura, frontend, estructura, contenido]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
---

# Contexto

Hoy añadir un trabajo toca cinco ficheros y una tecnología, cuatro (hallazgos C1 a C6 de la [auditoría](/product/audit-code.md)). La lógica de fechas está duplicada y el contenido vive repartido entre una store de Pinia, cuatro páginas casi iguales y los locales. Reglas de estructura trasladadas de [estructura y fronteras](/research/structure-supply-chain-ci.md), adaptadas a las convenciones de Nuxt 4 ([ecosistema](/research/nuxt-ecosystem-2026-12.md)).

# Decisión

1. **Carpetas** (nombres en inglés; propuesta, se confirma al migrar):

| Carpeta | Contenido |
|---|---|
| `app/pages/` | **Rutas finas**: componen funcionalidades y declaran el SEO de la página. Sin lógica |
| `app/features/profile/` | Presentación personal y contacto |
| `app/features/experience/` | Lista y detalle de trabajos: componentes y composables propios |
| `app/components/ui/` | Piezas sin lógica de negocio (enlace-botón, tarjeta, icono, skip link) |
| `app/composables/`, `app/utils/` | Compartido de verdad: SEO de página, fechas |
| `app/assets/styles/` | Tokens y base ([ADR 0007](/decisions/0007-design-tokens-and-motion.md)) |
| `shared/types/`, `shared/utils/` | Tipos y funciones puras, sin Vue (autoimportadas por Nuxt 4) |
| `content/` o `app/data/` | Datos de trabajos y tecnologías (punto 3) |
| `i18n/locales/` | Mensajes |

2. **Flujo de importación:** `shared` ← `features` ← `pages`. Una funcionalidad no importa de otra; lo que dos comparten sube a `components/ui` o `shared`. Cómo se comprueba en CI está abierto (Q4): los autoimports de Nuxt no son sentencias `import`.
3. **Contenido en un solo sitio, tipado:** una lista `works` (id, slug por idioma, fechas ISO, `technologies: TechId[]`, logo con sus dimensiones, claves de texto) y un catálogo `technologies` (id, nombre, icono). Añadir un trabajo o una tecnología = **un fichero**. Los textos largos siguen en los locales, por clave derivada del id. Datos TypeScript frente a Nuxt Content: Q5.
4. **Una ruta dinámica** `pages/…/[slug].vue` sustituye a las cuatro páginas; el prerender genera una por trabajo e idioma. Slug desconocido → 404 real.
5. **Sin store:** un composable (`useWorks()`) devuelve los datos ya resueltos al idioma activo como `computed`. Pinia se retira.
6. **Componentes:** props planas y tipadas con `defineProps<{…}>()`; sin prop `args`, sin `toRefs` sobre objetos, sin valores por defecto vacíos que oculten datos que faltan. Las tecnologías se pintan con un `v-for` sobre el catálogo.
7. **Fechas en un módulo único** (`shared/utils/dates`): duración en meses de calendario y formato con `Intl.DateTimeFormat` y `Intl.PluralRules`/mensajes con plural, siempre con `locale` explícito. La fecha «hoy» de un trabajo en curso se fija **en el build** (el sitio es estático) para que servidor y cliente pinten lo mismo; el sitio se reconstruye de forma periódica (ver [ADR 0008](/decisions/0008-testing-and-ci.md)).
8. **Navegación solo con `<NuxtLink>`** (o `<a>`): nunca un botón con `router.push`.
9. **Tamaño:** ficheros de 150 líneas como máximo, salvo generados. Sin ficheros barril.
10. **Sin código muerto:** lo que no se usa se borra (git lo conserva); nada de bloques comentados ni `<script>`/`<style>` vacíos.
11. **Autoimports:** se usan los de Nuxt para componentes y composables; no se mezclan con imports explícitos del mismo símbolo.

# Alternativas

| Opción | Por qué no |
|---|---|
| Carpetas por tipo (`components/common`, `components/home`), como hoy | No dice qué hace el sitio y no pone fronteras |
| Feature-Sliced Design completo | Seis capas para cinco páginas |
| *Layers* de Nuxt por funcionalidad | Aislamiento real, pero mucha ceremonia para dos funcionalidades; queda como salida si crece (Q4) |
| Mantener Pinia | Estado global para una lista constante |
| Una página `.vue` por trabajo | Es la duplicación actual |

# Consecuencias

- Ganamos: un trabajo nuevo es un fichero de datos más sus textos; un agente sabe dónde tocar sin explorar.
- Pagamos: las rutas finas son algo de código de composición, y «features» en un sitio tan pequeño es estructura por adelantado: se acepta porque el sitio es también una muestra de cómo se organiza un frontend que escala.
- La fecha fijada en el build exige reconstruir de vez en cuando para que «4 años 2 meses» no se quede viejo.
- Sin resolver: Q4 (fronteras), Q5 (Nuxt Content), nombres finales de carpeta.
