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
| Deploy | Cloudflare Pages |

## Run

```bash
pnpm install
pnpm dev        # http://127.0.0.1:4321
pnpm build      # → dist/
```

## Deploy

```powershell
$env:CLOUDFLARE_API_TOKEN  = "..."   # Account > Cloudflare Pages > Edit
$env:CLOUDFLARE_ACCOUNT_ID = "..."
pnpm deploy
```

`scripts/deploy.ps1` builds and uploads `dist/` with wrangler. The first run
creates the Pages project if it does not exist.

### First-time Cloudflare setup

1. Zone `phoand.com` is added to the account (done — NS pair
   `veda.ns.cloudflare.com` / `clay.ns.cloudflare.com`).
2. Registrar 22.cn still delegates to `ns1.22.cn` — the NS change must be made
   there before Cloudflare serves the zone.
3. After activation, point `phoand.com` and `www` at the Pages project
   (CNAME to `<project>.pages.dev`, or a Pages custom domain).
4. **Keep the MX records**: `mx01/mx02.mail.alibaba.com`. Switching NS does not
   affect mail, but deleting those records will.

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
