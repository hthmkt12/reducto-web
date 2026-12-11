---
title: Reducto release foundation and conversion roadmap
description: >-
  Make the Payload backend deployable, align the content contract, protect
  private records, and turn the landing page into a measurable conversion
  funnel.
status: completed
priority: P1
branch: main
tags:
  - backend
  - api
  - security
  - frontend
  - ux
  - ci
blockedBy: []
blocks: []
created: '2026-07-17T11:03:04.479Z'
createdBy: 'ck:plan'
source: skill
---

# Reducto release foundation and conversion roadmap

## Overview

This plan addresses the highest-risk findings from the full codebase review. The frontend static build is healthy, but the backend production build fails, backend seed content diverges from the current Reducto capability model, business collections expose public reads, and the landing page has no real conversion action. Work is intentionally sequenced: release foundation first, contract/security second, conversion third, verification/docs last.

## Scope

In scope: backend build/dependency boundary, API DTO and seed lifecycle, access control, real content contract tests, conversion CTA surface, trust/SEO/accessibility improvements, CI and documentation truthfulness.

Out of scope: document-processing engine, billing, authentication product design, localization, multi-tenant CMS workflow, and large visual redesign.

## Design Decision

Recommended approach: stabilize the existing two-app architecture, keep the frontend-safe DTO boundary, and add only the minimum public conversion surface. Do not add a new service or replace Payload until the current contract and deployment path are reliable.

## Phases

| Phase | Name | Status |
|-------|------|--------|
| 1 | [Backend release foundation](./phase-01-backend-release-foundation.md) | Completed |
| 2 | [Content contract and data security](./phase-02-content-contract-and-data-security.md) | Completed |
| 3 | [Conversion UX and trust](./phase-03-conversion-ux-and-trust.md) | Completed |
| 4 | [CI verification and documentation](./phase-04-ci-verification-and-documentation.md) | Completed |

## Dependencies

- Existing static frontend and adapter in `src/data/`.
- Payload app and D1/R2 bindings in `reducto-backend/`.
- Current root Playwright suite and GitHub Actions workflow.
- No blocking unfinished plan was found; existing `plans/reports/` files are historical/untracked artifacts.

## Release Gates

- Root `npm run build`, `npm run test:e2e`, and `npm run test:smoke` pass.
- Backend `pnpm run build`, lint, API contract smoke, and integration tests pass.
- Backend response matches the same capability vocabulary as the static frontend.
- Private collections reject unauthenticated reads; public content remains readable.
- At least one CTA performs a real measurable action instead of an anchor loop.
