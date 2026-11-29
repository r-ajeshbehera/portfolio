# RB Digital Studio (RBDS) — Website Redesign Report

Branch: `rbds-redesign` (based on `main` @ 4581f12) · Status: **ready for review — not pushed, not deployed**

---

## 1. Audit summary (before)

| Area | Finding | Action |
|---|---|---|
| Brand | Name "Rajesh Behera Digital Studio", text-only "RB" logo, old favicon/OG | Rebranded to **RB Digital Studio (RBDS)** everywhere; official logo integrated |
| Colours | Effective tokens come from a late light-theme override layer in `globals.css` (brand `#2f5bd8`, ink `#14213d`) | Kept the light look; added an RBDS token layer at the end that aligns brand blue to `#2563EB` |
| Hero | "Websites that bring you more customers…" written in first person | New RBDS hero copy, brand line, CTAs "Get a Free Quote" / "Explore Our Work" |
| Trust claims | "Most popular" flag on Business plan with no data behind it | Removed (JSX + CSS guard) |
| Services | Statuses existed in data but no division overview | Added 9 RBDS divisions with Available / Pilot / Coming soon labels |
| Social | Only founder profiles; no studio handles | Central `studioSocial` config — **nothing is shown until a URL is verified** |
| Contact form | No timeline, website or privacy consent fields | Added (optional timeline + website, required consent); success still only on a real 2xx |
| SEO | Old title; JSON-LD used LocalBusiness | New title/description; Organization + Person + WebSite graph (LocalBusiness skipped — no public street address / phone yet) |
| Responsive | Not tested below 390px | Tested 320 → 1920; fixed 2 overflow bugs at 320px (contact page, expense demo) |
| Build | `next build` passed before | Still passes; 0 console errors |

Preserved untouched: all 8 portfolio projects, 5 demos, pricing calculator, service quiz, contact API (Supabase + Resend + honeypot + rate limit), keepalive cron, redirects, security headers, every URL.

## 2. Pricing consistency report — ⚠ needs your decision (no prices changed)

| Item | Plans / service pages | Price calculator | Issue |
|---|---|---|---|
| Entry website | Starter **₹9,999** (1–3 pages) · Website service "from ₹9,999" | Landing page base **₹7,999** (1 page); lowest shown range ≈ **₹7,000** | Calculator undercuts the published starting price |
| Multi-page website | Business **₹24,999** (up to 8 pages) | Business base **₹14,999** (5 pages); 8 pages ≈ ₹19,499 | ₹5k–10k gap for the same scope |
| Store / catalogue | No plan | **₹29,999** (8 pages) | Only appears in calculator |
| Add-ons | SEO from ₹4,999 · Automation ₹6,999 · Sheets ₹2,999 | Same values | ✅ consistent |
| Care | ₹1,499/month | Toggle only | ✅ consistent |

All service "from" prices are still marked `// DUMMY starting price` in `data/site.js`.

**Proposed fix (pick one, then I apply it):**
- **A — Align calculator to plans (recommended):** Landing ₹9,999 (3 pages), Business ₹24,999 (8 pages), Store "from ₹29,999". The calculator then never shows less than the published price.
- **B — Lower the published plans to match the calculator:** Starter ₹7,999, Business ₹14,999.
- **C — Keep both:** relabel the calculator as "rough estimate — final quote may differ" and hide the range minimum.

## 3. Brand integration

- Header: compact RBDS wordmark + "RB Digital Studio" (name hides under 380px). Footer: full logo with tagline.
- Favicon `.ico`, `icon.svg`, `apple-icon.png`, PWA icons 192/512, OG image (navy → blue, RBDS wordmark, tagline in cyan).
- Tokens: `--rbds-navy #0B1120`, `--rbds-blue #2563EB`, `--rbds-cyan #38BDF8`, `--rbds-soft #F8FAFC`, `--rbds-slate #475569`; plus spacing and motion scales; `prefers-reduced-motion` honoured globally.
- `themeColor` and manifest set to `#0B1120`.

## 4. Service divisions (names proposed — please confirm)

