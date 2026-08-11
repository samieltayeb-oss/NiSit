# NISIT CARE HOMES — PRODUCTION DOMAIN CUTOVER & SEO PRESERVATION PACKAGE

## Executive Summary
This package defines the exact, risk-mitigated technical protocol for transitioning `https://nisitcare.ca` to the new production platform on Vercel while protecting search engine indexation, email delivery (MX/SPF/DKIM), and local trust.

---

## 1. Verified Redirect Map vs. Legacy URLs
Every discoverable URL from the existing `https://nisitcare.ca/` site has been audited and mapped to its respective canonical path on the new 14-page platform:

| Legacy URL | New Target URL | HTTP Status | SEO Rationale |
|---|---|---|---|
| `/` | `/` | 200 OK | Direct replacement |
| `/about-us`, `/about/` | `/about` | 301 Permanent | Preserves company authority |
| `/our-services`, `/services/` | `/services` | 301 Permanent | Preserves service catalog authority |
| `/daily-care-services` | `/services/daily-care` | 301 Permanent | Categorized service detail |
| `/life-skills` | `/services/life-skills` | 301 Permanent | Categorized service detail |
| `/home-support` | `/services/home-meal-support` | 301 Permanent | Categorized service detail |
| `/community-access` | `/services/community-access` | 301 Permanent | Categorized service detail |
| `/residential-care` | `/services/residential-outreach` | 301 Permanent | Categorized service detail |
| `/children-services` | `/children-youth` | 301 Permanent | FSCD demographic path |
| `/adult-services` | `/adult-support` | 301 Permanent | PDD demographic path |
| `/senior-care-services` | `/senior-care` | 301 Permanent | Senior care path |
| `/funding-options`, `/pdd-fscd` | `/funding` | 301 Permanent | Dedicated funding guide |
| `/contact-us`, `/contact/` | `/contact` | 301 Permanent | Canonical intake form |

---

## 2. Vercel Project DNS Setup Protocol
Do **NOT** use generic assumptions. Once `nisitcare.ca` is added to the Vercel project dashboard, perform the following:

1. Navigate to **Vercel Dashboard → Project Settings → Domains**.
2. Enter `nisitcare.ca` and select **Add `www.nisitcare.ca` as a redirect to `nisitcare.ca`**.
3. Vercel will display the exact required DNS records:
   - **Apex Domain (`nisitcare.ca`)**:
     - **Type**: `A`
     - **Name**: `@`
     - **Value**: `76.76.21.21` (or Vercel-assigned IP)
   - **Subdomain (`www.nisitcare.ca`)**:
     - **Type**: `CNAME`
     - **Name**: `www`
     - **Value**: `cname.vercel-dns.com`

---

## 3. Email Preservation Safeguard Checklist (MX / SPF / DKIM / DMARC)
> ⚠️ **CRITICAL WARNING**: Modifying web hosting A/CNAME records must NEVER alter existing mail records. Email outages will occur if mail records are accidentally deleted.

Before saving DNS changes at the domain registrar, take a screenshot of all existing records and verify the following:

- [ ] **MX Records**: Retain ALL existing `MX` records (e.g. `ASPMX.L.GOOGLE.COM`, `mail.nisitcare.ca`, or Microsoft 365). Do **NOT** touch MX records.
- [ ] **SPF Record (TXT)**: Keep the existing `v=spf1 ...` TXT record intact. (If adding Resend email dispatch later, append `include:amazonses.com` or Resend SPF without deleting existing MX references).
- [ ] **DKIM Records (TXT/CNAME)**: Leave all `*_domainkey.*` records completely untouched.
- [ ] **DMARC Record (TXT)**: Leave `_dmarc.nisitcare.ca` completely untouched.
- [ ] **Webmail / Autodiscover**: Retain `mail.nisitcare.ca` or `autodiscover.*` records if present.

---

## 4. Production Canonicals, Sitemap & Metadata Verification
All code-level metadata references have been audited to ensure zero preview domain leaks:

- **`SITE_CONFIG.url`**: `https://nisitcare.ca`
- **`sitemap.ts`**: Generates `https://nisitcare.ca/` ... `https://nisitcare.ca/contact`
- **`robots.ts`**: Points directly to `https://nisitcare.ca/sitemap.xml`
- **`layout.tsx`**: Sets `metadataBase: new URL('https://nisitcare.ca')`
- **JSON-LD Schemas**: LocalBusiness & Service schemas set `@id` and `url` to `https://nisitcare.ca`.

---

## 5. Private Sales Route Protection (`/proposal` & `/presentation`)
- **Metadata Protection**: Both routes include `robots: { index: false, follow: false }`.
- **Robots.txt Directive**: `disallow: ['/presentation', '/presentation/', '/proposal', '/proposal/']`.
- **Sitemap Exclusion**: Verified 100% excluded from `sitemap.ts` output.

---

## 6. Google Search Console Launch Checklist
Upon DNS propagation completion:

1. **Property Verification**: Log into Google Search Console → Add Property `https://nisitcare.ca` (Domain or HTML tag method).
2. **Sitemap Submission**: Submit `https://nisitcare.ca/sitemap.xml`. Verify status reads **"Success"**.
3. **Homepage Inspection**: Run URL Inspection on `https://nisitcare.ca/` and click **Request Indexing**.
4. **Service Page Inspection**: Request indexing for core service paths (`/services/daily-care`, `/services/life-skills`, `/funding`).
5. **Coverage & 404 Monitoring**: Inspect the **Pages** report daily for 7 days to confirm legacy redirects are resolving properly without 404 errors.
6. **Core Web Vitals**: Monitor Chrome User Experience Report (CrUX) field data for LCP, INP, and CLS.

---

## 7. Google Business Profile Categories Status
- **Status**: **RECOMMENDATIONS ONLY**
- Proposed categories (`Home Health Care Service`, `Disability Support Organization`, `Senior Citizens Services`) are strategic recommendations based on service analysis.
- Final category selection will be made inside the owner's actual Google Business Profile dashboard once account access is granted.

---

## 8. Client Credentials Required & Safest Cutover Execution Order

### Required Client Access:
1. **Domain Registrar Access** (e.g. GoDaddy, Namecheap, Google Domains) to set A and CNAME records.
2. **Resend API Key** (for production form email delivery).
3. **Google Analytics / GTM Container ID** (optional for analytics tracking).
4. **Google Search Console / GBP Access** (optional for post-launch monitoring).

### Safest Execution Order:
```
[1. AUDIT DNS] ──> Take screenshot of current MX, SPF, DKIM, DMARC records
       │
[2. VERCEL LINK] ─> Add nisitcare.ca to Vercel Project & retrieve exact IP/CNAME
       │
[3. UPDATE DNS] ──> Point A record to 76.76.21.21 & CNAME to cname.vercel-dns.com
       │            (Leave ALL MX/TXT email records unchanged!)
       │
[4. SSL VERIFY] ──> Confirm Vercel provisions SSL certificate (https:// active)
       │
[5. INJECT KEYS] ─> Input RESEND_API_KEY in Vercel Environment Variables
       │
[6. SEARCH CONSOLE] > Submit sitemap.xml & request indexing in Google Search Console
```
