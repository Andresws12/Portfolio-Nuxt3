# e2e, accessibility and preferences (Playwright)

These tests run against the **generated site** (`pnpm generate` → `dist/`), served by `tools/serve-dist.mjs`, which imitates
Cloudflare Pages (`_headers`, `_redirects`, trailing-slash 308, real 404). They never run against `nuxt dev`.

## Run

```sh
pnpm generate            # once per code change
pnpm test:e2e            # all of it (about 15 s)
pnpm exec playwright test navigation          # one file
pnpm exec playwright test -g "320 px"         # by title
pnpm test:e2e:ui         # interactive UI mode
pnpm test:e2e:report     # open the HTML report of the last run
```

Locally Google Chrome is used (`channel: 'chrome'`); CI installs Playwright's Chromium.
Failures leave a trace, a screenshot and `test-results/results.json` (machine readable) in `test-results/`.

## What each file proves

| File                  | Proves                                                                                                                                           |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `a11y.spec.ts`        | axe (WCAG 2.0–2.2 A/AA) finds 0 violations on every route × theme (light, dark, multicolor)                                                      |
| `navigation.spec.ts`  | home → every work through real links, language switch, 404 status, 301 redirects, skip link, focus ring                                          |
| `preferences.spec.ts` | theme cycle, system theme with no click, entrance motion without loops, `prefers-reduced-motion` stops it, no horizontal scroll at 320 px / 200% |
| `security.spec.ts`    | security headers, no CSP violations or console errors on any route                                                                               |

Routes come from the generated sitemap (`support/site.ts`), so a new work is covered with no edit.

## Writing tests

- Query by **role and accessible name** (`getByRole`), never by CSS class or `data-cy`. If a control cannot be found by role, that is an accessibility bug to fix in the component.
- Open pages with `open(page, route)`: it waits for Nuxt to hydrate, otherwise clicks are lost.
- Change theme with `setTheme(page, 'dark')`; use `{ freeze: true }` to stop CSS transitions before measuring.
- Text lives in `i18n/locales`; match regexes for both languages or assert on URLs and attributes instead of copy.

## Related

- `tests/html/` (Vitest): SEO, hreflang, JSON-LD and CSP rules over the generated HTML, no browser. `pnpm test:html`.
- `pnpm perf:budget`: Lighthouse mobile with limits (median of 3 runs). `pnpm shots`: full-page screenshots to review by eye.