| Division | Status | Notes |
|---|---|---|
| Web Development | Available | links to existing service page |
| SEO & Local Search | Available | ″ |
| Website Care | Available | ″ |
| Business Automation | Pilot | ″ |
| Sheets & Dashboards | Pilot | ″ |
| Digital Design | Coming soon | no price, no link, not in contact form |
| Social Media & Content | Coming soon | ″ |
| Mobile Apps | Coming soon | ″ |
| AI Solutions | Coming soon | ″ |

## 5. Social media

Config in `data/site.js → studioSocial`. To publish a profile, set its `url` and `verified: true`. It then appears in the footer **and** in JSON-LD `sameAs` automatically. Founder profiles (LinkedIn/GitHub/YouTube) stay separate in the footer and on About.

| Platform | Handle | Shown? |
|---|---|---|
| Instagram / YouTube / Threads / Pinterest | @rb_digitalstudio | No — waiting for verified URL |
| Facebook / X | @rbdsstudio | No — waiting |
| LinkedIn / GitHub | rb-digital-studio | No — waiting |

## 6. Test report

Production build (`next build && next start`), Playwright Chromium.

- Widths: **320, 375, 390, 768, 1024, 1280, 1440, 1920**
- Pages: home, services, work, pricing, about, contact, faq, blog, industries, process, privacy, terms, thank-you, all 5 demos, a service detail, a project detail, OG image, icon, manifest — **23 routes × 8 widths**
- HTTP status: all 200 · JS / console errors: **0** · Horizontal overflow: **0** (after fixes)
- Contact form: empty submit shows all 5 inline errors with focus on the first; no request is sent until valid. Failure path still shows the mailto fallback; success still goes to `/thank-you` only on a real 2xx.
- Accessibility: labels on every field, `aria-invalid` / `aria-describedby` on errors, consent checkbox 20px with a full-text label, status colours meet AA contrast, reduced motion respected.

## 7. Modified files

```
app/layout.jsx            metadata, title, keywords, themeColor, JSON-LD graph
app/page.jsx              hero copy, CTAs, removed "Most popular"
app/pricing/page.jsx      removed "Most popular"
app/services/page.jsx     divisions section
app/about/page.jsx        mission & vision, brand name
app/work/page.jsx, app/faq/page.jsx, app/services/[slug]/page.jsx   brand / CTA text
app/opengraph-image.jsx   RBDS OG design
app/manifest.js           theme + icons
app/icon.svg              RBDS icon (same URL)
app/apple-icon.png        new (replaces apple-icon.jsx — same /apple-icon URL)
app/globals.css           RBDS token layer, logo, divisions, consent, 320px fixes (appended only)
components/Logo.jsx       new
components/Header.jsx, Footer.jsx, Blocks.jsx, ProjectQuiz.jsx, ContactForm.jsx
data/site.js              brand fields, mission/vision/values, studioSocial, divisions
public/brand/*            logo set + PWA icons · public/favicon.ico
docs/rbds/*               this report
```
No new dependencies. No env vars changed.

## 8. Environment variables (unchanged — reference only)

| Variable | Used for | Required |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | canonical URLs, sitemap, JSON-LD | yes |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | store enquiries (`contact_messages`) | one of Supabase / Resend |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | email notification | one of Supabase / Resend |
| `NEXT_PUBLIC_GA_ID` | Google Analytics | optional |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Search Console | optional |
| `NEXT_PUBLIC_SHOW_SAMPLES` | show sample testimonials (keep `0` — they are not real) | optional |

## 9. Deploy & rollback

**Preview (safe):** `git push -u origin rbds-redesign` → Vercel creates a preview URL automatically. Check it on phone and desktop.

**Production (only after your approval):** open a PR `rbds-redesign → main`, merge it. Vercel deploys `main`.

**Rollback:** Vercel dashboard → Deployments → previous production deployment → *Promote to Production* (instant). Or `git revert -m 1 <merge-commit>` and push. Nothing in this change touches the database or env vars, so rollback is code-only.

## 10. Open items for you

1. Choose pricing fix A / B / C.
2. Confirm or rename the 9 divisions.
3. Send verified social URLs when the profiles are live.
4. Hours/response time in `site.js` are still marked DUMMY — confirm real values.
5. Approve push to GitHub (preview) and, later, production.
