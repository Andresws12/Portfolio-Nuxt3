---
type: Audit
title: Auditoría tras el rediseño — SEO, accesibilidad, CSS y rendimiento
description: Hallazgos RS, RA, RC y RP sobre producción a 2026-12-08 (accessScan, Project Wallace, HAR y Lighthouse), qué es real y qué falso positivo, y lotes de trabajo ordenados.
tags: [seo, a11y, css, frontend, calidad]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T19:10:00Z }
stale_after: 2027-03-08
---

# Alcance y fuentes

Producción (`https://andres-hernandez.com`, commit `922a22f`), medida el 2026-12-08. Sustituye como lista de trabajo a [rendimiento en producción](/product/audit-performance-prod.md), que es anterior al rediseño.

| Fuente | Qué es | Fiabilidad |
|---|---|---|
| Informe accessScan (PDF, 73 reglas, portada) | Escáner comercial de accesibilidad: «no conforme», 43 incidencias | Mezcla hallazgos reales con falsos positivos; no sustituye a axe ni a una prueba manual |
| Project Wallace (JSON) | Calidad del CSS servido: complejidad 100, rendimiento 91, mantenibilidad 84 | Fiable en los números; la causa hay que comprobarla |
| HAR de la portada | 38 peticiones, visita repetida (casi todo desde caché) | No sirve para medir pesos de primera visita |
| Lighthouse 13.7 móvil, ejecutado por el agente | Portada: rendimiento 0,99, accesibilidad 1, buenas prácticas 1, SEO 1; LCP 2,1 s, TBT 60 ms, CLS 0. `/works/iskaypet/`: todo 1; LCP 0,8 s | Laboratorio, una ejecución |
| Lectura del HTML generado | Metadatos, JSON-LD, sitemap, cabeceras | Verificado |

El JSON de Lighthouse aportado no vale: analizó la página del visor (`googlechrome.github.io/lighthouse/viewer`), no el sitio. Sin datos de Search Console ni de usuarios reales (CrUX).

# Guardarraíl

Ningún cambio de esta lista se da por bueno si baja alguno de estos valores: Lighthouse móvil con accesibilidad, buenas prácticas y SEO a 1 y rendimiento ≥ 0,97; LCP < 2,5 s; CLS 0; `pnpm test:all`, `pnpm contrast` y `pnpm perf:budget` en verde.

# SEO (RS)

| Id | Hallazgo | Severidad | Arreglo propuesto |
|---|---|---|---|
| RS1 | La descripción de la portada dice «más de 6 años»; la página dice «8 años» | alta | Años calculados en el build, como la tarjeta de cifras |
| RS2 | La portada casi no tiene texto indexable (nombre, rol y listas); no dice qué hace, con qué ni dónde | alta | Presentación de 2–3 frases en es/en (necesita enfoque del usuario) |
| RS3 | `h1` de las páginas de empresa = solo el nombre («Star»); descripciones de ≈100 caracteres | media | `h1` con rol y empresa; descripciones de 140–155 con tecnologías |
| RS4 | `Person` sin ubicación ni idiomas; `knowsAbout` no incluye Next.js ni Nuxt | media | `address`, `knowsLanguage`, ampliar `knowsAbout` |
| RS5 | Misma imagen social en todas las páginas, sin `og:image:alt`, anchura ni altura | baja | Añadir alt y medidas; imagen por empresa, opcional |
| RS6 | Solo `favicon.ico` (16 y 32 px); Google recomienda múltiplos de 48 px (sin verificar a esta fecha) | baja | Icono SVG, `apple-touch-icon`, `theme-color` |
| RS7 | El sitemap lista 33 imágenes por idioma, iconos incluidos, y no lleva `lastmod` | baja | Excluir iconos; `lastmod` con la fecha de build |
| RS8 | Los dos PDF del CV pesan 1,9 MB cada uno | baja | Comprimirlos |
| RS9 | Sin decidir si se permite a los bots de IA y si se publica `llms.txt` | — | Q6 de [preguntas abiertas](/product/open-questions.md) |

