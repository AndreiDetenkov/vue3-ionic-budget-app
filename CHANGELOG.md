# Changelog


## v1.5.0

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v1.4.0...v1.5.0)

### 🚀 Enhancements

- **theme:** Alias variables to DS v2 tokens and migrate BaseHeader and TabsPage ([620fc5a](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/620fc5a))
- **ui:** Migrate TotalAmountCard to DS v2 tokens with fluid single-line scaling ([8110a64](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8110a64))
- **ui:** Add UiMoney and UiCategoryAvatar primitives ([6dfb6b3](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/6dfb6b3))
- **ui:** Add UiDateDivider and UiEmptyState primitives ([11f6426](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/11f6426))
- **transactions:** Migrate TransactionsPage, TransactionList, and AllTransactionsModal to DS v2 ([a0cd505](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/a0cd505))
- **categories:** Migrate CategoriesForm to DS v2 with radiogroup a11y ([8325c0f](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8325c0f))
- **transactions:** Migrate Add/Update forms to DS v2 and update E2E ([a3c13f4](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/a3c13f4))
- **reports:** Migrate ReportsPage and BackupModal to DS v2 ([e5c1c9e](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/e5c1c9e))
- **reports:** Show loading skeletons while fetching report period ([b8bf88f](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/b8bf88f))

### 🩹 Fixes

- **ui:** Keep total amount card value on a single line ([f8946a2](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/f8946a2))
- **ui:** Increase fluid font scale in TotalAmountCard for medium screens ([ea4a819](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/ea4a819))
- **reports:** Harden reportStore grouping and clean up review findings ([558a759](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/558a759))
- **reports:** Address review findings for skeleton motion, tokens, layout, and E2E ([5f2bf70](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5f2bf70))

### 💅 Refactors

- **reports:** Extract ReportListSkeleton, add TotalAmountCard testids, verify loading in Android E2E ([9a0fdd4](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/9a0fdd4))

### 📖 Documentation

- **sdlc:** Require data-testid selectors in unit and E2E tests ([36f4075](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/36f4075))
- **sdlc:** Require parallel fresh-context review agents in REVIEW phase ([e0e5416](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/e0e5416))

### 🏡 Chore

- **ds:** Remove legacy CSS aliases, add stylelint guardrail, update docs ([19a4087](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/19a4087))
- **native:** Bump Android versionCode to 6 and versionName/MARKETING_VERSION to 1.5.0 ([d1a1d25](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/d1a1d25))

### ✅ Tests

- **reports:** Use data-testid selectors in report tests and E2E ([9d83049](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/9d83049))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v1.4.0

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v1.3.1...v1.4.0)

### 🚀 Enhancements

- **sync:** Show Firebase sync progress bar under main page headers ([27ad605](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/27ad605))
- **reports:** Reuse shared TotalAmountCard on ReportsPage ([f152d99](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/f152d99))

### 🩹 Fixes

- **storage:** Add crypto.getRandomValues UUID v4 fallback for HTTP live reload ([fe0ed5f](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/fe0ed5f))
- **e2e:** Ignore uiautomator UiAutomation teardown crash in logcat audit ([325f1cc](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/325f1cc))

### 💅 Refactors

- **sync:** Extract useCloudSyncIndicator composable and destructure BaseHeader props ([8adc1a3](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8adc1a3))

### 📖 Documentation

- **sdlc:** Require Android-only UI verification without desktop browser ([06b8030](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/06b8030))

### 🏡 Chore

- **skills:** Remove unused supabase entries from skills-lock.json ([2d1e484](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/2d1e484))
- **native:** Bump Android versionCode to 5 and versionName/MARKETING_VERSION to 1.4.0 ([42c2c9f](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/42c2c9f))

### ✅ Tests

- **e2e:** Verify TotalAmountCard rendering, text, and amounts on Android ([bf42e50](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/bf42e50))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v1.3.1

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v1.2.0...v1.3.1)

### 🚀 Enhancements

