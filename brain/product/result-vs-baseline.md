---
type: Audit
title: Resultado frente a la línea base
description: Qué cambió entre el punto de partida (2026-12-08) y el cierre de los diez pasos, medido en producción, y qué no se ha medido
tags: [linea-base, rendimiento, a11y, seo]
status: draft
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T16:30:00Z }
---

# Cómo se midió

Línea base: [baseline](/product/baseline.md), servidor Node local, Lighthouse 13.7.0 móvil y axe-core 4.14.1. Cierre: producción en `https://andres-hernandez.com` (Cloudflare Pages, 2026-12-08) con las mismas herramientas, más 64 pruebas e2e y 73 del HTML generado en CI.

# Comparación

| Medida | Línea base | Cierre |
|---|---|---|
| Lighthouse móvil (rend./acc./prác./SEO) | 90/95/96/100 en `/`; 85/95/96/100 en `/en-US`; 98/97/96/100 en el trabajo | 100/100/100/100 en las 10 páginas medidas |
| LCP | 2,7 s (`/`), 2,2 s (`/en-US`), 1,1 s (trabajo) | 1,7 s (`/`), 1,8 s (`/en/`), 0,8 a 0,9 s (trabajos) |
| CLS | 0,153 / 0,273 / 0,091 | 0 |
| TBT | 30 a 60 ms | 0 a 60 ms |
| axe (WCAG 2.0 a 2.2 AA) | 2 violaciones en home (contraste, `role-img-alt`) | 0, en claro, oscuro y multicolor |
| URL y salida | SSR con servidor Node; 3 rutas probadas | Sitio estático de 10 páginas (es/en), 301 desde las URL antiguas |
| JS cliente | 333 946 B (116 346 B gzip) | 351 206 B (124 525 B gzip) |
| CSS cliente | 16 762 B (3 622 B gzip) | 6 099 B (1 695 B gzip) |
| Cabeceras | Sin CSP ni cabeceras de seguridad | CSP por hash, HSTS, `X-Frame-Options`, `Permissions-Policy`, COOP |
| Pruebas | Cypress sin ejecutar, un fichero | 81 unitarias y de HTML + 64 e2e, CI en GitHub Actions |

# Lo que empeoró o no mejoró

- El JS creció un 5 %: i18n completo, JSON-LD y la nueva estructura. Se probó `i18n.bundle` con `runtimeOnly` y `dropMessageCompiler` (−16 KB, −4,6 KB gzip): provoca desajustes de hidratación, así que se descartó (P7 de la [auditoría de rendimiento](/product/audit-performance-prod.md)).
- Tras revisar un informe de PageSpeed (2026-12-08, 100/100/100/100) quedaban dos avisos propios y uno ajeno: JS sin usar en el chunk de entrada (38 KiB, de Vue/router/i18n), la foto de la home servida a 440 px para mostrarse a 175 px (corregido: `sizes` retirado, 175 px y 350 px para 2×; LCP local 1,8 → 1,4 s) y el `beacon.min.js` de Cloudflare Web Analytics (caché y JS antiguo, 4 y 10 KiB; se elimina desactivando Web Analytics en Cloudflare).

# No medido

Lector de pantalla, foco tras navegar, Search Console, resultados enriquecidos de Google y navegadores distintos de Chrome.
