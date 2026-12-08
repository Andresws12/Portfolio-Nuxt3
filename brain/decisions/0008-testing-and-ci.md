---
type: ADR
title: 0008 Pruebas, CI, dependencias y seguridad
description: Pruebas unitarias, del HTML generado y e2e con axe, presupuesto de rendimiento, CI contra el build con acciones fijadas, pnpm endurecido y cabeceras de seguridad.
tags: [pruebas, ci, seguridad, dependencias]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
---

# Contexto

El CI actual tiene un job con la versión de Node vacía, acciones `@v3`, e2e contra el servidor de desarrollo y ninguna prueba de accesibilidad, SEO o rendimiento (hallazgos P1 a P7 y H1 a H7 de la [auditoría](/product/audit-code.md)). Evidencia en [estructura, cadena de suministro y CI](/research/structure-supply-chain-ci.md) (trasladada) y versiones en [ecosistema Nuxt](/research/nuxt-ecosystem-2026-12.md) (verificadas).

# Decisión

## Pruebas
1. **Unitarias** (Vitest 5): funciones puras de `shared/` (fechas y duración con casos límite, resolución de contenido por idioma) y composables con `@nuxt/test-utils`.
2. **Del HTML generado:** una prueba sobre `.output/public` comprueba las reglas de la [ADR 0005](/decisions/0005-seo.md), punto 18, en cada ruta e idioma. Rápida, sin navegador.
3. **De locales:** mismas claves en `es` y `en`; ninguna clave sin usar ni usada sin definir.
4. **e2e, pocas** (contra `nuxt preview` del build, nunca contra `dev`): la home enlaza a cada trabajo, el cambio de idioma lleva a la página equivalente, el 404 responde 404, navegación completa con teclado. Consultas por rol y nombre accesible; se retiran los `data-cy`.
5. **Accesibilidad:** axe en navegador sobre cada ruta, idioma y tema ([ADR 0006](/decisions/0006-accessibility.md)), más la prueba manual.
6. **Rendimiento:** Lighthouse CI con presupuesto (LCP, CLS, peso de JS y de imágenes) sobre el build; falla si se supera. Los umbrales se fijan tras la primera medición (paso 1 del [plan](/product/roadmap.md)).
7. **Herramienta de e2e:** Playwright + `@axe-core/playwright` es la propuesta (un solo ejecutor para e2e, axe, emulación de reduced-motion y de tema). Se mantiene Playwright (aceptado por el usuario el 2026-12-08).

## CI (GitHub Actions)
8. Un flujo en `pull_request` y en `push` a la rama principal, con `concurrency` para cancelar ejecuciones viejas. Jobs: `quality` (formato, ESLint, Stylelint, tipos, validador del cerebro) → `build` (`nuxt generate`, sube el artefacto) → `test` (unitarias, HTML, e2e, axe, Lighthouse sobre ese artefacto).
9. Node desde `.nvmrc`; pnpm desde `packageManager`; `pnpm install --frozen-lockfile`; caché del almacén de pnpm.
10. `permissions: contents: read` por defecto; acciones de terceros fijadas a SHA completo; sin `pull_request_target`.
11. **Reconstrucción programada** (semanal o mensual) para refrescar la duración del trabajo en curso ([ADR 0004](/decisions/0004-structure-and-content-model.md), punto 7). Depende de cómo se despliega: hosting: Cloudflare Pages v3 (decidido; ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md)).
12. Despliegue: fuera de esta ADR; hosting: Cloudflare Pages v3 (decidido; ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md)).

## Dependencias
13. pnpm 12 con `minimumReleaseAge: 10080` (7 días), `trustPolicy: no-downgrade`, `allowBuilds` explícito y `strictDepBuilds`; sin `shamefully-hoist`. Excepciones urgentes con `minimumReleaseAgeExclude` comentado.
14. `pnpm audit --prod --audit-level=high` como puerta de CI. Dependabot para `npm` y `github-actions`, agrupado y con `cooldown`.
15. Versiones exactas o con rango acotado; nunca `latest`. Añadir una dependencia exige justificarla en el PR; antes se busca la solución nativa.

## Secretos y seguridad
16. Ningún `.env` versionado salvo un `.env.example` sin valores; `.gitignore` los cubre. Los actuales solo contienen valores públicos (confirmado por el usuario el 2026-12-08, sin verificar por el agente).
17. Secret scanning y *push protection* de GitHub activados (gratis en repos públicos).
18. Cabeceras: HSTS (al principio con `max-age` corto y sin `preload`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restrictiva y CSP empezando en `Report-Only`. Dónde se sirven y qué CSP admite el HTML de Nuxt: hosting: Cloudflare Pages v3 (decidido; ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md)) (sin verificar).
19. Caché: HTML con revalidación; ficheros con hash, un año e `immutable`. Sustituye al middleware actual, que emite una cabecera inválida.

## Local
20. `pnpm check` ejecuta lo mismo que el job `quality`; `pnpm test` las unitarias y las de HTML. Los scripts de `package.json` se reducen a los que se usan.
21. Sin ganchos de git obligatorios (se saltan); el control es el CI. El hook del agente tras editar ([ADR 0002](/decisions/0002-model-routing-and-token-economy.md)) da la respuesta rápida.

# Alternativas

| Opción | Por qué no |
|---|---|
| Batería e2e amplia | Mantenimiento alto para cinco páginas estáticas; las pruebas de HTML cubren más por menos |
| Pruebas de regresión visual | Útiles con diseño estable; se añaden después del rediseño |
| Probar contra `pnpm dev` | No es lo que se publica |
| Solo auditoría de dependencias | No detecta paquetes maliciosos nuevos; por eso la espera de 7 días y el bloqueo de scripts |

# Consecuencias

- Ganamos: SEO, accesibilidad y rendimiento con puerta automática; una regresión no llega a producción sin que algo falle.
- Pagamos: más minutos de CI por ejecución (gratis en repos públicos) y umbrales que hay que calibrar.
- Sin medir: los ajustes de pnpm no se han ejercitado (el pnpm local es 9.12). Decidido: e2e con Playwright (aceptado el 2026-12-08), hosting: Cloudflare Pages v3 (ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md)).

# Aplicación (2026-12-08)

- Hecho: pruebas del HTML (73), e2e y axe con Playwright (64), servidor `tools/serve-dist.mjs` que imita Pages, CI `quality` → `build` → `test` con acciones fijadas a SHA, `pnpm audit` y Dependabot.
- Presupuesto de rendimiento con `tools/perf-budget.mjs` (Lighthouse mediana de 3), no Lighthouse CI; la puerta de LCP es 3,5 s en CI (objetivo 2,5 s, medido 1,7 s en producción).
- CSP generada en el build con hashes (`tools/write-csp.mjs`), directamente en modo bloqueo.
- Pendiente del usuario: Secret scanning y el secreto `CF_PAGES_DEPLOY_HOOK` para la reconstrucción semanal.
