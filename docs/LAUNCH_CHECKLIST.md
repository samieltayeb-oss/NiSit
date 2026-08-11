# Pre-Launch Checklist

## SPRINT 4 Final Premium Pass

- [x] **CEO Presentation Route**: Built the interactive 10-step sales pitch at `/presentation`.
  - [x] Demonstrates Before/After and "Care In Motion" experience.
  - [x] Removed all pricing and technical jargon (e.g., "React Server Components").
  - [x] Split into Server Component with `noindex` metadata and Interactive Client Component.
- [x] **Performance Audit**: GSAP ScrollTriggers.
  - [x] Verified `@gsap/react` `useGSAP` hooks automatically clean up on unmount.
  - [x] Fixed re-render thrashing bug by adding `dependencies: []` to `Hero.tsx` and `LifeStagesPinned.tsx`.
- [x] **Documentation**: 
  - [x] Written `PERFORMANCE_REPORT.md`.
  - [x] Written `LAUNCH_CHECKLIST.md`.

## Standard Launch Requirements

- [x] Responsive layout verified across mobile, tablet, and desktop viewports.
- [x] Accessibility (WCAG 2.2 AA) checks passed (focus states, contrast, reduced motion).
- [x] SEO architecture finalized (LocalBusiness schema, metadata).
- [x] Brand colors (Primary #ff8648, Secondary #065f46) correctly applied globally.
- [x] Contact information matches requirements:
  - Phone: 825-882-3404
  - Address: 163 Falwood Way NE, Calgary, AB T3J 1A8
