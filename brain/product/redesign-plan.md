---
type: Plan
title: Plan de implementación del rediseño
description: Estado, cómo retomar en una sesión nueva, decisiones vigentes y fases B (hecha), C (componentes) y D (verificación) del rediseño visual en la rama redesign.
tags: [diseno, frontend, plan]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T18:05:00Z }
---

Punto de entrada del rediseño. Dirección aprobada y capturas: [dirección visual](/product/visual-direction.md). Límites que no se rompen: [traspaso](/product/visual-iteration-handoff.md) y [definición de hecho](/process/definition-of-done.md).

| Fase | Contenido | Estado |
|---|---|---|
| A | Prototipo estático y aprobación visual | hecha (2026-12-08) |
| B | Fundamentos: tokens y fuentes en la app | hecha y commiteada en `redesign` (2026-12-08) |
| C | Componentes y páginas | hecha y en producción (2026-12-08); ver [bitácora](/bitacora/2026-12/2026-12-08-rediseno-fase-c.md) |
| D | Verificación y cierre | **siguiente** |

# Cómo retomar (sesión nueva)

1. Rama `redesign`, subida y llevada a `main` por avance rápido el 2026-12-08: el rediseño está en producción. Desde el 2026-12-18 la rama `redesign` no existe: se trabaja en `main` y se sube con `git push origin main` cuando el usuario lo pide. Ejecuta `node tools/brain-status.mjs`.
2. Lee, en este orden: este concepto, [dirección visual](/product/visual-direction.md) (mira las capturas de `design/reference/`) y la última entrada de la bitácora. Abre el prototipo: `xdg-open design/prototype/index.html` (`?theme=light|dark|multicolor`).
3. Qué ya está en la app: todo lo de las fases B y C (tokens en `tokens.css` y `themes.scss`, tema por sistema, cabecera, pie, hero con escenario, tiles, detalle y movimiento).
4. Trabajo abierto tras el despliegue: [auditoría tras el rediseño](/product/audit-post-redesign.md) (lote 2 pendiente del usuario). Además falta: la fase D (ADR de cierre, comparación con la línea base, capturas de referencia nuevas) y la revisión visual del detalle de trabajo y de la página de error, que no tenían prototipo.
5. Medido tras la fase C: 81 unitarias, 73 del HTML, 65 e2e; portada con LCP 2,55 s (antes 1,58 s: ahora el LCP es el personaje), JS 347 KB, imágenes 241 KB, CLS 0; `pnpm contrast` con 0 textos bajo el límite.

## Entorno (lo que cuesta descubrir)

- Chrome/Playwright no arrancan dentro del sandbox de Bash: `pnpm test:e2e`, `pnpm shots`, `pnpm perf:budget`, `pnpm contrast` y `pnpm check` se ejecutan con el sandbox desactivado y `CHROME_PATH=/usr/bin/google-chrome` (el Chromium de Playwright no está instalado). Dentro del sandbox, `.claude/*` aparece como ficheros ilegibles y `prettier` falla; es un artefacto.
- Descargar fuentes: `cdn.jsdelivr.net` está bloqueado; `npm pack @fontsource-variable/<fuente>` funciona.
- `git add` solo de ficheros concretos (nunca `-A`); `design/prototype/fonts/.claude` y los `.bashrc`, `.zshrc`… que aparecen sin seguimiento son marcadores del sandbox: no se añaden.
- Ediciones en `app/`: con la herramienta Edit, no cortando ficheros por índice con scripts (así se truncó `hero.css` una vez).
- Commits en inglés (Conventional Commits) con el pie de atribución que indique la sesión; solo si el usuario lo pide.

# Decisiones vigentes

- Rediseño completo, propuesta B (evolución de la identidad actual); tres temas y es/en se mantienen. Detalle y fechas en [dirección visual](/product/visual-direction.md).
- **Tema inicial: sigue la preferencia del sistema** (decidido por el usuario el 2026-12-08); el conmutador manual lo sobrescribe durante la visita, sin almacenamiento (ADR 0007, punto 6). Implementado en la fase C.
- Sin dependencias nuevas de animación; sin ADR previa no entra ninguna librería (ADR 0007).

