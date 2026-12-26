# Portfolio audit (26 Dec 2026)

Live site: https://rajeshbehera.vercel.app (Vercel, Next.js, branch `main`).

## Fixed
| ID | Area | Problem | Fix | Verified by |
|---|---|---|---|---|
| P1 | Links | Siksha Sadan linked to sikshasadan.com, which returns 404; its repo is not public | Link removed, labelled "MCA team project, code private" | curl 404, git ls-remote |
| P2 | Honesty | Featured Spring Boot projects had no status, while skills say "Learning now: Spring Boot" | Status line per project (solo, test count from README, not deployed) and a one-line note on how they were built | Repo READMEs |
| P3 | Security | No security headers except HSTS | nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy via `next.config.mjs` | Local response headers |
| P4 | Accessibility | No skip link, no 404 page | Added (previous commit) | Live |

## Test results
- `next build`: passed.
- axe-core on / and 404: 0 violations.
- Lighthouse live home: Performance 99, Accessibility 100, Best Practices 100, SEO 100 (lab).
- All 7 linked GitHub repos reachable and public.
- Overflow at 375px / 1440px: none.

## Open item for the owner
The resume PDF says "hands-on experience building REST APIs with Spring Boot". The site says "Learning now". Align the resume wording, then replace `public/Rajesh_Behera_Resume.pdf`.
