---
phase: 1
title: Backend release foundation
status: completed
priority: P1
dependencies: []
---

# Phase 1: Backend release foundation

## Overview

Restore a reproducible backend production build before enabling dynamic content. Resolve the root/backend workspace boundary, React/Next build mismatch, lockfile selection, and dependency advisories without changing the frontend deployment target.

## Requirements

- Backend build must complete through `pnpm run build`.
- Root and backend package managers must not resolve each other's lockfile or source tree.
- Keep `LOCAL_BUILD` behavior explicit; do not hide production failures behind local-only flags.
- Inventory and remediate high-risk direct/transitive dependencies, or document a time-bounded exception.

## Architecture

The backend remains a standalone Next.js/Payload app. Its build and runtime use `reducto-backend/pnpm-lock.yaml`, backend-local config, and Cloudflare bindings. The root static app continues to build independently with `package-lock.json`.

## Related Code Files

- Modify: `reducto-backend/package.json`, `reducto-backend/next.config.ts`, `reducto-backend/tsconfig.json`, `reducto-backend/pnpm-lock.yaml` (only if dependency updates are required).
- Inspect/modify: `reducto-backend/src/payload.config.ts`, root `package.json`, root `tsconfig.json`.
- Add tests only where the build fix needs a regression seam.

## Implementation Steps

1. Reproduce the failing backend build and capture the exact module/version graph for `useContext` failure.
2. Confirm backend commands execute from `reducto-backend` without selecting the root lockfile.
3. Align compatible Next.js/React/Payload versions and remove accidental cross-app resolution.
4. Run backend lint, type/build, local start, and `/api/reducto-content` smoke checks.
5. Run dependency audit; upgrade safe direct dependencies and record any unavoidable transitive exceptions.

## Success Criteria

- [ ] `pnpm run build` exits 0 in `reducto-backend`.
- [ ] No root lockfile warning appears during backend build.
- [ ] Backend local start serves `/api/reducto-content`.
- [ ] Lint has zero errors; warnings are either removed or documented.
- [ ] Root build remains green after backend changes.

## Risk Assessment

Version alignment can cause Payload admin/runtime regressions. Mitigate with the existing admin E2E plus a clean install in CI before accepting upgrades.

## Security Considerations

Do not paste `.env` values, `test.env`, Cloudflare IDs, or secrets into plan artifacts or logs.
