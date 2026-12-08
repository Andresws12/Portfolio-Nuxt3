---
type: Research
title: Estructura, fronteras, seguridad del navegador, cadena de suministro y CI
description: Estructura por funcionalidad y fronteras, CSP y cabeceras, ajustes de pnpm contra paquetes maliciosos, endurecimiento de GitHub Actions y fechas con Intl; trasladado.
tags: [frontend, estructura, seguridad, ci, dependencias]
status: draft
generated: { by: claude-code/fable-5.2, at: 2026-12-08T10:40:00Z }
stale_after: 2027-03-08
sources:
  - { id: bulletproof, resource: "https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md", title: "bulletproof-react: estructura de proyecto (guía comunitaria)" }
  - { id: depcruise, resource: "https://raw.githubusercontent.com/sverweij/dependency-cruiser/main/README.md", title: "dependency-cruiser: README" }
  - { id: boundaries, resource: "https://raw.githubusercontent.com/javierbrea/eslint-plugin-boundaries/master/README.md", title: "eslint-plugin-boundaries: README" }
  - { id: csp, resource: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP", title: "MDN: Content Security Policy" }
  - { id: owasp, resource: "https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html", title: "OWASP: cabeceras HTTP de seguridad" }
  - { id: pnpm-dep, resource: "https://pnpm.io/settings/dependency-resolution", title: "pnpm: ajustes de resolución (minimumReleaseAge, trustPolicy)" }
  - { id: pnpm-build, resource: "https://pnpm.io/settings/build", title: "pnpm: ajustes de build (allowBuilds, strictDepBuilds)" }
  - { id: pnpm-audit, resource: "https://pnpm.io/cli/audit", title: "pnpm audit" }
  - { id: cert, resource: "https://kb.cert.org/vuls/id/534320", title: "CERT/CC: campaña Shai-Hulud en npm" }
  - { id: hardening, resource: "https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions", title: "GitHub: endurecimiento de Actions" }
  - { id: secret, resource: "https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning", title: "GitHub: secret scanning" }
  - { id: dependabot, resource: "https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/about-dependabot-version-updates", title: "GitHub: actualizaciones de versión de Dependabot" }
---

# Pregunta

Qué reglas de estructura, seguridad y CI de la investigación previa (hecha para una SPA React con Vite) valen para un sitio Nuxt. **Trasladado**: la investigación de origen no menciona Vue, Nuxt, `.vue`, SSR ni SCSS en ningún punto, así que cada herramienta lleva su aviso.

# Hallazgos

## Estructura y fronteras

- Guía de origen[^bulletproof] (comunitaria, no norma): código por funcionalidad en `features/<nombre>/`; lo demás es compartido. Reglas: **una funcionalidad no importa de otra**; flujo en un solo sentido `shared` ← `features` ← `app`; sin ficheros barril.
- Alternativas descartadas allí: carpetas por tipo técnico (crece sin fronteras), Feature-Sliced Design completo (demasiada ceremonia para una persona), arquitectura limpia en el cliente.
- Límite de 150 líneas por fichero, igual que el cerebro: obliga a extraer y deja ficheros que un agente lee enteros.
- Herramientas para vigilarlo: `dependency-cruiser` 18.9 (reglas `forbidden`, independiente del linter)[^depcruise] y `eslint-plugin-boundaries` 7.4 (clasifica por carpeta, admite ESLint 10)[^boundaries]. Medido en el proyecto de origen: `dependency-cruiser` detectó 7 de 7 imports prohibidos, pero **sobre ficheros `.ts`/`.tsx`**.
- **Sin verificar en Nuxt:** los autoimports de Nuxt no son sentencias `import`, así que un analizador de imports no los ve; tampoco consta soporte de `.vue` en `dependency-cruiser`. Los *layers* de Nuxt son el mecanismo propio para aislar funcionalidades. Es la Q4.

## Seguridad del navegador

- MDN prefiere nonce o hash a listas de orígenes; con HTML estático, hashes[^csp]. `Content-Security-Policy-Report-Only` permite probar sin bloquear y no vale en `<meta>`.
- Política de partida propuesta en origen (sin probar): `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; form-action 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'`.
- **Sin verificar en Nuxt:** el HTML de Nuxt lleva un script en línea con el estado de hidratación y estilos en línea; `script-src 'self'` a secas lo rompería. `nuxt-security` genera hashes para sitios estáticos (comprobar en su documentación antes de adoptar; pide Node ≥24).
- Cabeceras OWASP[^owasp]: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: geolocation=(), camera=(), microphone=()`, `Cross-Origin-Opener-Policy: same-origin`. HSTS con `max-age` corto y sin `preload` al principio.
- En un sitio estático tras Cloudflare las cabeceras se ponen en el alojamiento (fichero `_headers` o reglas), no en un middleware de Nitro que el prerender no ejecuta en producción: comprobar cómo se despliega (hosting: Cloudflare Pages v3, decidido; ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md)).
- Caché: HTML con `no-cache`; ficheros con hash en el nombre con `public, max-age=31536000, immutable` (práctica común, sin fuente leída).

## Cadena de suministro npm

Ajustes de pnpm[^pnpm-dep][^pnpm-build] (la documentación no dice desde qué versión mayor rigen los valores por defecto):

| Ajuste | Efecto |
|---|---|
| `minimumReleaseAge` | No instala versiones publicadas hace menos de N minutos (1440 = 24 h; 10080 = 7 días) |
| `minimumReleaseAgeExclude` | Excepción puntual por paquete, para parches urgentes |
| `trustPolicy: no-downgrade` | Rechaza una versión con menos garantías de procedencia que la anterior |
| `allowBuilds` | Solo los paquetes listados ejecutan scripts de instalación |
| `strictDepBuilds` | La instalación falla si hay scripts sin revisar |

- `pnpm audit --prod --audit-level=high` como puerta de CI[^pnpm-audit]. Ningún escáner detecta paquetes maliciosos antes de que haya aviso: la defensa es no ejecutar scripts de instalación y esperar unos días (CERT/CC sobre la campaña de más de 500 paquetes con `postinstall`)[^cert].
- No medido: en el proyecto de origen el pnpm local era 9.12 y estos ajustes no se ejercitaron. Aquí pasa lo mismo hasta subir pnpm.
- `shamefully-hoist=true` (hoy en `.npmrc`) va en sentido contrario: deja importar paquetes no declarados.

## CI en GitHub Actions

- Endurecimiento oficial[^hardening]: `permissions` mínimos, `GITHUB_TOKEN` de solo lectura, acciones de terceros fijadas a SHA completo, evitar `pull_request_target`. Tensión: las alertas de Dependabot sobre acciones solo cubren versiones semánticas, no SHA.
- En repos públicos, runners estándar y secret scanning son gratuitos[^secret]; la *push protection* hay que activarla.
- Dependabot cubre `npm` (pnpm incluido) y `github-actions`, con `cooldown` configurable que no retrasa los parches de seguridad[^dependabot].
- `pnpm install --frozen-lockfile` en un job sin secretos.

## Fechas e i18n

- Para **mostrar** fechas basta `Intl.DateTimeFormat` con `locale` y `timeZone` explícitos; ninguna librería. Un único módulo de fechas oculta la implementación al resto.
- `Temporal` no es Baseline (≈73 % de uso global a 2026-12); para calcular una duración en meses no hace falta.
- Criterios para i18n: claves tipadas, comprobación de claves en CI, mensajes fuera del código, peso del runtime.

## Errores

- Nunca mostrar `error.message` al usuario: texto traducido por código, con uno genérico de respaldo. Aquí aplica a `error.vue` (404 y 500), que hoy no existe.
- Regla de lint contra `console.*`.

# Implicaciones para el portfolio

- Estructura en [ADR 0004](/decisions/0004-structure-and-content-model.md); CI y dependencias en [ADR 0008](/decisions/0008-testing-and-ci.md).

# Sin resolver

- Fronteras con autoimports y `.vue` (Q4).
- CSP con el HTML que genera Nuxt y dónde se sirven las cabeceras (hosting: Cloudflare Pages v3, decidido; ver [Cloudflare Pages v3](/research/cloudflare-pages-build-v3.md)).
- Versión de pnpm desde la que rigen los valores por defecto citados.

[^bulletproof]: bulletproof-react.
[^depcruise]: dependency-cruiser.
[^boundaries]: eslint-plugin-boundaries.
[^csp]: MDN, CSP.
[^owasp]: OWASP.
[^pnpm-dep]: pnpm, resolución.
[^pnpm-build]: pnpm, build.
[^pnpm-audit]: pnpm audit.
[^cert]: CERT/CC.
[^hardening]: GitHub, endurecimiento.
[^secret]: GitHub, secret scanning.
[^dependabot]: GitHub, Dependabot.
