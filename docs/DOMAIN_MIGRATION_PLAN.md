# NISIT CARE HOMES — DOMAIN MIGRATION & LAUNCH PLAN

> **CRITICAL**: Do NOT modify DNS or registrar settings until explicit owner authorization is granted.

## 1. Pre-Migration Checklist
- [x] All 25 static pages compiled cleanly (`npm run build`).
- [x] Private routes (`/proposal`, `/presentation`) configured with `noindex, nofollow` and excluded from `sitemap.xml`.
- [x] SSL certificate automatically provisioned via Vercel Edge.
- [ ] Confirm target domain: `nisitcare.ca` vs `nisitcare.com`.

## 2. DNS Configuration Steps (Upon Owner Authorization)
1. Log in to domain registrar (e.g. GoDaddy, Namecheap, Google Domains).
2. Set **A Record**: `@` → `76.76.21.21` (Vercel IP).
3. Set **CNAME Record**: `www` → `cname.vercel-dns.com`.
4. Verify domain propagation via Vercel Dashboard.

## 3. Post-DNS Execution Tasks
1. Verify `https://nisitcare.ca` redirects seamlessly from `http://` and `www`.
2. Submit `https://nisitcare.ca/sitemap.xml` in Google Search Console.
3. Fetch and inspect homepage in Search Console.
4. Verify GA4 event tracking fires on production domain.
