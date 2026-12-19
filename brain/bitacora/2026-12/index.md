# Bitácora 2026-12

* [Dependencias al día y PR de Dependabot cerradas](2026-12-19-dependencias.md) - Catorce subidas menores y de parche, pnpm 12.30.1, y prueba fallida de Sass 2 y TypeScript 7
* [Blog: posts en Markdown, SEO de artículo y guía de voz](2026-12-18-blog.md) - Sección de blog bilingüe con módulo propio de Markdown, primer post en borrador, ADR 0009 y guía de voz
* [Fluidez del cambio de tema en móvil y dateModified](2026-12-13-theme-mobile-datemodified.md) - Sin desenfoque en pantallas táctiles, revelado sin escala y dateModified con hora y zona
* [CV nuevo y textos de Staff Frontend Engineer](2026-12-08-cv-y-textos-staff.md) - Los PDF del CV se generan desde HTML y el portfolio refleja el rol y el trabajo actuales en Iskaypet
* [Despliegue del rediseño y auditoría de producción](2026-12-08-despliegue-y-auditoria.md) - Rediseño subido a main y desplegado; auditoría de SEO, accesibilidad, CSS y rendimiento sobre producción con lotes de trabajo.
* [Rediseño: fase C (componentes y páginas)](2026-12-08-rediseno-fase-c.md) - Tema inicial por preferencia del sistema, cabecera, pie, hero con escenario, tiles de experiencia y proyectos, detalle y movimiento; verificación completa en verde.
* [Rediseño: fase B (tokens y fuentes)](2026-12-08-fase-b-fundamentos.md) - Tokens y fuentes del rediseño en la app sobre los componentes antiguos; línea base verde y contraste medido
* [Traspaso a la iteración visual](2026-12-08-traspaso-visual.md) - Documento de estado, inventario y límites para empezar el rediseño de la interfaz
* [Paso 10: documentación y cierre](2026-12-08-paso10-cierre.md) - README real, comparación con la línea base, notas de aplicación en las ADR y verificación desde un clon limpio
* [Paso 9: Playwright, CI y presupuesto de rendimiento](2026-12-08-paso9-pruebas-ci.md) - e2e con axe por ruta y tema, servidor que imita Cloudflare Pages, CI nuevo, Dependabot, presupuesto de Lighthouse y ayudas para la IA
* [Paso 8: rendimiento, caché y cabeceras de seguridad](2026-12-08-paso8-rendimiento.md) - CSP por hash generada en el build, cabeceras de seguridad, LCP con prioridad, hidratación diferida y validación en producción
* [Paso 7: tokens, foco visible, movimiento y contraste](2026-12-08-paso7-tokens.md) - tokens.css, regla estricta de Stylelint, foco, reduced-motion, contraste AA en tres temas y reflujo a 320 px
* [Paso 6: SEO con composable, grafo schema.org y prueba del HTML](2026-12-08-paso6-seo.md) - usePageSeo, Open Graph con imagen, JSON-LD coherente, rel=me y 80 pruebas incluida la del HTML generado
* [Paso 5: internacionalización real y redirecciones](2026-12-08-paso5-i18n.md) - es en /, en en /en/, selector como enlace, 301 desde las URL antiguas y prueba de claves
* [Paso 4: contenido tipado, ruta dinámica y layout semántico](2026-12-08-paso4-estructura.md) - Datos de trabajos en un fichero, ruta única, fechas con pruebas, Pinia retirada, layout con skip link y enlaces reales
* [Paso 3: limpieza de código muerto e imports](2026-12-08-paso3-limpieza.md) - Modelos muertos, claves de locale sin uso e imports redundantes borrados; componentes autoimportados sin prefijo de ruta
* [Despliegue en Cloudflare Pages: 500 con SSR y arreglo con generate](2026-12-08-despliegue-pages.md) - El primer despliegue de main dio 500 en todas las páginas; con pnpm generate el sitio vuelve a servirse.
* [Paso 2: plataforma y cadena de calidad](2026-12-08-paso2-plataforma.md) - Node 22.23.4, pnpm 12, Nuxt 4.7.1 y módulos, ESLint 10, Stylelint 18, tipos con TS 6.0.3; pnpm check en verde.
* [Cambio de base a origin/main y línea base rehecha](2026-12-08-base-origin-main.md) - La remota tiene otra historia ya migrada a Nuxt 4; rama modernize-v2 y medidas nuevas.
* [Paso 1 parcial: línea base y rama modernize](2026-12-08-paso1-linea-base.md) - Commit del estado previo, rama modernize, build verificado y HTML medido; faltan Lighthouse y axe.
* [Preparación de la modernización: cerebro, auditoría, ADR y plan](2026-12-08-preparacion-modernizacion.md) - Se crea el cerebro digital del portfolio con auditoría del código, ocho ADR en borrador, investigación con fuentes y un plan de diez pasos; no se toca código de la app.
