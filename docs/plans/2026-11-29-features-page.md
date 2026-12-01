# Features page and launch-ready copy: implementation plan

**Goal:** Describe every specified KeyGnosys capability on the site as built, and show "Coming soon!" with a projected date on every download call-to-action until the first release exists.

**Architecture:** The projected date is one constant in a client-safe module, so the static CTA and the client CTA script use the same value. Feature copy lives in one data file, rendered by a new `/features/` page. Home and Teams get copy edits only. The 3D scene is not touched.

**Tech Stack:** Astro 7, TypeScript, Vitest, Playwright.

**Spec:** `docs/specs/2026-11-29-features-page-design.md`

## Global Constraints

- Feature copy names no operating system: no `Windows`, `Linux` or `macOS` in `src/data/features.ts` or the new home/teams copy.
- Present tense, as built. No "planned", "coming", "roadmap" or "soon" in feature copy. "Coming soon!" appears only in the no-release CTA and on `/download/`.
- The projected date is `2027-01-01`, shown as `January 1, 2027`.
- No new external resources. `check:static`, `check:platforms`, `check:budget` and `check:lighthouse` (95 or more) still pass.
- Trust claims, `/trust/` and the 3D scene (`src/scripts/keyboard-scene.ts`, `home.ts`, `home.css`) are not modified.
- Commits carry no AI attribution lines.

## Review Focus

- **The projected date passes with no release yet:** the CTA must not show a date in the past. Covered in Task 1 (`selectCta` gets `now`).
- **Time zones:** `2027-01-01` must not render as December 31, 2026 for visitors west of UTC. Covered in Task 1 (format in UTC).
- **Home cards at the smallest immersive viewport (768×640) and the flat layout (375×667):** the added lines must not push the CTA or text off screen. Covered in Task 3 (e2e visibility checks at both sizes).
- **A release exists:** the fixture-release e2e build must still show real download buttons and no "Coming soon!". Covered in Task 1 (e2e assertion).
- **No JavaScript:** the static CTA must already carry the date. Covered in Task 1 (`staticCtaList` test).

---

### Task 1: Projected date and the "Coming soon!" CTA

**Files:**
- Create: `src/config/launch.ts`
- Modify: `src/lib/format.ts`, `src/lib/os.ts`, `src/scripts/download-cta.ts`, `src/pages/download.astro`
- Test: `tests/unit/os.test.ts`, `tests/unit/format.test.ts`, `tests/e2e/cta.spec.ts`

**Interfaces:**
- Produces: `PROJECTED_RELEASE: string` (`'2027-01-01'`) in `src/config/launch.ts`; `formatLongDate(iso: string): string` in `src/lib/format.ts`; `noReleaseLabel(now: Date): string` and `selectCta(os, release, now = new Date())` in `src/lib/os.ts`.

- [ ] **Step 1: Write the failing tests**
  - `format.test.ts`, `formatLongDate('2027-01-01') === 'January 1, 2027'`, independent of the process TZ (format with `timeZone: 'UTC'`).
  - `os.test.ts`: replace the no-release expectation with `{ kind: 'no-release', label: 'Coming soon! Projected release: January 1, 2027', href: SOURCE_URL, linkLabel: 'Follow development on GitHub' }` for `now = new Date('2026-11-29T12:00:00Z')`.
  - `os.test.ts`, `noReleaseLabel(new Date('2027-01-02T00:00:00Z')) === 'Coming soon!'` (date passed: no stale date). `noReleaseLabel(new Date('2027-01-01T23:00:00Z'))` still shows the date.
  - `os.test.ts`: `staticCtaList(null, now)` equals `[selectCta('windows', null, now)]`.
- [ ] **Step 2: Run `npx vitest run tests/unit/os.test.ts tests/unit/format.test.ts`.** Expected: FAIL.
- [ ] **Step 3: Implement.** `staticCtaList(release, now = new Date())` builds its no-release entry through `noReleaseLabel(now)`. The date counts as passed after the end of `PROJECTED_RELEASE` in UTC. `download-cta.ts` needs no change beyond what `selectCta`'s default `now` gives it. Check that.
- [ ] **Step 4: Update `/download/`'s no-release branch.**
  - h1 `Coming soon!`
  - lede `The first release is projected for January 1, 2027. KeyGnosys is built in the open, so you can follow every change as it lands.` (date from `formatLongDate(PROJECTED_RELEASE)`, and omit that sentence when `noReleaseLabel(new Date())` is `'Coming soon!'`).
  - Primary button `Follow development on GitHub ↗` to `SOURCE_URL`.
  - Secondary link `See everything it does →` to `/features/`.
