# NISIT CARE HOMES — MOBILE AUDIT & MATRIX

## Overview
Comprehensive forensic audit of all 14 routes across mobile (320px–430px) and tablet (768px–1024px) viewports.

| Route | Viewports Audited | Status | Identified Touch & Responsive Defects |
|---|---|---|---|
| `/` (Homepage) | 320, 360, 375, 390, 393, 414, 430, 768, 820, 1024 | NEEDS REFINEMENT | Hero text overlay height on 320px; sticky action bar needed; Services ecosystem requires touch swipe cards; Journey line needs safe padding. |
| `/about` | 320–430, 768–1024 | NEEDS REFINEMENT | Mission statement text scaling on 360px; grid stacking needs edge-to-edge photography treatment on mobile. |
| `/services` | 320–430, 768–1024 | NEEDS REFINEMENT | Service grid needs touch card enhancement with clear tap targets; horizontal padding tightening on 320px. |
| `/services/daily-care` | 320–430, 768–1024 | PASS | Custom master hero scaling correctly. Needs safe area padding on bottom CTAs. |
| `/services/life-skills` | 320–430, 768–1024 | PASS | Grid converts cleanly. CTA button needs full-width treatment on mobile. |
| `/services/home-meal-support` | 320–430, 768–1024 | PASS | Clean single column. Icon size adjustments needed for 320px. |
| `/services/community-access` | 320–430, 768–1024 | PASS | Master hero crop verified. Need thumb-friendly CTA button height (54px). |
| `/services/work-volunteer` | 320–430, 768–1024 | PASS | Master hero crop verified. Bullet list spacing needs mobile adjustment. |
| `/services/residential-outreach` | 320–430, 768–1024 | PASS | Dark theme hero text scaling verified. |
| `/children-youth` | 320–430, 768–1024 | PASS | 2-col hero collapses cleanly; image position verified. |
| `/adult-support` | 320–430, 768–1024 | PASS | 2-col hero collapses cleanly. |
| `/senior-care` | 320–430, 768–1024 | PASS | 2-col hero collapses cleanly. |
| `/funding` | 320–430, 768–1024 | NEEDS REFINEMENT | Comparison/Explainer cards need mobile accordion or thumb-optimized stacked cards. |
| `/faq` | 320–430, 768–1024 | PASS | Framer Motion accordion works well. Touch targets need 48px+ height. |
| `/contact` | 320–430, 768–1024 | NEEDS REFINEMENT | ContactWizard step navigation on mobile needs virtual-keyboard safe spacing and bottom CTA pinning. |
| `/presentation` | 320–430, 768–1024 | PASS | Slide pitch deck converts to touch swipe/stacked presentation. |
| `/accessibility` | 320–430, 768–1024 | PASS | Text route collapses cleanly. |
| `/privacy` | 320–430, 768–1024 | PASS | Text route collapses cleanly. |

## Mobile Optimization Roadmap
1. **Hero Art Direction & Composition**: Ensure focal points (people/hands/caregivers) remain uncropped on small viewports (320px–390px). Use dynamic viewport units (`svh`/`dvh`).
2. **Mobile Navigation Sheet**: Ensure body scroll lock when open, focus trap, smooth staggered links, 48px+ touch targets, and inline expanders.
3. **Sticky Action Bar**: Implement persistent, non-intrusive `Call` + `Find Support` floating bar respecting `env(safe-area-inset-bottom)`.
4. **Touch-First Services Ecosystem**: Implement horizontal CSS scroll-snap carousel with peek cards for mobile.
5. **Touch-First Contact Wizard**: Thumb-friendly selection cards, step progress, input type attributes (`tel`, `email`, `autocomplete`), keyboard safety.
6. **Mobile Typography & Spacing System**: Fluid `clamp()` values and standardized horizontal padding (`px-5 sm:px-6`).