Ya correcto: canonical, `hreflang` recíproco, sitemap por idioma, `robots.txt`, 404 real, redirecciones 301, `Person`/`WebSite`/`ProfilePage`/migas, Open Graph y Twitter.

# Accesibilidad (RA)

| Id | Hallazgo (regla de accessScan) | Veredicto | Arreglo propuesto |
|---|---|---|---|
| RA1 | Los enlaces de salto están en un `<nav>`: un landmark de navegación para enlaces secundarios (1 fallo) | real, leve | Quitar el `<nav>`; valorar dejar un solo enlace «Ir al contenido» (hoy son cinco) |
| RA2 | El landmark `main` «no contiene solo contenido propio» / «mal etiquetado» (2 fallos) | sin verificar: el informe no da la causa; axe y Lighthouse no lo detectan | Reproducir con otra herramienta antes de tocar nada |
| RA3 | 36 elementos «ocultos a la vista pero expuestos a tecnologías de apoyo» | real en parte: los tiles con `.reveal` empiezan en `opacity: 0` hasta entrar en pantalla | Aparición por scroll sin opacidad (solo desplazamiento y escala) |
| RA4 | SVG del escenario visible con `aria-hidden` (1 fallo) | falso positivo: es decorativo | Ninguno |
| RA5 | El enlace `mailto:` no avisa de que abre el correo (1 fallo); los dos enlaces al PDF «no avisan» (2 fallos) | buena práctica, no criterio WCAG; los botones ya dicen «(PDF)» | Texto oculto en el enlace de correo; revisar por qué no reconoce «(PDF)» |
| RA6 | Sin filtro ni placa, las partes oscuras de los logos y el icono de GitHub casi no se ven en oscuro y multicolor (hallazgo del agente; los escáneres no miden imágenes) | real: contraste no textual 1.4.11 en el enlace de GitHub | Versiones claras de los logos o filtro solo en temas oscuros (decisión del usuario) |
| RA7 | Los enlaces que abren pestaña nueva no lo anuncian | buena práctica | Texto oculto o icono con nombre accesible |

Sin medir todavía: lector de pantalla real, Firefox y Safari.

# CSS (RC)

| Id | Hallazgo (Project Wallace) | Veredicto | Arreglo propuesto |
|---|---|---|---|
| RC1 | 51 % de declaraciones y 46 % de selectores duplicados (penaliza rendimiento y mantenibilidad) | sin verificar la causa. Hipótesis: el CSS va en línea en el HTML y además en hojas enlazadas `disabled`, y el analizador cuenta las dos copias; el mixin del tema oscuro se emite dos veces a propósito | Analizar solo el CSS en línea; si la duplicación real es baja, documentarlo y cerrar |
| RC2 | Una regla con 73 declaraciones (el bloque `:root` de tokens); el resto, 3,2 de media | asumido: es el fichero de tokens | Ninguno, salvo separar la escena en su propio bloque |
| RC3 | 30,7 KB y 968 líneas de CSS para un sitio de dos plantillas | a revisar junto con RC1 | Medir el CSS real por página tras RC1 |

Ya correcto: especificidad y complejidad de selectores bajas, sin `@import`, sin reglas vacías, 0,4 % de `!important` (solo el bloque de `prefers-reduced-motion`).

# Rendimiento (RP)

| Id | Hallazgo | Fuente | Arreglo propuesto |
|---|---|---|---|
| RP1 | Un único JS de 322 KB (≈100 KB comprimido); 40 KiB sin usar | Lighthouse, HAR | Analizar el contenido del bundle (i18n, `@nuxt/hints`, schema.org en cliente) y recortar o diferir |
| RP2 | `/_i18n/<hash>/es/messages.json` se pide en cliente y no lleva `cache-control` (revalida en cada visita) | HAR | Cabecera inmutable para `/_i18n/*`; comprobar si la petición es evitable |
| RP3 | Logo de Pantallazo servido a 500×192 para 273 px de ancho (16 KiB de más) | Lighthouse | Declarar el tamaño real de los logos |
| RP4 | LCP de la portada: 2,1 s en producción, 2,55 s en local simulado; el elemento es la imagen del personaje | Lighthouse | Depende de RP1; no bajar la calidad de la imagen (medido: no cambia) |
| RP5 | `beacon.min.js` de Cloudflare: caché de 1 día y JS antiguo | Lighthouse | De terceros: no se puede arreglar; solo quitar la analítica |

