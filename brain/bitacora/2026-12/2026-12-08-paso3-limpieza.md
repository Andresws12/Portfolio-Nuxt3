---
type: Journal
title: Paso 3: limpieza de código muerto e imports
description: Modelos muertos, claves de locale sin uso e imports redundantes borrados; componentes autoimportados sin prefijo de ruta
tags: [frontend, proceso]
generated: { by: claude-code/sonnet-5.5, at: 2026-12-08T13:15:04Z }
---

# Hecho

- Borrados 6 modelos sin referencias (`Language`, `FormRegEx`, `JokesData`, `Code`, `MediaQueries`, iconos fontawesome) y las claves de locale sin uso (`code`, `name`, `language`, `common.errors|inputs|notifications|languages|components|buttons|title|subtitle`, `views.maintenancePage`).
- Quitados los imports explícitos de `#components`, `#imports`, `vue`, stores y componentes en 18 ficheros.
- Verificado: `pnpm check` limpio, 76 rutas prerrenderizadas, 11 rutas con 3 cambios de tema sin errores de consola ni imágenes rotas, Lighthouse 100 y axe 0.
- Cerrados C8, C9, C10, S6; H3, H7 y P7 ya lo estaban desde el paso 2. Todas las dependencias se usan (`postcss-html`, `pinia` y `vue-tsc` son pares exigidos por otros paquetes).

# Decisiones

- `components: [{ path: '~/components', pathPrefix: false }]` en `nuxt.config.ts`: sin ello los componentes de subcarpetas se registran con prefijo (`CommonButtonTranslation`) y quitar sus imports dejaba la página sin ellos (42 rutas en vez de 76).

# Siguiente

- Paso 4: estructura, contenido y semántica (C1 a C6, C11). Antes, pasar a `stable` las ADR que cita (hoy todas `draft`).

# Bloqueos y preguntas

- Ninguno.
