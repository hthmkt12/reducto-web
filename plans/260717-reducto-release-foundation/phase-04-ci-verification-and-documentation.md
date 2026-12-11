---
phase: 4
title: CI verification and documentation
status: completed
priority: P1
dependencies:
  - 1
  - 2
  - 3
---

# Phase 4: CI verification and documentation

## Overview

Make the release gates executable and bring docs, screenshots, roadmap, and repository hygiene back in sync with the implemented product.

## Requirements

- CI must test both root and backend apps, including the real content contract.
- Production smoke must run against a built artifact and a controlled local backend fixture where relevant.
- Documentation must distinguish current state, planned work, and historical reports.
- Remove or quarantine stale screenshots/log artifacts only with explicit ownership; do not delete user work silently.
- Add common-issue entries for the backend build failure and content/security boundary fixes after implementation.

## Architecture

Extend `.github/workflows/ci.yml` with separate root/backend jobs and explicit working directories. Keep static frontend deploy gated on root checks; backend deploy is independent and gated on backend checks. Docs remain under `docs/`; plan remains the source of implementation sequencing.

## Related Code Files

- Modify: `.github/workflows/ci.yml`, `README.md`, `docs/development-roadmap.md`, `docs/system-architecture.md`, `docs/project-changelog.md`, `docs/common-issues.md`.
- Inspect: `TEST_READY.md`, `TEST_INFRA.md`, `plans/reports/`, `public/screenshot.jpeg`.
- Add/modify: backend smoke/contract scripts and CI fixtures as required by Phases 1–2.

## Implementation Steps

1. Add backend lint/build/integration/contract stages with isolated dependency installation.
2. Add a matrix or reusable command block so local and CI verification use the same scripts.
3. Update README and roadmap from “complete” to evidence-backed current status and explicit next gates.
4. Record bugfix learnings using the required common-issues format.
5. Run all release commands and attach counts/results to the implementation handoff.

## Success Criteria

- [ ] CI fails when backend build or contract tests fail.
- [ ] Root and backend jobs use the intended lockfiles and working directories.
- [ ] Docs match current deployment targets and capability vocabulary.
- [ ] Smoke, E2E, lint, build, and contract results are reproducible locally.
- [ ] No secrets or local env contents are committed or published.

## Risk Assessment

CI changes may lengthen runtime or fail because Cloudflare bindings are unavailable. Use local bindings/fixtures for deterministic checks and keep deployment steps conditional on configured secrets.