# Estado

| Lote | Estado (2026-12-08) |
|---|---|
| 1 | Hecho y en producción (`9cb0ed1`): RS1, RS4, RS5, RS6 (iconos desde el retrato; sin SVG), RS7 (sin imágenes y con `lastmod`), RA1 (un solo enlace de salto, sin `<nav>`), RA3, RA5 (correo), RA7, RP2 (solo la caché) y RP3. Medido después: portada 0,98 / 1 / 1 / 1, LCP 2,48 s en local simulado, CLS 0; 81 unitarias, 73 del HTML, 65 e2e y contraste en verde |
| RS8 | Hecho (2026-12-08): los PDF se imprimen desde `cv/<idioma>.html` con `pnpm cv` (Chrome, PDF etiquetado, A4, 3 páginas, fuentes incrustadas); 87 KB cada uno frente a 1,9 MB. El currículum es además una página indexable, `/cv/` |
| 2 | RS2 hecho (2026-12-08) con el enfoque del CV nuevo: presentación de dos frases en la portada, rol «Staff Frontend Engineer» y página de Iskaypet reescrita. Medido en local simulado, dos ejecuciones de cada: sin el párrafo 0,97 y LCP 2,55 s; con el párrafo 0,97 y LCP 2,55 s; CLS 0. El texto no mueve el LCP. Siguen pendientes del usuario RS3, RA6 y RS9; la imagen social aún dice «Front-end Developer» |
| 3 | Investigado (2026-12-08), ver abajo; sin cambios de código |

## Resultado del lote 3

- **RC1, cerrado como artefacto de medida.** Sobre la portada generada: el CSS en línea solo tiene un 31 % de declaraciones y un 10 % de selectores repetidos (lo normal en CSS por componente: `display: flex`, `gap`…); sumando las hojas enlazadas `disabled`, que repiten lo mismo, sale 53 % y 44 %, que es lo que mide Wallace. RC3: el CSS real de la portada son 17 KB en línea.
- **RA2, no reproducido.** axe con las reglas de buenas prácticas (landmarks incluidos) da 0 violaciones en la portada y en una página de empresa; la estructura es `header`, `main`, `footer` como hermanos. Se cierra salvo que otra herramienta dé la causa.
- **RP1, composición del JS de 320 KB (mapa de código, sin comprimir):** Vue 87 KB (27 %), Nuxt 51 KB (16 %), internacionalización 78 KB (25 %: `@nuxtjs/i18n` 24, compilador de mensajes 16,5, `@intlify/core-base` 16, `vue-i18n` 14, compartido 7), `vue-router` 23 KB, `unhead` 22 KB, reglas de ruta 4,4 KB (las redirecciones antiguas viajan al cliente). `@nuxt/hints` y schema.org no están en el cliente.
- **Conclusión de RP1 (propuesta):** dos tercios son la base del framework. Lo recortable sin cambiar de arquitectura es poco: el compilador de mensajes (≈16 KB, ≈5 KB comprimidos) si los mensajes se precompilan, y las redirecciones (4,4 KB) si pasan a `public/_redirects`. Ambas opciones están sin verificar en la documentación de `@nuxtjs/i18n` 10 y de Nitro; con rendimiento 0,98–0,99 la ganancia esperable en LCP es pequeña.

# Lotes de trabajo (propuesta)

1. **Sin decisiones pendientes:** RS1, RS4, RS5, RS6, RS7, RS8, RA1, RA3, RA5, RA7, RP2, RP3.
2. **Necesitan al usuario:** RS2 (enfoque del texto), RS3 (texto), RA6 (logos), RS9 (bots de IA).
3. **Investigación antes de cambiar:** RP1 y RP4, RC1 y RC3, RA2.

Cada lote se cierra con el guardarraíl y una entrada de bitácora.
