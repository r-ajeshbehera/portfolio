# Portfolio: design, content and search notes (26 Dec 2026)

## What changed in this pass
| Area | Before | After | Why |
|---|---|---|---|
| Project depth | Featured cards linked straight to GitHub | A case-study page per featured project (`/projects/jansunwai`, `/aashraynet`, `/milansetu`): what it does, status, test counts, coverage, architecture, stack, features, screenshots, honest limitations | Recruiters can judge a project without reading code; interviewers get the depth |
| Content source | — | `data/projects.js`, every fact taken from each repo's README (status tables, test results, limitations) | One source of truth; nothing estimated |
| Honesty | — | Each project page says it was built with AI pair-programming while learning Spring Boot | Matches the skills table ("Learning now: Spring Boot") |
| Broken link | Footer linked to rbdsstudio.vercel.app (404) | rbdsstudio.netlify.app | Dead link |
| Structured data | Person with jobTitle "Java Backend Developer" and Silicon University as alumniOf | Graph of Person (`#person`), ProfilePage and WebSite. jobTitle "MCA student", Silicon University as affiliation (still studying), D.A.V. as alumniOf, knowsAbout. Project pages add SoftwareSourceCode + BreadcrumbList | Accurate entity data for Google and AI search |
| Titles | One fixed title | Title template `%s | Rajesh Behera`; project pages have their own title, description, canonical and Open Graph image | Each page can rank and be shared on its own |
| Sitemap | Home only | Home + 3 project pages | Discovery |
| AI discovery | — | `/llms.txt` with verified facts and links | Emerging convention; not a ranking factor |

## Kept as is (already strong)
Editorial layout, Cobalt colours, Familjen Grotesk / IBM Plex Sans / JetBrains Mono, hero, Placement Drive Tracker code + live eligibility widget, skills table with honest levels, education table, photo + contact.

## Test results (local production build, 26 Dec 2026)
- `next build`: passed; 3 project pages statically generated.
- Overflow at 14 widths (320–2560px), home + 3 project pages: none.
- Firefox and WebKit (Playwright), 390px and 1440px: all pages 200, no JS errors.
- axe-core WCAG 2.0/2.1/2.2 A/AA: 0 violations (home, 3 project pages, 404).
- Lighthouse (lab): home 99/100/100/100, AashrayNet page 98/100/100/100 (performance/accessibility/best practices/SEO). LCP 1.5 s, CLS ≈ 0.
- JSON-LD: parses; all `@id` references resolve.

## Crawler policy
`robots.txt` allows all crawlers. That includes search and AI-search bots (Google, Bing, OpenAI, Anthropic and Perplexity search crawlers) and AI training crawlers. Blocking a training bot does not block that company's search bot. To opt out of AI training only, add a `Disallow: /` rule for each company's training crawler, using the bot name from that company's official crawler documentation (for OpenAI it is `GPTBot`).
Nothing private is on this site; robots.txt is not access control.

## Still open (owner)
1. Resume PDF says "hands-on experience building REST APIs with Spring Boot"; the site says "Learning now". Align the resume.
2. Add the site to Google Search Console and Bing Webmaster Tools (needs your Google/Microsoft login), then submit `/sitemap.xml`.
3. Optional: add the portfolio URL to your LinkedIn and GitHub profiles so the identity links both ways.

## Launch and security pass (26 Dec 2026, evening)
- Preview deployments now send `Disallow: /` and `noindex` (production unchanged). Tested both ways.
- Optional Search Console / Bing ownership tags via `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION`.
- IndexNow: key file in `public/`, `node scripts/indexnow.mjs` after changes (Bing and partners; not Google).
- Content-Security-Policy added (production only), plus Cross-Origin-Opener-Policy. No violations on any page in Chrome, Firefox or WebKit.
- JSON-LD output escapes `<`.
- `.github/dependabot.yml` (weekly npm + Actions), `SECURITY.md`, stricter `.gitignore`.
- Gitleaks on full history: no leaks. Semgrep: no open findings.