# C. Componentes (hecha; se conserva como registro del diseño)

0. Antes de empezar: leer `tests/e2e/*.spec.ts` y `tests/e2e/support/site.ts` (consultan por rol y nombre accesible y asumen tema inicial oscuro: habrá que adaptarlos). Transición de tema circular acotada a un cambio de tema (clase temporal en `html`), sin afectar a las transiciones de ruta de Nuxt. El personaje es candidato a LCP: sin `loading="lazy"`, con `width` y `height`.
1. **Tema inicial por preferencia del sistema + cabecera + pie.** Diseño propuesto (sin JS en el primer pintado, sin parpadeo y sin tocar la CSP):
   - El layout deja de renderizar `dark` por defecto: sin clase de tema = «sistema».
   - `tokens.css`: los valores oscuros se repiten una vez dentro de `@media (prefers-color-scheme: dark)` para `.app-container:not(.light):not(.dark):not(.multicolor)`; ese bloque es la única duplicación.
   - El escenario del personaje y los accesorios se muestran con tokens (`--display-sun`, `--display-moon`, `--display-planet`…) y no con selectores de clase, para no duplicar reglas.
   - `useTheme`: estado `null` = sistema; al pulsar el conmutador se resuelve con `matchMedia` y se pasa al siguiente (claro → oscuro → multicolor). `aria-label` y icono según el tema resuelto en cliente (el HTML estático no lo conoce: texto neutro hasta hidratar).
   - Pie de página con enlace al CV. Textos solo en `i18n/locales/{es,en}.json`.
2. Hero: tarjeta del nombre (avatar, saludo, rol y contactos), tarjeta «8 años» con cifras (años con `buildDate`; empresas, tecnologías y proyectos desde los datos) y escenario del personaje (sustituye a `CharacterMe` y `FloatingTechIcons`; iconos en «órbita» estática).
3. Experiencia (`ExperienceList`, `ExperienceCard`): tiles asimétricos, logos en silueta (Star `data-keep`, CloudAPPI `data-pad`), tile entero como enlace.
4. Proyectos (`ProjectList`, `ProjectCard`): rejilla `auto-fill` con captura arriba.
5. Detalle de trabajo (`WorkDetail`, `TechStack`).
6. Movimiento: entrada, scroll-driven bajo `@supports`, foco de luz del cursor y cambio de tema circular; todo con `prefers-reduced-motion`.
- Cada fichero ≤150 líneas; estilos solo con tokens (Stylelint estricto: pasar a tokens los colores del escenario SVG, `999px`, desenfoques y sombras del prototipo).
- Nombres semánticos de tokens: `--color-highlight`, `--color-support` (no `violet`/`teal`: cambian de tono por tema).

# D. Verificación

`pnpm check`, `pnpm generate`, `pnpm test:html`, `pnpm test:e2e`, `pnpm perf:budget`, `pnpm contrast`; capturas con `pnpm shots` a 320, 390, 768 y 1280 px en los tres temas, comparadas con `design/reference/`. Recorrido con teclado; lector de pantalla, Firefox y Safari si es posible. Cerrar con una ADR (mecanismo de tokens, fuentes nuevas, tema inicial por sistema) y actualizar [resultado frente a la línea base](/product/result-vs-baseline.md). Definir si `design/` se conserva o se retira al fusionar.

# Riesgos

- `backdrop-filter` en muchas tarjetas puede costar en móviles de gama baja: medir INP y fluidez.
- Dos fuentes (≈60 KB) frente a una (17 KB): medir LCP; el respaldo con `size-adjust` debe mantener CLS 0.
- Los logos en silueta dependen de `filter`.
- Titulares más anchos: vigilar el reflujo a 320 px con texto al 200 % (ya hay `overflow-wrap: anywhere`).
- El hero y los iconos del prototipo no cargan JS: el foco de luz y el parallax son una mejora opcional (cliente) y deben degradar a nada.
