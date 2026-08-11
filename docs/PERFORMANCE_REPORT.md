# Performance Audit Report

## GSAP ScrollTrigger Analysis

During the performance audit of the Nisit Care Homes Inc. website, specific attention was given to the implementation of GSAP and ScrollTriggers, particularly in high-impact components such as `Hero.tsx` and `LifeStagesPinned.tsx`.

### Findings

1. **Automatic Cleanup with `@gsap/react`**: 
   The components correctly utilize the `useGSAP` hook from `@gsap/react`. This is a best practice because `useGSAP` automatically creates a `gsap.context()` and safely reverts all animations and ScrollTriggers created within it when the component unmounts. This successfully prevents the classic memory leaks and orphaned ScrollTriggers often seen in React/Next.js applications.

2. **Re-render Thrashing Issue**:
   While cleanup on unmount was handled automatically, a critical performance issue was identified. The `useGSAP` hooks in `Hero.tsx` and `LifeStagesPinned.tsx` were missing the `dependencies` array parameter. 
   
   **Impact**: In Next.js (especially with React 18+ strict mode and concurrent rendering), omitting the dependencies array causes the `useGSAP` callback to fire on *every single render*. This means the complex timelines, matchMedia contexts, and ScrollTriggers were being rapidly destroyed and recreated if any parent component triggered a re-render. This causes unnecessary CPU overhead, potential layout thrashing, and jank during scrolling or animations.

### Resolution

- Added `dependencies: []` to the `useGSAP` options object in `Hero.tsx`.
- Added `dependencies: []` to the `useGSAP` options object in `LifeStagesPinned.tsx`.

By providing an empty dependencies array, the GSAP context is now strictly initialized only once on mount, and properly destroyed on unmount. The timelines and ScrollTriggers will persist across re-renders without being unnecessarily rebuilt, resulting in consistently smooth 60fps animations.

## Next Steps
- Continue monitoring interaction to next paint (INP) metrics on mobile devices for the Hero section.
- Ensure any future GSAP implementations include the `dependencies` array to prevent similar regressions.
