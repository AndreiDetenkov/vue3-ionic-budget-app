---
name: sdlc
description: Repository SDLC workflow and skill bindings for vue3-ionic-budget-app. Use when starting any feature, refactor, or bugfix task, or moving through Define (spec/issue), Plan, Build, Verify, Review, or Ship (PR/commit).
---

# SDLC & Agent Skills Bindings

Start every task with `using-agent-skills` and route work through its **Skill Discovery** tree and **Lifecycle Sequence**. Complete each phase and its verification gate in order.

```text
  DEFINE          PLAN           BUILD          VERIFY         REVIEW          SHIP
 ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐
 │ Idea │ ───▶ │ Spec │ ───▶ │ Code │ ───▶ │ Test │ ───▶ │  QA  │ ───▶ │  Go  │
 │Refine│      │  PRD │      │ Impl │      │Debug │      │ Gate │      │ Live │
 └──────┘      └──────┘      └──────┘      └──────┘      └──────┘      └──────┘
  /spec          /plan          /build        /test         /review       /ship
```

## Phase & Skill Bindings for This Repository

| Phase | Diagram Command | Direct Skills (`agent-skills`) | Repository Binding (`vue3-ionic-budget-app`) |
| --- | --- | --- | --- |
| **1. DEFINE** (`Idea / Refine`) | `/spec` | `interview-me`, `idea-refine`, `spec-driven-development`, `constraint-driven-development` | Read `GLOSSARY.md` and `docs/adr/` first. Surface explicit `ASSUMPTIONS` before writing specs or code. Check Android/Capacitor WebView constraints upfront (no web-only OAuth popup/redirect, `blob:`-downloads, overly strict `<input accept>` MIME filters, or unverified WebView APIs). Publish specs in Russian **exclusively** inside the target GitHub Issue via `gh issue create` / `gh issue edit` — never create local spec files (`docs/specs/`, `SPEC.md`). |
| **2. PLAN** (`Spec / PRD`) | `/plan` | `planning-and-task-breakdown` | Append the task breakdown and verification checkboxes (`- [ ]`) in Russian directly to the same GitHub Issue (never in `tasks/plan.md` or `tasks/todo.md`). Apply the `ready-for-agent` label (`gh issue edit <n> --add-label "ready-for-agent"`). |
| **3. BUILD** (`Code / Impl`) | `/build` | `incremental-implementation`, `frontend-ui-engineering`, `api-and-interface-design`, `source-driven-development`, `doubt-driven-development`, `context-engineering` | Also load the matching workspace skills in `.agents/skills/` (`vue-best-practices`, `vue-pinia-best-practices`). Access persistence exclusively through the `BudgetStorage` port (`useStorage()`). Deliver in thin, verifiable vertical slices. |
| **4. VERIFY** (`Test / Debug`) | `/test` | `test-driven-development`, `debugging-and-error-recovery`, `android-device-hub` | Also load `.agents/skills/vue-testing-best-practices` (and `vue-debug-guides` when debugging). Follow strict Red → Green → Refactor. Inject `createInMemoryStorage(seed)` via `setStorage()` in unit/component tests. **Stable test selectors:** always use `data-testid="..."` (kebab-case) to query elements in unit/component and Android E2E tests — never couple tests to CSS classes or fragile DOM/slot structure; add `data-testid` to components when missing. Run `pnpm test:unit run`, `pnpm typecheck`, `pnpm lint`, and `pnpm format` after every slice. **Android-only UI verification:** this app is built as an APK and used exclusively on Android — never verify UI or take screenshots in a desktop/web browser; always check on an Android device/emulator (`pnpm test:android`, `adb`). |
| **5. REVIEW** (`QA / Gate`) | `/review`, `/code-simplify` | `code-review-and-quality`, `code-simplification`, `security-and-hardening`, `performance-optimization` | **Always** launch independent fresh-context review subagents in parallel before merge, passing each the exact list of changed files and diff scope: (1) `code-reviewer` — five-axis `code-review-and-quality` + `code-simplification` + Android/Capacitor WebView regression audit (no web-only OAuth popup/redirect, `blob:`-downloads on native, strict file-input MIME traps, or unverified WebView APIs, plus `prefers-reduced-motion` and DS v2 token compliance); (2) `security-auditor` — `security-and-hardening` audit (XSS, trust boundaries, WebView security, no leaked test hooks or unreviewed dependencies); (3) `web-performance-auditor` — `performance-optimization` audit (CLS/layout stability, rendering/animation cost on Android WebView, reactivity/DOM churn). Resolve all `Critical` and `Required` findings and re-run verification before moving to `6. SHIP`. |
| **6. SHIP** (`Go / Live`) | `/ship`, `/pr` | `git-workflow-and-versioning`, `pr`, `shipping-and-launch`, `documentation-and-adrs`, `deprecation-and-migration`, `ci-cd-and-automation`, `observability-and-instrumentation` | Branch from `main` using `<type>/<slug>` (`feat/...`, `refactor/...`, `fix/...`). Make atomic Conventional Commits and report `CHANGES MADE` / `THINGS I DIDN'T TOUCH`. Before opening a PR: mark completed checkboxes (`- [x]`) in the GitHub Issue via `gh issue edit`, push the branch, and create the PR via `gh pr create` using the `/pr` template (`## Summary`, `## Evidence`, `## Merge Danger`) with an English title, Russian body, and `Closes #<issue>`. Update `GLOSSARY.md` / `docs/adr/` when domain terms or architectural decisions change. |
