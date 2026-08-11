# NISIT CARE HOMES — INTERNAL LINK ARCHITECTURE MAP

## Hub & Spoke Architecture

```
                       [ HOMEPAGE / ]
                             │
     ┌───────────────────────┼───────────────────────┐
     ▼                       ▼                       ▼
[ ABOUT /about ]     [ SERVICES /services ]    [ FUNDING /funding ]
     │                       │                       │
     ├─ Children & Youth     ├─ Daily Care           ├─ PDD Guide
     ├─ Adult Support        ├─ Life Skills          ├─ FSCD Guide
     └─ Senior Care          ├─ Home & Meal          └─ Private Pay
                             ├─ Community Access
                             ├─ Work & Volunteer
                             └─ Residential Care
                                     │
                                     ▼
                            [ CONTACT /contact ]
```

## Route Link Matrix

| Source Route | Target Destination | Descriptive Anchor Text Used | Purpose |
|---|---|---|---|
| `/` (Hero) | `/contact` | `Book a Free Consultation` | Primary homepage conversion |
| `/` (Hero) | `/services` | `Explore Our Services` | Secondary navigation discovery |
| `/` (LifeStagesPinned) | `/services/children-youth`, `/adult-support`, `/senior-care` | `Learn More` | Demographic path deep-dive |
| `/` (ServicesEcosystem) | `/services/*` (all 6 detail pages) | `Explore Service` | Direct service detail access |
| `/` (FundingExplainer) | `/contact` | `Talk to Nisit` | Funding conversion path |
| `/about` | `/contact` | `Book a Consultation` | Organizational trust conversion |
| `/services` | `/services/daily-care`, `/services/life-skills`, etc. | `Explore Service` | Full catalog exploration |
| `/funding` | `/contact` | `Talk to Nisit about PDD / FSCD` | Funding assistance inquiry |
| `/faq` | `/contact` | `Still have questions? Contact us` | Unresolved question fallback |
| Service Pages (`/services/*`) | `/contact` | `Book a Consultation` / `Find Support` | Bottom-of-funnel service conversion |
| Service Pages (`/services/*`) | `/funding` | `Learn about PDD & FSCD eligibility` | Contextual funding education |