- **sync:** Auto-sync Firebase on launch, resume, online, and pull-to-refresh ([d8ce535](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/d8ce535))
- **sync:** Auto-sync Firebase on launch, resume, online, and pull-to-refresh ([#25](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/pull/25))
- **e2e:** Add automated Android emulator E2E runner and scenarios ([d99278a](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/d99278a))
- **transactions:** Enable swipe Edit and Remove in AllTransactionsModal ([3a2411d](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/3a2411d))

### 🩹 Fixes

- **auth:** Use native Google Sign-In on Android instead of web redirect ([8fe81d9](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8fe81d9))
- **sync:** Prevent inFlight deadlock on sync throw and harden auto-sync tests ([66e30be](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/66e30be))
- **android:** Export backup via native Filesystem/Share, relax file picker accept, and clear native Google auth on sign-out ([bf9ec6d](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/bf9ec6d))
- **sync:** Set initial lastPulledAt after empty-remote push and store snapshots and sync cursors in IndexedDB ([d6ee41a](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/d6ee41a))
- **e2e:** Harden Android E2E target guard, logcat audit, timezone handling, and CDP checks ([590ee62](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/590ee62))
- **e2e:** Ignore paired expected Capacitor bridge rejections in logcat audit ([3e62c19](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/3e62c19))
- Replace __dirname with import.meta.dirname and drop duplicate E2E build ([7982d7f](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7982d7f))
- **e2e:** Eliminate seedSnapshot race, validate CLI flags, and clean up runner ([7f7f335](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7f7f335))

### 💅 Refactors

- **storage:** Remove unused CSV import and dev auto-seeding ([9d27bc9](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/9d27bc9))
- **e2e:** Split Android E2E suite into independent specs and lib ([8710191](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8710191))

### 📖 Documentation

- Document Firebase env and Android Google Sign-In setup ([fcffd03](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/fcffd03))
- **sdlc:** Add Android Capacitor WebView checks to SPEC and REVIEW phases ([f08f5ed](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/f08f5ed))
- Remove obsolete capability map and CSV import references ([c24a5cd](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c24a5cd))
- **e2e:** Document Android emulator E2E test runner ([72403e9](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/72403e9))
- Update readme file ([5711099](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5711099))

### 🏡 Chore

- **android:** Bump versionCode to 3 and versionName to 1.3.0 ([47a716b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/47a716b))
- Update build.gradle ([e72abe8](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/e72abe8))
- **android:** Bump versionCode to 4 and versionName to 1.3.1 ([ea02183](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/ea02183))
- Remove obsolete transactions_rows.csv entry from .gitignore ([cc3fae9](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/cc3fae9))
- Update pnpm dependencies ([76bedc4](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/76bedc4))
- **skills:** Convert docs/agents/sdlc.md into sdlc workspace skill ([2036c83](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/2036c83))
- **ios:** Bump MARKETING_VERSION to 1.3.1 ([3c6b245](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/3c6b245))

### ✅ Tests

- **e2e:** Add Android E2E helper parsers, fixtures, and unit tests ([264d381](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/264d381))
- **ui:** Add data-testid attributes for Android E2E selectors ([56431af](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/56431af))
- **e2e:** Cover swipe Edit and Remove in AllTransactionsModal ([b66c711](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/b66c711))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>
- Andrei Detenkov ([@AndreiDetenkov](https://github.com/AndreiDetenkov))

## v1.2.0

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v1.1.0...v1.2.0)

### 🚀 Enhancements

- **storage:** Add persistent local-first storage adapter ([#19](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/pull/19))
- **storage:** Add JSON backup, CSV import, remove Supabase, and switch to local-first storage ([#21](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/pull/21))
- **storage:** Add Firebase Firestore delta-sync and Google Sign-In ([#24](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/pull/24))

### 📖 Documentation

- Remove agent guidance docs ([c8ca574](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c8ca574))
- Remove triage labels guidance ([5ac49bf](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5ac49bf))

### 🏡 Chore

- Remove local env file ([f835a8b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/f835a8b))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>
- Andrei Detenkov ([@AndreiDetenkov](https://github.com/AndreiDetenkov))

## v1.1.0

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v1.0.0...v1.1.0)

### 🚀 Enhancements

- Improve Vite build config with tree-shaking and chunk size limit adjustments ([5d06135](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5d06135))
- Add design assets for v1 and v2 ([19d393d](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/19d393d))
- Remove design assets for v1 and v2 ([868dabc](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/868dabc))
- Introduce design system v2 and semantic tokens ([a389709](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/a389709))
- Add v2 design templates ([782a1af](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/782a1af))

### 💅 Refactors

- **categories:** Collapse Category selection state into a single v-model seam ([#8](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/pull/8))
- **transactions:** Remove global transaction draft and isolate edit state ([#10](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/pull/10))
- **reports:** Deepen report period filtering and cross-tab sync ([#12](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/pull/12))
- **transactions:** Collapse transaction list transit state and remove dead utils ([#15](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/pull/15))

### 📖 Documentation

- Describe v1.0.0 release in changelog ([323a3a9](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/323a3a9))
- **agents:** Document SDLC lifecycle and agent-skills bindings ([#13](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/pull/13))

### 🏡 Chore

- Sync native app version to 1.0.0 in iOS and Android configurations ([3a34dcc](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/3a34dcc))
- Update Gradle to 9.6.0 and Android plugin to 9.4.1 ([d25469f](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/d25469f))
- Remove legacy Vite plugin and update dependencies ([67ea450](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/67ea450))
- Remove @tanstack/vue-query and update project documentation ([#17](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/pull/17))

### ❤️ Contributors

- Andrei Detenkov ([@AndreiDetenkov](https://github.com/AndreiDetenkov))
- Andrei.detenkov <a.detenkov@gmail.com>

## v1.0.0

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.17...v1.0.0)

First stable release. No code changes since v0.1.17.

From now on the project follows standard semver: `feat` commits bump the minor version, `fix` commits bump the patch version, and breaking changes bump the major version. Before 1.0.0, changelogen bumped features as patch releases because it treats `0.x` versions as unstable.

## v0.1.17

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.16...v0.1.17)

### 🚀 Enhancements

- Add Prettier support and update package scripts ([5302968](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5302968))
- Add verification hooks and pre-commit checks ([fb4a405](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/fb4a405))

### 🩹 Fixes

- Resolve typecheck errors ([c0ebd2e](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c0ebd2e))

### 💅 Refactors

- Reset category states on AddTransactionForm clear ([f84da4c](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/f84da4c))
- Add `creating` state and loader to improve transaction creation flow ([2e61f60](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/2e61f60))
- Replace IonButton with IonChip in UpdateItemModal and adjust styles ([5fc6b6a](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5fc6b6a))
- Update ReportListHeader styles and improve icon handling ([4b7d088](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/4b7d088))
- Remove type checking step from build script ([8cd961f](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8cd961f))

### 📖 Documentation

- Add CLAUDE.md with project guidelines and architecture details ([0e13264](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/0e13264))

### 🎨 Styles

- Format src with prettier ([709e7d0](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/709e7d0))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.16

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.15...v0.1.16)

### 💅 Refactors

- Change color if not active icons ([4d3ed38](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/4d3ed38))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.15

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.14...v0.1.15)

### 🚀 Enhancements

- Remove 'grocery' category icon ([defd479](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/defd479))

### 💅 Refactors

- Remove redundant PREDEFINED_ICONS constant ([83a6791](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/83a6791))
- Extract transaction item logic into TransactionListItem component ([ade5321](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/ade5321))
- Update AddTransactionForm with improved styles and state management ([45163b5](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/45163b5))
- Enhance AddTransactionForm layout and input styling ([8eb73f8](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8eb73f8))
- Improve input group layout and styling in AddTransactionForm ([afbd338](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/afbd338))
- Update styles in AddTransactionForm and CategoriesForm for consistency ([0caa4ed](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/0caa4ed))
- Adjust AddTransactionForm input and button styles for consistency ([097f9b4](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/097f9b4))

### 🏡 Chore

- Update Gradle wrapper to 9.5.0 and AGP to 9.3.0 ([459eb57](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/459eb57))
- **deps-dev:** Bump vite from 8.0.5 to 8.0.16 ([#4](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/pull/4))
- Bump version name to 1.3.1 in build.gradle ([d6a3b52](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/d6a3b52))
- Bump version name to 1.4.1 in build.gradle ([c26c9cd](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c26c9cd))
- Update pnpm-lock.yaml with latest dependency versions ([2943ccb](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/2943ccb))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.14

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.13...v0.1.14)

### 🚀 Enhancements

- Style tab bar ([a2ce6d2](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/a2ce6d2))
- Enhance tab bar styling and icons ([7639d91](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7639d91))
- Use utility function for category icon URLs ([8e9d881](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8e9d881))
- Enhance TransactionListItem styling ([68b19a0](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/68b19a0))
- Add 'clothes' category icon and update predefined icons list ([9ba982b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/9ba982b))
- Switch storage to sessionStorage and load category list in SlideListItem ([39056fe](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/39056fe))
- Add 'grocery' category icon ([273ecd1](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/273ecd1))

### 💅 Refactors

- Remove AppToast component and migrate to composable useToast ([7180b08](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7180b08))
- Add specific toast helpers for success and error messages ([8f4a5d2](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8f4a5d2))
- Remove unused `positionAnchor` property in toast helpers ([7010e96](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7010e96))
- Use `storeToRefs` for `loading` in TransactionForm ([b3b9098](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/b3b9098))
- Enhance function readability and imports in SlideListItem.vue ([701e6f6](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/701e6f6))
- Migrate category store to Composition API and simplify types ([44c3c5e](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/44c3c5e))

### 📖 Documentation

- Add documentation for toast notification system ([19a85ee](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/19a85ee))

### 🏡 Chore

- Add Gradle daemon JVM configuration ([55552fa](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/55552fa))
- Update android version code and name ([1cc29c6](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/1cc29c6))
- Update `vue-tsc` and related dependencies in lockfile ([a7fa53e](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/a7fa53e))
- Add category icons ([5d3b0a3](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5d3b0a3))
- Remove supabase skills ([155bbe2](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/155bbe2))
- Bump version name to 1.3.0 in build.gradle ([3909042](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/3909042))

### 🎨 Styles

- Adjust TotalAmount component padding for improved spacing ([79aa325](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/79aa325))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.13

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.12...v0.1.13)

### 🚀 Enhancements

- Enhance UI styles and improve progress bar visibility ([eae59aa](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/eae59aa))
- Restyle TotalAmount component and update font settings ([b26ccf2](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/b26ccf2))
- Improve UI styling and update dependencies ([1152305](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/1152305))
- Update TransactionListItem to use IonLabel and enhance styles ([3694cb3](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/3694cb3))
- Update AllTransactionsModal UI and styling ([bf021ca](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/bf021ca))
- Replace ion-button with ion-chip in AllTransactionsModal ([078f013](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/078f013))
- Refine transaction components styles ([3c171fb](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/3c171fb))
- Group recent transactions by date ([14869a0](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/14869a0))

### 💅 Refactors

- Replace ion-label with div in TransactionListItem ([14c061a](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/14c061a))
- Remove unused IonLabel component import. ([0d5d896](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/0d5d896))
- Migrate transaction store to Pinia setup syntax ([c1e2f7d](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c1e2f7d))

### 🏡 Chore

- Update dependencies ([b6b9cbb](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/b6b9cbb))
- Remove Vue Router navigation guard gotchas from skill library ([4cfa9d7](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/4cfa9d7))
- Configure pnpm-workspace and update pnpm version ([80bda70](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/80bda70))
- Update Vite chunk splitting ([34fe987](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/34fe987))
- Comment out .env.local variables and update Android run targets ([7833754](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7833754))
- Update theme variables ([8206574](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8206574))
- Import Manrope font in theme variables ([4465c93](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/4465c93))
- Bump app version to 1.2 in build.gradle ([6b07ac8](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/6b07ac8))

### ✅ Tests

- Add transaction store tests ([cda36d1](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/cda36d1))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.12

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.11...v0.1.12)

### 🚀 Enhancements

- Add Vue guides to the agent skills library ([cc360e4](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/cc360e4))
- Add comprehensive Supabase Postgres best practices documentation and skill definition ([868fba6](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/868fba6))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.11

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.10...v0.1.11)

### 🚀 Enhancements

- Upgrade Capacitor dependencies to v8.3.0 ([1fb97d7](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/1fb97d7))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.10

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.9...v0.1.10)

### 🚀 Enhancements

- Update project dependencies ([f70c240](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/f70c240))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.9

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.8...v0.1.9)

### 🚀 Enhancements

- Add launch_splash.xml for splash screen configuration ([a0f1a3e](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/a0f1a3e))
- Simplify transactions and reports components ([7e8d645](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7e8d645))
- Add report filters component and refactor date utilities ([2665dcd](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/2665dcd))
- Enhance ReportFilters with dynamic selection ([604dc9c](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/604dc9c))
- Enhance report filtering and update report store ([9de040d](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/9de040d))

### 💅 Refactors

- Streamline report store and improve naming clarity ([6fbdcbc](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/6fbdcbc))

### 🏡 Chore

- **release:** V0.1.8" ([665c312](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/665c312))
- Add .prettierignore and clean up unused imports ([6f64337](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/6f64337))
- Improve XML, Splash screen configurations & Capacitor dependencies ([12dbad5](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/12dbad5))
- Update Android resources and ESLint configuration ([2826edd](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/2826edd))
- Update strings.xml for app name capitalization ([ee01e9f](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/ee01e9f))
- Adjust launcher icon insets in adaptive icons ([eee0a5b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/eee0a5b))
- Update AndroidManifest formatting and cleanup resources ([955e43b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/955e43b))
- Update splash screen configurations and assets** ([2dee070](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/2dee070))
- **release:** V0.1.8 ([6f44701](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/6f44701))
- Adjust launcher icon foreground insets ([1fd4b9d](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/1fd4b9d))
- Remove outdated splash screen assets ([b6d1112](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/b6d1112))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.8

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.8...v0.1.8)

### 🚀 Enhancements

- Add launch_splash.xml for splash screen configuration ([a0f1a3e](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/a0f1a3e))

### 🏡 Chore

- **release:** V0.1.8" ([665c312](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/665c312))
- Add .prettierignore and clean up unused imports ([6f64337](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/6f64337))
- Improve XML, Splash screen configurations & Capacitor dependencies ([12dbad5](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/12dbad5))
- Update Android resources and ESLint configuration ([2826edd](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/2826edd))
- Update strings.xml for app name capitalization ([ee01e9f](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/ee01e9f))
- Adjust launcher icon insets in adaptive icons ([eee0a5b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/eee0a5b))
- Update AndroidManifest formatting and cleanup resources ([955e43b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/955e43b))
- Update splash screen configurations and assets** ([2dee070](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/2dee070))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.7

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.6...v0.1.7)

### 💅 Refactors

- **reports:** Modularize components and update typing for consistency ([7b4c245](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7b4c245))
- **reports:** Update ReportListHeader typing for improved clarity ([88e5702](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/88e5702))
- **ui:** Enhance TransactionsPage and TabsPage components ([4d7af49](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/4d7af49))
- **ui:** Enhance transaction components and visibility toggle ([5690f45](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5690f45))

### 🏡 Chore

- **gitignore:** Add `.orig` files from Android to ignore list ([80d4c82](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/80d4c82))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.6

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.5...v0.1.6)

### 💅 Refactors

- Reformat AndroidManifest.xml and enhance transaction UI styling for consistency ([3b9637e](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/3b9637e))
- **ui:** Enhance transaction modal logic and adjust UI styles ([41a7796](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/41a7796))
- **ui:** Replace ion-header with BaseHeader for better reusability ([e2ca7e2](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/e2ca7e2))
- **build:** Enhance build configuration with custom chunking and size warning ([218a4c6](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/218a4c6))
- **android:** Reformat AndroidManifest.xml for improved readability ([851fcbf](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/851fcbf))
- **ui:** Adjust ion-label and date styles for consistency ([812d772](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/812d772))
- **ui:** Replace ion-label with div for consistency and adjust styles ([70149c1](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/70149c1))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.5

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.4...v0.1.5)

### 💅 Refactors

- **android:** Reformat AndroidManifest.xml for improved readability and structure ([4f330fe](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/4f330fe))
- **android:** Update npm scripts to use 'ionic capacitor' commands for consistency ([1a0da2c](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/1a0da2c))
- Update Capacitor, dependencies, npm scripts, and UI enhancements ([5c5a86c](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5c5a86c))
- **ui:** Adjust transaction category color style for consistency ([9fd0745](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/9fd0745))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.4

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.3...v0.1.4)

### 💅 Refactors

- **android:** Update Capacitor dependencies and Java version compatibility ([42ed105](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/42ed105))
- Remove AppTabs component and related styles ([914f445](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/914f445))
- **ios/android:** Migrate to SPM from CocoaPods and update build tools dependencies ([3c01dae](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/3c01dae))
- Update Capacitor dependencies to latest versions ([c08bb55](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c08bb55))
- Update Capacitor dependencies to latest versions ([ae3a104](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/ae3a104))
- **ios-android:** Bump SDK versions and update Capacitor dependencies ([6dfb696](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/6dfb696))
- **ui:** Update Ion components and clean up unused styles ([97abc99](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/97abc99))
- **ui:** Improve Transactions UI and pass props to enhance component reusability ([450696f](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/450696f))
- **android:** Update AndroidManifest for improved configuration and bump dependency versions ([53cee28](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/53cee28))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.3

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.2...v0.1.3)

### 💅 Refactors

- Move TabsPage.vue out of core folder and update router path ([597d94d](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/597d94d))
- Re-enable AppRefresher and improve refresh functionality ([79f6711](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/79f6711))
- Update date format and adjust font size in TotalAmount component ([9ceb015](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/9ceb015))
- Reorganize supabase config structure and create reusable env utility ([0e8ea0a](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/0e8ea0a))
- Extract database types into separate file and update supabase client setup ([9eece9a](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/9eece9a))
- Switch dayjs locale from Russian to English in dates utility ([2f9be89](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/2f9be89))
- Update supabase imports structure and improve TotalAmount date label formatting ([6f0564d](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/6f0564d))
- Update categories types and supabase imports for improved clarity and consistency ([e2b3fd7](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/e2b3fd7))
- Rename Supabase API key env variable for consistency ([eb80141](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/eb80141))
- Update transaction store and related types for improved type safety and consistency ([fcd98be](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/fcd98be))
- Streamline transaction store and update date utilities for improved month-based filtering and type safety ([97fa11a](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/97fa11a))
- Update Transaction type to omit unused fields for improved type clarity ([7261c08](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7261c08))
- Enhance TransactionList with "See All" button and introduce modal for displaying full transactions list ([fb1ceb3](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/fb1ceb3))
- Extract transaction mapping logic to utility function and clean up unused code in TransactionsPage ([61beeb1](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/61beeb1))
- Add AllTransactionsModal component, improve transaction listing by date, and enhance modal integration ([ba01e04](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/ba01e04))
- Enhance transaction modals and lists with improved UI/UX and streamlined date formatting ([c2fe509](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c2fe509))
- Update transaction modals and lists with consistent toolbar styles and improved UI elements ([a861fe5](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/a861fe5))
- Enhance AllTransactionsModal and TransactionList with improved layout and event handling ([c512591](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c512591))
- Enhance type safety for category icons in form and report store ([3a6cba2](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/3a6cba2))
- Migrate ESLint config to TypeScript and update dependencies for improved maintainability ([b6af713](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/b6af713))
- Add keys to transactions loop, remove unused code, and clean up category API imports ([7751b98](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7751b98))

### 🏡 Chore

- Update dependencies in package.json and pnpm-lock.yaml ([b30fea5](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/b30fea5))
- Add @ionic/core dependency and update lock file ([5934ba7](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5934ba7))
- Add @tanstack/vue-query dependency and update pnpm-lock.yaml ([2da1f10](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/2da1f10))
- Integrate vue-query plugin and configure eslint for @tanstack/query ([b2fff24](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/b2fff24))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.2

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.1...v0.1.2)

### 🚀 Enhancements

- Display category report with icons ([d13d3ff](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/d13d3ff))
- List of transactions in separate categories ([c2ae575](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c2ae575))

### 💅 Refactors

- Update module's path ([f91ac39](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/f91ac39))

### 🏡 Chore

- Update dependencies ([b4e92bc](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/b4e92bc))
- Disable ionic refresher ([d8495bf](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/d8495bf))
- Package.json scripts update ([3d3cad1](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/3d3cad1))
- Update node/pnpm version ([eec4c4f](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/eec4c4f))
- Update dependencies ([5e73f03](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5e73f03))
- Update dependencies in package.json and pnpm-lock.yaml ([4a2d643](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/4a2d643))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>
- AndreiDetenkov <a.detenkov@gmail.com>

## v0.1.1

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.1.0...v0.1.1)

### 🚀 Enhancements

- Display list of categories with total amounts ([f500bc4](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/f500bc4))

### 🩹 Fixes

- Import path fixes ([40bbf58](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/40bbf58))
- Import path fixes ([0e27375](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/0e27375))

### 💅 Refactors

- Report by categories ([f644ab7](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/f644ab7))
- Add alias for reports module ([8e7960f](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8e7960f))
- Add public api index files ([d717305](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/d717305))
- Move types into types.ts, add aliases for modules path ([92d1ff6](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/92d1ff6))

### 🏡 Chore

- Update gradle in android studio ([433301b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/433301b))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.1.0

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.0.6...v0.1.0)

### 🚀 Enhancements

- ⚠️  New modular system ([bda1a54](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/bda1a54))

### 💅 Refactors

- Reorganize structure ([18bf4e8](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/18bf4e8))
- Remove cypress and e2e tests ([8a71a38](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8a71a38))
- Implement core folder ([862ae70](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/862ae70))
- Implement transactions module ([c91ae19](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c91ae19))
- Update path of transactions module ([a84fad3](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/a84fad3))
- Move features into the transactions module ([1a4eb32](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/1a4eb32))
- Updates in supabase config ([0815d84](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/0815d84))
- Implement categories module ([2ebf0bd](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/2ebf0bd))
- Implement reports module ([7b2dea2](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7b2dea2))

### 🏡 Chore

- Update libs ([c95e226](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c95e226))
- Update dependencies ([df65de6](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/df65de6))

#### ⚠️ Breaking Changes

- ⚠️  New modular system ([bda1a54](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/bda1a54))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.0.6

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.0.5...v0.0.6)

### 🚀 Enhancements

- Create update transaction action / api ([6e9c4cf](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/6e9c4cf))
- Add updating transaction modal ([5d462e9](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5d462e9))
- Updating transaction items ([2f07aa8](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/2f07aa8))
- Update transaction ([279d199](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/279d199))

### 💅 Refactors

- Move slider item to feature and rename ([1b8e425](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/1b8e425))
- Slide item methods refactoring ([3032c2c](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/3032c2c))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.0.5

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.0.4...v0.0.5)

### 🩹 Fixes

- Remove deprecated meta tag ([9950b12](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/9950b12))
- Fetch categories if it aren't in storage ([6f63c8b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/6f63c8b))

### 💅 Refactors

- Small improvements ([f1ecf68](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/f1ecf68))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.0.4

[compare changes](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/compare/v0.0.3...v0.0.4)

### 🚀 Enhancements

- Save categories into storage ([fbc602a](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/fbc602a))
- Calculate value of transactions by category ([d0cc734](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/d0cc734))

### 💅 Refactors

- Change tabs order ([ef55f81](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/ef55f81))
- Rename tabs to AppTabs and move to shared ([026d4d6](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/026d4d6))
- Naming updates ([c8c42bc](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c8c42bc))

### 🏡 Chore

- Update libs version ([914153b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/914153b))
- Upgrade Gradle plugin version ([cbac397](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/cbac397))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>

## v0.0.3


### 🚀 Enhancements

- Implement get transactions api, define useTransactionStore ([accdf5a](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/accdf5a))
- Render list (last 10) of transactions ([6000b46](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/6000b46))
- Update tabs ([74d70a7](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/74d70a7))
- Update tabs ([50afbee](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/50afbee))
- Implement add new transaction ([f62fecb](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/f62fecb))
- Reformat code ([9cb13d7](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/9cb13d7))
- Styling transaction list items ([fa7bcc4](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/fa7bcc4))
- Implement total amount block ([6712d4d](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/6712d4d))
- Implement inputs for add transaction form ([0d5432d](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/0d5432d))
- Get Categories from server side ans save them in store ([fd259f9](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/fd259f9))
- Display categories cards list ([7be6701](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7be6701))
- Implement add new transaction functionality ([c147c3e](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c147c3e))
- Implement add new transaction functionality ([1730b1d](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/1730b1d))
- Implement development for ios ([ee17646](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/ee17646))
- Select all from categories ([d9cec12](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/d9cec12))
- Refactoring create and display transactions ([9687c5e](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/9687c5e))
- Update add transaction feature public api ([b2c0ed8](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/b2c0ed8))
- Update styles ([23a2530](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/23a2530))
- Implement refresher functionality ([8c084f3](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8c084f3))
- Small update structure ([b0e22ce](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/b0e22ce))
- Add segments component ([7149e8b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7149e8b))
- Implement range transaction requests ([e76c72c](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/e76c72c))
- Remove title from amount card ([7180175](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7180175))
- Fix eslint errors ([fa84688](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/fa84688))
- Update supabase request filters ([4df0c88](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/4df0c88))
- Small updates ([9b30c0a](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/9b30c0a))
- Implement app toast component, caegories form component ([e958455](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/e958455))
- Implement list item slide component ([7b24ce7](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7b24ce7))
- Implement removing transaction ([9d4d9eb](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/9d4d9eb))
- Save transaction filter unit in store, get transactions by unit range ([e87aa04](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/e87aa04))
- Add alert before removing ([5dcde1f](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5dcde1f))

### 💅 Refactors

- Update tabs navigation ([ddec2e1](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/ddec2e1))
- Update supabase create client, add env variables checker ([024e383](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/024e383))
- Update dates service ([a5628de](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/a5628de))
- Move category list into add transaction feature ([af537ea](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/af537ea))
- Update creating functionality ([ea710c1](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/ea710c1))
- Rename views, small updates ([431ae3d](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/431ae3d))
- Divide refresh view component ([c95b840](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c95b840))
- Divide transaction list item from transaction list ([a7f0c95](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/a7f0c95))
- Add transaction empty component ([8309047](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8309047))
- Divide transaction tabs into component ([a223c87](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/a223c87))
- Styling and clear code ([4b0b06c](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/4b0b06c))
- Add transaction form restructure ([6a69947](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/6a69947))
- Update getTransactionsByRange functionality ([dc678cc](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/dc678cc))

### 🏡 Chore

- Install supabase-js dependency and supabase types ([669b7a4](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/669b7a4))
- Reinstall all dependencies with pnpm ([3512466](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/3512466))
- Install dayjs library, create methods for work with dates ([7a11513](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7a11513))
- Add public api for supabase ([c54c450](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/c54c450))
- Add nvmrc file for node version manager ([7a51076](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/7a51076))
- Reorganaze structure ([2af7d4c](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/2af7d4c))
- Small updates ([8beae7f](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/8beae7f))
- Add sync script for ionic and prettier config ([16dd14e](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/16dd14e))
- Update cpacitor config ([99a5c93](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/99a5c93))
- Define supabase types ([82fb938](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/82fb938))
- Install pinia, update packages ([786cd1b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/786cd1b))
- Update server url, app-name in capacitor config ([14ff4e6](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/14ff4e6))
- Hide styles for dark theme ([5e6db3c](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5e6db3c))
- Pnpm update vite ([a55368b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/a55368b))
- Install node types ([62a83f0](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/62a83f0))
- Add android ([5ab660b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/5ab660b))
- Add android app files into git ([ca697d5](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/ca697d5))
- Upgrade dependencies ([0955cb6](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/0955cb6))
- Add devtools, display pinia in devtools ([4cd7149](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/4cd7149))
- Small updates ([a2c8557](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/a2c8557))
- Add capacitor android ([24e7c71](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/24e7c71))
- Update node and dependencies ([fd30e13](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/fd30e13))
- Generate android and ios App files ([e093008](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/e093008))
- Ios App files ([b8a7ab9](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/b8a7ab9))
- Creating app release ([0094a1e](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/0094a1e))
- Update .gitignore ([dd6181b](https://github.com/AndreiDetenkov/vue3-ionic-budget-app/commit/dd6181b))

### ❤️ Contributors

- Andrei.detenkov <a.detenkov@gmail.com>
- AndreiDetenkov ([@AndreiDetenkov](http://github.com/AndreiDetenkov))

