---
phase: 2
title: Content contract and data security
status: completed
priority: P1
dependencies:
  - 1
---

# Phase 2: Content contract and data security

## Overview

Make dynamic content match the shipped Reducto capability model and remove database writes from a public GET path. Preserve the frontend-safe DTO boundary while separating public marketing content from private document records.

## Requirements

- One canonical vocabulary: `parse`, `split`, `extract`, `edit`, `classify`.
- Backend response must include all fields required by `ReductoContent`, including landing sections and API previews.
- Seeding must run through migration/CLI, be idempotent, and never occur during a public GET.
- Public API returns only approved public content; documents, policies, audits, clauses, and comparisons require authentication/tenant authorization.
- Validate enums, allowed anchors, capability slugs, counts, and non-empty required collections.

## Architecture

`reducto-backend` owns persistence and maps records into a versioned public DTO. `src/data/reducto-content.ts` remains the only browser boundary. A schema/contract test consumes a real backend response and validates it with the same invariants used by the frontend. Public and private collection access policies are explicit.

## Related Code Files

- Modify: `reducto-backend/src/app/api/reducto-content/route.ts`.
- Modify: `reducto-backend/src/collections/SiteSettings.ts`, `WorkflowPhases.ts`, `UseCases.ts`, `GapAnalyses.ts`, `SchemaTemplates.ts`.
- Modify access rules: `Documents.ts`, `Policies.ts`, `Audits.ts`, `Clauses.ts`, `Comparisons.ts`, `Media.ts`.
- Modify: `src/data/reducto-content-validation.ts`, `src/data/reducto-content.ts`, `src/data/reducto-static-content.ts` only as needed for a shared versioned contract.
- Add: backend seed/migration or script and contract tests.

## Implementation Steps

1. Write a contract matrix comparing static DTO, backend mapping, UI assumptions, and test fixtures.
2. Replace stale Brief/Build/Check/Patch/Expand seed data with current capability content, or explicitly version and reject incompatible content.
3. Extract seed data from `GET /api/reducto-content`; make seed/migrations idempotent and observable.
4. Add explicit access policies: public read for site content only; authenticated/tenant-scoped access for business records; disable unauthorised writes/deletes.
5. Harden frontend validation and remove or gate the arbitrary `?apiUrl` test hook for non-test builds.
6. Add real API contract tests, malformed DTO tests, and access-control tests.

## Success Criteria

- [ ] Backend and static frontend show the same five capabilities and phase semantics.
- [ ] First public GET is read-only and safe under concurrent requests.
- [ ] Unauthenticated reads of private collections return 401/403 or an empty authorized result.
- [ ] Contract tests fail on stale labels, invalid anchors, missing previews, and invalid enums.
- [ ] Existing root E2E tests still pass with static fallback and real backend fixture.

## Risk Assessment

Changing seeded records can invalidate local D1 data. Use a versioned migration with an explicit reset/upgrade path; never silently delete user data.

## Security Considerations

Default-deny private collection reads. Add CORS allowlisting, cache-control for public DTOs, and rate limiting at the edge before exposing the backend publicly.
