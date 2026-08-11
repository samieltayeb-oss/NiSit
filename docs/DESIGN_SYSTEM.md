# NISIT CARE HOMES INC. — DESIGN SYSTEM

*Version 1.0 — August 2026*

---

## Overview

The Nisit Care Homes design system is built around the concept of **"Care in Motion"** — the belief that good care helps people move forward with confidence, independence, and dignity. Every visual decision reinforces warmth, trust, and professionalism without clinical sterility.

---

## Brand Colours

### Primary: Nisit Orange

| Token | Hex | Use |
|-------|-----|-----|
| `primary-50` | `#fff8f3` | Lightest tint |
| `primary-100` | `#ffedd8` | |
| `primary-200` | `#ffd5a8` | |
| `primary-300` | `#ffb380` | |
| `primary-400` | `#ff9560` | Light accent |
| `primary-500` | `#ff8648` | **Brand primary — CTA buttons, accents** |
| `primary-600` | `#e86630` | CTA hover |
| `primary-700` | `#c04a1e` | Dark emphasis |
| `primary-800` | `#943210` | |
| `primary-900` | `#6b1f08` | |

### Secondary: Forest Green

| Token | Hex | Use |
|-------|-----|-----|
| `secondary-50` | `#f0f9f5` | Background tint |
| `secondary-100` | `#d7f0e6` | |
| `secondary-200` | `#a8dfc8` | |
| `secondary-300` | `#71c4a3` | |
| `secondary-400` | `#3ca47e` | |
| `secondary-500` | `#1a8460` | |
| `secondary-600` | `#0d6b4d` | |
| `secondary-700` | `#065f46` | **Brand secondary — headings, nav, body** |
| `secondary-800` | `#044d37` | Dark green |
| `secondary-900` | `#033828` | Deepest green |

### Accent: Warm Amber

| Token | Hex | Use |
|-------|-----|-----|
| `accent-400` | `#fbbf24` | |
| `accent-500` | `#f59e0b` | Private Pay badge, warm accents |
| `accent-600` | `#d97706` | |

### Surface Colours

| Token | Hex | Use |
|-------|-----|-----|
| `surface-warm` | `#fdf8f5` | Warm cream background |
| `surface-sage` | `#f0f7f4` | Light green-tinted surface |
| `surface-white` | `#ffffff` | Cards, modals |
| `surface-elevated` | `#fafaf9` | Slightly elevated surface |

### Text Colours

| Token | Hex | Use |
|-------|-----|-----|
| `text-primary` | `#1a2e1f` | Deep forest — primary headings and body |
| `text-secondary` | `#3d5a47` | Secondary body text |
| `text-muted` | `#6b8c78` | Captions, labels |
| `text-on-primary` | `#ffffff` | Text on orange backgrounds |
| `text-on-dark` | `#f9f5f2` | Text on dark green backgrounds |

### Border Colours

| Token | Hex | Use |
|-------|-----|-----|
| `border-light` | `#e2ebe6` | Subtle dividers, card borders |
| `border-medium` | `#c5d9cc` | Input borders |
| `border-dark` | `#9dbdad` | Strong dividers |

### Semantic Colours

| Token | Hex | Use |
|-------|-----|-----|
| `success` | `#16a34a` | Form success states |
| `warning` | `#d97706` | Warning notices |
| `error` | `#dc2626` | Form validation errors |

---

## Typography

### Typefaces

| Role | Family | Source |
|------|--------|--------|
| **Display / Headings** | Plus Jakarta Sans | Google Fonts |
| **Body** | Inter | Google Fonts |

**CSS variables:**
- `--font-display`: Plus Jakarta Sans
- `--font-body`: Inter

### Type Scale

| Class | Size | Weight | Use |
|-------|------|--------|-----|
| `.text-hero` | `clamp(3.2rem, 7vw, 7rem)` | 800 | Hero headings (72–112px) |
| `.text-display` | `clamp(2.4rem, 5vw, 5rem)` | 800 | Section headlines (38–80px) |
| `.text-headline` | `clamp(1.8rem, 3vw, 3rem)` | 700 | Page titles (28–48px) |
| `.text-title` | `clamp(1.4rem, 2vw, 2rem)` | 700 | Card headlines (22–32px) |
| `.text-subtitle` | `clamp(1.1rem, 1.5vw, 1.375rem)` | 600 | Subtitles (17–22px) |
| `.text-body-lg` | `clamp(1rem, 1.2vw, 1.125rem)` | 400 | Lead paragraphs |
| `.text-body` | `clamp(0.9375rem, 1vw, 1.0625rem)` | 400 | Body copy |
| `.text-caption` | `0.875rem` | 400 | Captions, labels |
| `.text-overline` | `0.75rem` | 700 | Uppercase section labels |

