# phoand-site

Static marketing site for **Fuan (Shanghai) Enterprise Development / PHOAND** —
replacing the UEEshop store at `www.phoand.com` with a fast, multilingual,
inquiry-only product site.

> Status: **full English site drafted** (14 pages). Content is placeholder where
> marked; no datasheet figures are asserted anywhere. Translations and final
> photography are outstanding.

## Stack

| | |
|---|---|
| Framework | Astro 5 (static output) |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` |
| i18n | Astro routing configured — `en` at `/`, others reserved at `/de/ /fr/ /es/ /ja/` |
| Fonts | system stack only (no Google Fonts — blocked in mainland China) |
| Deploy | GitHub Pages via Actions (push → live in ~1 min) |

## Run

```bash
pnpm install
pnpm dev        # http://127.0.0.1:4321
pnpm build      # → dist/
```

## Deploy

Push to `main`. That is the whole process.

A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the site and
publishes it to GitHub Pages. Typical end-to-end time is 40–70 seconds, and the
URL never changes — no archives, no manual uploads.

- Live: https://arcanushomo.github.io/
- Repo: https://github.com/ArcanusHomo/arcanushomo.github.io

### Custom domain (`phoand.com`)

DNS lives in the client's Cloudflare account. Once these two records are in
place, set the custom domain in the Pages settings and enable HTTPS:

| Type | Name | Value | Proxy |
|---|---|---|---|
| CNAME | `@` | `arcanushomo.github.io` | DNS only |
| CNAME | `www` | `arcanushomo.github.io` | DNS only |

Cloudflare flattens the apex CNAME. Do **not** enable the orange cloud before
GitHub has issued the certificate, or verification fails.

The old UEEshop store stays reachable until these records change. Its MX
records (`mx01/mx02.mail.alibaba.com`) must be preserved — mail must not break.

### Optional: Cloudflare Pages instead

`scripts/deploy.ps1` can publish the same `dist/` to Cloudflare Pages once an
API token exists. Not required; GitHub Pages is the current production host.

## Design decisions

- **Palette** — white canvas, near-black navy ink `#0B1B2B`, one medical blue
  `#0A5C9E`, deep navy `#063C68` for the closing band. The reference site
  (`tonovet.com`) uses green `#6ABE55`; structure is kept, colour is not.
- **Type** — one family, weight 600 for headings, `-0.022em` tracking.
- **No cart, no prices.** Every CTA leads to a quote request. The enquiry form
  composes a `mailto:` — nothing is submitted to a server, so there is no
  backend, no spam target and no data store.
- **No third-party JS, no analytics.** Everything renders from one HTML file
  plus local assets, so it stays fast on Chinese networks.

## Pages

| Path | Purpose |
|---|---|
| `/` | Homepage — hero, range, technology, categories, CTA |
| `/products/` | Catalogue, six lines, anchored sections |
| `/products/[slug]/` | Five product pages generated from `src/data/site.ts` |
| `/technology/` | How rebound tonometry works + comparison table |
| `/about/` | Company, how we work |
| `/service/` | Warranty, repair, OEM, shipping, FAQ |
| `/contact/` | Direct channels + enquiry form |
| `/privacy/`, `/terms/` | Working drafts — need legal review |
| `/404` | Not found |

Generated: `/sitemap.xml`, `/robots.txt`.

## What is still placeholder

- Product copy and the five-product line-up (FA800 + iCare TONOVET family).
  Specs must come from the client's datasheets before launch.
- Product photography: only the FA800 has a usable image (cropped from the old
  store). The other four pages deliberately show a text panel instead of a
  fake photo.
- Logo — a temporary eye mark is drawn inline; the real vector is needed.
- Company street address, and which five languages.
- `_redirects` — the 301 map is commented out until the old URL list exists.

## Structure

```
src/
  layouts/Base.astro        head, SEO, hreflang, JSON-LD
  components/Header.astro   sticky nav + language switcher + mobile menu
  components/Footer.astro
  components/PageHero.astro
  components/CtaBand.astro
  data/site.ts              products, categories, company info  ← edit content here
  pages/                    one file per route
  styles/global.css         design tokens + component classes
public/
  _headers                  security + cache headers (Pages)
  _redirects                301 map (draft)
  robots.txt
```
