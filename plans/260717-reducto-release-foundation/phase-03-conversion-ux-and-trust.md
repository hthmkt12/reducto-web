---
phase: 3
title: Conversion UX and trust
status: completed
priority: P2
dependencies:
  - 2
---

# Phase 3: Conversion UX and trust

## Overview

Turn the existing editorial landing page into a measurable first conversion path without introducing a full application. Keep the warm-paper visual system, but replace anchor loops and decorative API previews with one concrete action and enough proof to support evaluation.

## Requirements

- Choose one primary CTA: request access/demo, or a small sample-document flow; do not build both initially.
- `Contact sales`, `Try your own`, and `View API` must resolve to real destinations or an explicit unavailable state.
- Clarify nav labels and section semantics (`Industries`, `API`, `Pricing`, `Contact`).
- Add proof around sample input/output, evidence traceability, scale claim, security posture, and expected next step.
- Preserve mobile no-overflow behavior, keyboard navigation, reduced-motion support, and readable table semantics.
- Add basic SEO/social metadata and event instrumentation for CTA funnel steps.

## Architecture

Keep CTA state local to the frontend. Use a small frontend-safe DTO for contact/demo configuration if content is dynamic. Do not import backend code or add a client-side CMS SDK. Analytics events should be emitted from one narrow helper with no document contents or secrets.

## Related Code Files

- Modify: `src/components/top-nav.tsx`, `editorial-hero.tsx`, `site-footer.tsx`, `landing-sections.tsx`, `workflow-panels.tsx`.
- Modify: `src/data/reducto-static-content.ts` and content contract only for approved copy/links.
- Modify: `src/app/layout.tsx` for metadata; `src/styles/base.css`, `responsive.css`, and relevant component styles for focus/reduced motion.
- Add/modify: root Playwright tests for CTA, semantics, and keyboard/mobile behavior.

## Implementation Steps

1. Select the single primary conversion event and define its success metric.
2. Replace dead footer/anchor-loop actions with the selected destination and explicit success/error states.
3. Correct nav/section naming and add trustworthy product proof without inventing unsupported claims.
4. Fix table ARIA column order, visible focus states, reduced motion, and mobile interaction affordances.
5. Add title/description/canonical/Open Graph metadata and CTA analytics events.
6. Add E2E coverage for the primary path at desktop, mobile, keyboard, and network-failure conditions.

## Success Criteria

- [ ] A new visitor can complete the primary CTA without dead-end scrolling.
- [ ] CTA conversion event is observable without capturing document content.
- [ ] All primary nav labels match their destination section.
- [ ] Accessibility smoke checks cover focus, table semantics, and reduced motion.
- [ ] `npm run test:e2e` and production smoke remain green.

## Risk Assessment

Adding a form or upload flow can expand scope into backend/auth/payment work. Keep the first version to one low-risk action and defer authenticated processing until conversion evidence exists.
