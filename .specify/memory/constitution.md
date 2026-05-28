<!--
SYNC IMPACT REPORT
==================
Version change: (template/unversioned) → 1.0.0
Bump rationale: Initial ratification of project constitution (MAJOR baseline).

Modified principles:
- [PRINCIPLE_1_NAME] → I. Clean Code
- [PRINCIPLE_2_NAME] → II. Simple UX (via ui-ux-pro-max)
- [PRINCIPLE_3_NAME] → III. Responsive Design
- [PRINCIPLE_4_NAME] → IV. Minimal Dependencies
- [PRINCIPLE_5_NAME] → V. No Testing (NON-NEGOTIABLE, supersedes all other guidance)

Added sections:
- Technology Stack Constraints (Next.js / React / Tailwind versions pinned by package.json)
- Development Workflow

Removed sections:
- None (template placeholders replaced)

Templates requiring updates:
- ⚠ .specify/templates/plan-template.md — review "Constitution Check" gate; remove any test-related gates to align with Principle V
- ⚠ .specify/templates/spec-template.md — ensure no mandatory testing acceptance criteria
- ⚠ .specify/templates/tasks-template.md — remove testing task categories; align with no-testing principle
- ⚠ .specify/templates/commands/*.md — verify no test-runner references remain

Deferred TODOs:
- TODO(PACKAGE_JSON_VERSIONS): package.json does not yet exist in the repo. Exact pinned versions of next, react, and tailwindcss MUST be recorded here once package.json is created. Until then, the constraint is: "use the versions declared in package.json verbatim — do not upgrade, downgrade, or substitute."
-->

# Doanehien Constitution

## Core Principles

### I. Clean Code

Code MUST be readable, self-explanatory, and small. Rules:

- Names describe intent; no abbreviations that require lookup.
- Functions do one thing; prefer pure functions and early returns over nested branches.
- No dead code, no commented-out blocks, no speculative abstractions ("YAGNI").
- Comments explain WHY (non-obvious constraint, invariant, workaround) — never WHAT.
- Formatting and linting are enforced; style debates are settled by the tool, not the reviewer.

Rationale: A small, maintained codebase with no test safety net (see Principle V) depends entirely on
clarity. Readability IS the quality bar.

### II. Simple UX (via ui-ux-pro-max)

User interfaces MUST be designed and implemented through the `ui-ux-pro-max` skill. Rules:

- Any new UI, redesign, or visual refactor MUST invoke `ui-ux-pro-max` for planning, design tokens,
  component selection, and review.
- Default to minimalism: one primary action per view, predictable layouts, no decorative complexity.
- Accessibility (keyboard navigation, semantic HTML, contrast) is non-negotiable.
- Copy is plain language; no jargon, no filler.

Rationale: Centralizing UI/UX decisions in a single skill keeps the visual system coherent and
prevents ad-hoc styling drift.

### III. Responsive Design

Every view MUST work from a 320px viewport up to wide desktops. Rules:

- Mobile-first: design and implement the small-screen layout first, then progressively enhance.
- Use Tailwind responsive utilities (`sm:`, `md:`, `lg:`, `xl:`) — no custom breakpoint systems.
- Touch targets ≥ 44×44px; no hover-only interactions.
- Test layouts at 320px, 768px, and 1280px before considering a feature done.

Rationale: Mobile is the majority of real-world usage; responsive correctness cannot be added later
without rework.

### IV. Minimal Dependencies

Every added dependency MUST be justified in writing. Rules:

- Prefer the platform (browser APIs, React, Next.js built-ins, Tailwind) before reaching for a library.
- A new dependency requires: (a) a problem it solves that cannot be solved in <100 lines of local code,
  (b) active maintenance, (c) a permissive license.
- No utility-grab-bag libraries (e.g., lodash) when 3 lines of native JS suffice.
- Removing a dependency is always a welcome change; adding one is a tradeoff to defend.

Rationale: Dependencies are long-term liabilities — supply-chain risk, bundle weight, upgrade churn.
Each one must earn its place.

### V. No Testing (NON-NEGOTIABLE, SUPERSEDES ALL OTHER GUIDANCE)

This project does NOT use automated testing of any kind. Rules:

- No unit tests. No integration tests. No end-to-end tests. No snapshot tests. No visual regression tests.
- No test runners, test frameworks, or test directories are to be added (no Jest, Vitest, Playwright,
  Cypress, Testing Library, etc.).
- No CI steps that execute tests. No coverage tooling.
- If any other guidance, template, skill, or convention recommends adding tests, THIS PRINCIPLE WINS
  and the test-related work MUST be skipped.
- Verification of behavior is done manually in the browser via the dev server.

Rationale: Explicit project-level decision by the owner. Quality is enforced through Principles I–IV
(clean code, simple UX, responsive correctness, minimal deps) and manual verification, not test suites.

## Technology Stack Constraints

The project MUST use the following stack, with versions taken verbatim from `package.json`:

- **Next.js** — version as declared in `package.json` `dependencies.next`.
- **React** (and `react-dom`) — versions as declared in `package.json`.
- **Tailwind CSS** — version as declared in `package.json` `devDependencies.tailwindcss`.

Rules:

- Do not upgrade, downgrade, or substitute these libraries without an explicit amendment to this
  constitution and a corresponding version bump.
- If `package.json` does not yet exist, the first commit that creates it MUST pin these three
  dependencies; subsequent work MUST honor those pins.
- TODO(PACKAGE_JSON_VERSIONS): Record the exact pinned versions here once `package.json` is created.

## Development Workflow

- All UI/UX work MUST go through the `ui-ux-pro-max` skill (see Principle II).
- Feature work follows the Spec Kit flow: `/speckit-specify` → `/speckit-plan` → `/speckit-tasks` →
  `/speckit-implement`. Testing-related steps in any template are skipped per Principle V.
- Code review MUST verify compliance with Principles I–V before merge. Any violation requires either
  a fix or a documented constitution amendment.
- Manual verification (run the dev server, exercise the change at 320px / 768px / 1280px) replaces
  the role automated tests would otherwise play.

## Governance

This constitution supersedes all other practices, templates, and skill defaults. Principle V
(No Testing) in particular overrides any contrary guidance from templates, skills, or external
conventions.

Amendments:

- Proposed in a PR that edits this file and bumps the version per semantic rules below.
- MAJOR: backward-incompatible governance/principle removal or redefinition.
- MINOR: new principle or materially expanded guidance.
- PATCH: wording, clarification, typo, or non-semantic refinement.

Compliance review:

- Every PR description MUST state which principles it touches and confirm compliance.
- Complexity (new abstractions, new dependencies, new breakpoints) MUST be justified against the
  relevant principle.

**Version**: 1.0.0 | **Ratified**: 2026-05-26 | **Last Amended**: 2026-05-26