### Typographic Principles

- **Letter spacing**: Hero/display headings use `−0.03em` tracking for premium appearance
- **Line height**: Hero 1.05, display 1.1, headline 1.2, body 1.7
- **Fluid sizing**: All scales use `clamp()` for smooth responsive behaviour

---

## Spacing

| Scale | Value | Use |
|-------|-------|-----|
| Section padding | `clamp(5rem, 10vw, 8rem)` | `.section-padding` |
| Section padding sm | `clamp(3rem, 6vw, 5rem)` | `.section-padding-sm` |

Container widths:
- `.container-site`: max-width 1440px, fluid padding
- `.container-content`: max-width 1200px, fluid padding
- `.container-narrow`: max-width 800px, fluid padding

---

## Border Radii

| Use | Value |
|-----|-------|
| Cards | `1.25rem` (20px) |
| Buttons | `9999px` (pill) |
| Inputs | `0.75rem` (12px) |
| Badges | `9999px` (pill) |
| Large cards | `1.5rem` (24px) |
| Extra large | `2rem` (32px) |

---

## Shadows

| Token | Value |
|-------|-------|
| Card | `0 4px 24px -4px rgba(6,95,70,0.08), 0 1px 8px -2px rgba(6,95,70,0.06)` |
| Card hover | `0 20px 48px -8px rgba(6,95,70,0.15), 0 8px 16px -4px rgba(6,95,70,0.08)` |
| Nav | `0 1px 24px -4px rgba(26,46,31,0.12)` |
| Button (orange) | `0 4px 16px -2px rgba(255,134,72,0.35)` |
| Button (green) | `0 4px 16px -2px rgba(6,95,70,0.30)` |

---

## Buttons

| Class | Style | Use |
|-------|-------|-----|
| `.btn-primary` | Orange fill | Primary CTA |
| `.btn-secondary` | Green fill | Secondary CTA |
| `.btn-outline` | Green outline | Ghost / tertiary |
| `.btn-outline-white` | White outline | On dark backgrounds |
| `.btn-ghost` | Transparent | Subtle action |

**Sizes:**
- `.btn-sm`: `0.625rem 1.25rem` padding
- Default: `0.875rem 2rem` padding
- `.btn-lg`: `1.125rem 2.5rem` padding

**Hover states:** All buttons lift 2px (`translateY(-2px)`) and deepen shadow

---

## Grid System

| Breakpoint | Width | Columns |
|-----------|-------|---------|
| Mobile | < 640px | 1 |
| Small | 640px | 2 |
| Medium | 768px | 2–3 |
| Large | 1024px | 3–4 |
| XL | 1280px | 4–6 |
| 2XL | 1440px+ | 6–12 |

---

## Motion

### Easing Functions

