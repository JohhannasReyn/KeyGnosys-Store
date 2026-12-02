# Features page and launch-ready copy — design

Status: approach approved by the owner on 2026-11-29 (option A). This amends
`2026-10-02-website-design.md` §3 (page list) and the "no release exists" row.

## Intent

The site should be ready to launch the day the software ships, with no section
left to rewrite. So it describes KeyGnosys as specified (the app repo's
`docs/SPEC.md` and `docs/specs/`), written as finished, built features. The
software is built to match before launch.

## Goals

- A new `/features/` page that lists every specified capability, in present tense.
- A home page whose four cards mention the newest capabilities (remapping, macros,
  sharing) and link to `/features/`.
- `/teams/` explains sharing macros and layer maps across a team.
- Before the first release, every download call-to-action reads **"Coming soon!"**
  with a projected release date and a link to follow development on GitHub.
- At launch nothing changes by hand. A published release replaces the
  "Coming soon!" state automatically (existing `release.json` logic). The
  projected date lives in one setting, `PROJECTED_RELEASE` in
  `src/config/launch.ts` (client-safe, unlike `site.ts`, because the download
  button's browser script reads it too). Once that date passes with no release,
  the CTA shows "Coming soon!" without a stale date.

## Non-goals

- The 3D home scene and its four-card sequence. They are untouched (the
  scroll-driven redesign is a separate design).
- Trust claims (`src/data/trust-claims.ts`) and `/trust/`. "Truthful by
  construction" there is about keystroke data and logs, and is unchanged.
- The app README and in-app documentation.

## Constraints

- Feature copy names no operating system. Download areas stay governed by
  `check:platforms`.
- No new external resources, and pages stay inside the performance budget
  (`check:static`, `check:budget`, Lighthouse target of 95 or more).

## Approaches considered

- **A. `/features/` page plus small home changes (chosen).** It holds the
  complete inventory without touching the 3D sequence, which is being redesigned.
- B. Add "Macros" and "Share" as new 3D cards. Rejected: it needs new scene
  transitions that the redesign would throw away, and it risks Lighthouse.
- C. Home only, with more text per card. Rejected: the cards can't hold the full
  inventory.

## The feature inventory (`/features/`)

1. **The map:** app-aware legends; four legend layers (base, Shift, the focused
   app's shortcuts, the CapsLock layer); live key and modifier feedback;
   translucent, pinnable, click-through overlay; bundled layouts and themes; a
   layer indicator when the overlay is hidden.
2. **The CapsLock layer:** pointer motion with precision mode; left, right and
   middle click, double-click and drag lock; scrolling and page scroll; jumping
   to a 3×3 grid, corners and monitors; window cycling, slots and moving windows
   between monitors; pass-through keys.
3. **Make it yours:** the binding editor (Define, click a key, pick an action);
   per-program keymaps; the macro recorder (keyboard and mouse, click placement
   modes, prepend and append to chain macros, universal or per-program, a safety
   stop); a visual layout editor; settings and profile editors.
4. **Share:** export layer maps, per-program maps and macros to one file; import
   by dropping it on the keyboard, with a preview of every change, a backup and
   undo.

## The builder's calls

The exact wording, page layout and styling follow the existing pages and
`global.css`. Nav placement of "Features" (my call: after Download).