- [ ] **Step 5: e2e.** In `cta.spec.ts`, with the fixture release, the page has no text `Coming soon!`.
- [ ] **Step 6: Run `npm test` and `npx playwright test tests/e2e/cta.spec.ts`.** Expected: PASS.
- [ ] **Step 7: Commit** `feat(download): coming-soon CTA with a projected release date`.

### Task 2: The `/features/` page and nav entry

**Files:**
- Create: `src/data/features.ts`, `src/pages/features.astro`, `tests/unit/features.test.ts`
- Modify: `src/config/site.ts` (`navItems`), `tests/unit/site-config.test.ts`, `tests/e2e/helpers.ts` (`ROUTES`), `tests/e2e/pages.spec.ts`

**Interfaces:**
- Produces: `interface Feature { title: string; body: string }`, `interface FeatureGroup { id: string; eyebrow: string; title: string; lede: string; items: Feature[] }`, `export const featureGroups: FeatureGroup[]`.

- [ ] **Step 1: Write the failing tests**
  - `features.test.ts`:
    - the group ids are exactly `['map', 'layer', 'yours', 'share']`;
    - every group has at least 3 items;
    - no text in any group matches `/\b(windows|linux|macos)\b/i` or `/\b(coming|soon|planned|roadmap)\b/i`;
    - the `yours` items include titles matching `/macro/i`, `/per-program/i`, `/binding editor/i` and `/layout editor/i`;
    - the `share` items include `/export/i` and `/import/i`.
  - `site-config.test.ts`: the labels are `['Download', 'Features', 'Trust', 'Teams', 'GitHub']`.
  - `pages.spec.ts`: add `'/features/'` to `ROUTES`. A test checks that `/features/` shows h2s `The map`, `The CapsLock layer`, `Make it yours` and `Share your setup`.
- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Write `featureGroups`.** The inventory is exactly the spec's §"The feature inventory", one item per bullet group there. Titles are short bold phrases, and bodies are one or two sentences in the voice of the existing home copy.
- [ ] **Step 4: Write `features.astro`.** Use the `Base` layout, `wrap page`, `eyebrow`, `lede`, and per group a `section id={g.id}` with `.grid` of `.card`s (the existing `teams.astro` pattern). Close with a CTA block: `<DownloadCta />` and `Configs` / `Trust` links.
- [ ] **Step 5: Add `Features` to `navItems`** after `Download`.
- [ ] **Step 6: Run `npm test`, `npm run build` and `npx playwright test tests/e2e/pages.spec.ts`.** Expected: PASS.
- [ ] **Step 7: Commit** `feat: features page listing every capability`.

### Task 3: Home and Teams copy

**Files:**
- Modify: `src/pages/index.astro` (cards 1 and 2 only), `src/pages/teams.astro`
- Test: `tests/e2e/home.spec.ts`, `tests/e2e/pages.spec.ts`

- [ ] **Step 1: Write the failing e2e tests**
  - Home has a link named `See everything it does` to `/features/`.
  - Home text contains `Record macros` and `Share your setup`.
  - At viewports 768×640 and 375×667, the home `See everything it does` link and the CapsLock card's macro line are visible once their card is shown. Use the existing home helpers for moving between cards.
  - `/teams/` has `section#sharing` with an h2 matching `/share/i`.
- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Edit the home cards.**
  - "Why it's different": add a bullet `Remap any key.`, `Click Define, click a key, pick what it does. It applies at once.`
  - Add a bullet `Share your setup.`, `Export your layer and macros to one file. A teammate drops it on the keyboard, previews every change, and can undo it.`
  - Then a `ov-links fine` line with `See everything it does →` to `/features/`.
  - CapsLock card: below the home row, a `lede` line `Record macros, keystrokes and mouse alike, and put them on the layer for every app or just one.`
- [ ] **Step 4: Teams.** After the offerings grid, add `section#sharing`, h2 `Share one setup across the team`. The body says this: build the layer and the macros once, export them to one file, and everyone imports it by dropping it on the keyboard. Importing previews each change and keeps a backup. There's a `Talk to us →` link to `#contact`.
- [ ] **Step 5: Run `npx playwright test`.** Expected: PASS. Take screenshots of home cards 1 and 2 at both viewports into the scratchpad and look at them.
- [ ] **Step 6: Commit** `feat(home, teams): remapping, macros and sharing copy`.

### Task 4: Whole-branch verification

- [ ] Run `npm test`, `npx playwright test`, `npm run typecheck`, `npm run check:static`, `npm run check:platforms`, `npm run check:budget` and `npm run check:lighthouse`. Expected: all pass, and Lighthouse records 95 or more locally (CI variance is issue #2).
- [ ] Amend the spec's "lives in one setting" line to name `src/config/launch.ts` (client-safe, unlike `site.ts`). Commit `docs: features page plan and spec note`.