| Name | Value | Use |
|------|-------|-----|
| `ease-out-expo` | `cubic-bezier(0.19, 1, 0.22, 1)` | Entrance animations |
| `ease-in-out-cubic` | `cubic-bezier(0.65, 0, 0.35, 1)` | Transitions |
| `ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful elements |

### Durations

| Token | Value | Use |
|-------|-------|-----|
| `duration-micro` | 150ms | Hover states, immediate feedback |
| `duration-fast` | 250ms | Button presses, small transitions |
| `duration-base` | 400ms | Card animations, panel transitions |
| `duration-slow` | 600ms | Section entrances |
| `duration-xslow` | 800ms | Large orchestrated transitions |

### Motion Principles

1. **Fast enough to feel responsive** — micro interactions at 150–250ms
2. **Slow enough to feel premium** — section transitions at 400–700ms
3. **Spring physics** — used selectively for bouncy, alive feel
4. **Never obstruct** — scroll animations never block navigation
5. **Respect reduced-motion** — all animations disable when `prefers-reduced-motion: reduce`

---

## 3D Scene Principles

- **Meaning over decoration**: Every 3D element represents something in the care ecosystem
- **Care node colors**: Central (orange = individual), Family (green), Community (dark green), Independence (amber)
- **Organic, not mechanical**: Use `MeshDistortMaterial` for soft, living forms
- **Performance**: `dpr={[1, 1.5]}` cap; render only when visible; pause when off-screen
- **Mouse tracking**: Subtle `SceneResponse` group rotation (max ±8° on X, ±12° on Y)
- **Mobile fallback**: Detect WebGL unavailability; render CSS gradient fallback with blur shapes

---

## Photography Direction

- **Natural daylight**: Warm golden or soft morning light
- **Real environments**: Home kitchens, backyards, community parks, modern offices
- **Authentic moments**: Candid interaction over posed photography
- **Multicultural**: Represent Calgary's diverse population naturally
- **Dignity-forward**: Show ability, confidence, joy — not limitation or dependency
- **Shallow depth of field**: Used selectively for editorial quality
- **No medical imagery**: No hospital equipment, clinical white environments, or depressing clichés

### Photography Library (Generated)

| Image | File | Subject |
|-------|------|---------|
| Hero | `/images/hero-family.jpg` | Multicultural family at kitchen table with caregiver |
| Adult | `/images/adult-independence.jpg` | Young adult with Down syndrome cooking independently |
| Senior | `/images/senior-care.jpg` | Elderly woman and Filipino caregiver with photo album |
| Children | `/images/children-youth.jpg` | Children playing with support worker in backyard |
| Community | `/images/community-access.jpg` | Young woman in wheelchair with caregiver at park |
| About | `/images/about-team.jpg` | Diverse care team in modern office meeting |
| OG | `/images/og-image.jpg` | Branded social sharing image |

---

## Accessibility

### Standards

- Target: **WCAG 2.2 Level AA**
- Minimum colour contrast: 4.5:1 (text), 3:1 (UI elements)

### Implementation

- Semantic HTML5 throughout
- Logical heading hierarchy (single H1 per page)
- Visible `:focus-visible` states on all interactive elements
- `aria-label` on icon-only buttons
- `aria-expanded` on accordions and mobile menu
- `aria-current="page"` on active nav links
- `role="dialog"` and `aria-modal` on mobile menu
- `alt` text on all meaningful images, `alt=""` on decorative images
- Form inputs paired with `<label>` and descriptive error messages
- Skip link: "Skip to main content" visible on focus
- `prefers-reduced-motion` respected — all animations disabled

---

## Breakpoints

| Name | Min Width | Container |
|------|-----------|-----------|
| xs | 320px | Full padding |
| sm | 640px | |
| md | 768px | |
| lg | 1024px | |
| xl | 1280px | |
| 2xl | 1440px | 1440px max |
| 3xl | 1920px+ | 1440px max |

---

## Icon System

Primary: **Lucide React** with inline SVG for custom cases

Common icons used:
- Heart — Daily Care, love, compassion
- Users — Community, family
- Star — Life Skills, excellence
- Shield / ShieldCheck — Safety, PDD, security
- Home — Home support, residential
- Globe — Cultural inclusion, community
- Briefcase — Work & Volunteer
- MapPin — Location, Calgary
- Phone — Contact
- Mail — Email
- ArrowRight — Navigation, CTAs
- CheckCircle2 — Success states, confirmations
- ChevronDown — Accordions, dropdowns
- Menu / X — Mobile navigation

---

## SEO Framework

### Page Title Structure
`[Page Topic] — Nisit Care Homes Inc.`

### Meta Description Length
Target 150–160 characters

### Schema.org Implementation
- `LocalBusiness` + `Organization` — root layout
- `Service` — individual service pages
- `FAQPage` — FAQ page
- `BreadcrumbList` — all pages

### Calgary Local SEO Keywords
- disability support Calgary
- family support Calgary
- PDD support Calgary
- FSCD support Calgary
- developmental disability Calgary
- children disability services Calgary
- community access support Calgary
- life skills support Calgary
- residential support Calgary
- senior home support Calgary

---

*Design system maintained by: Nisit Care Homes digital team*
