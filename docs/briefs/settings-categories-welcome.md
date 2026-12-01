# Brief: Settings categories + Suggested books + first-time Welcome (Option A, chosen Dec 1, 2026)

Goal (delightful usefulness): Settings becomes a short, calm list you tap into; the starter books live in Settings
as "Suggested books"; a brand-new person gets a 3-step Welcome that sets how they read and lets them pick books,
which download straight away. Nothing needs explaining.

Read first: `docs/HANDBOOK.md` (where things are), CLAUDE.md (build, syntax check, tests). Grep, don't read big files whole.

## 1. Settings: categories you tap into (`renderSettings` in `src/f_js3.js`, CSS in `src/a_head.html`)

Settings top level = the "Settings" title and a list of category rows (one `.group`, rows like iOS Settings):
each row is a button `.catrow` with `data-cat="<key>"`: name in bold, a one-line muted **summary of current
state** on the right/below, and a chevron. Rows, in order:

| key | Name | Holds (existing sections, unchanged inside) | Summary example |
|---|---|---|---|
| `reading` | Reading | Reading (idle time, bottom line, reset) | "Idle 5 min · Chapter time" |
| `look` | Look | Themes + Light | current theme label (or "Match phone") |
| `books` | Library and books | **Suggested books** (new, see 2), Library (tags, archived), Adding books | "12 books" (LIB non-sample count) |
| `backup` | Backup and storage | Backup and restore + Storage | "Last backup: today at 9:12" (reuse `fmtWhen`) |
| `help` | Help | Help (tutorial, version, What's new, Release notes) | "Version 2026.12.01.1" |
| `erase` | Erase all data | Erase | (row text in `var(--danger)`, no summary) |

- Remove the intro note ("Text size and fonts are in Aa…") — move it as a `.desc` to the top of the Reading page.
- Tapping a row slides the category page in from the right (transform translateX 100%→0, ~260ms ease-out; the list
  slides slightly left underneath, iOS-like). The page has a header row: a back button (chevron + "Settings")
  and the category name as `h1`/`h2`. Back slides it out. Respect `reducedMotion()` (no slide, just swap).
- Implementation choice that keeps everything working: render **all** category pages into the DOM (each a
  `<div class="catpage" data-cat="…" hidden>`), keep every existing element id and every existing binding line
  exactly as is. Only visibility changes. Keep `renderSettings()` re-entrant: if a category page is open when it
  re-renders (e.g. after restore, tag rename), it must stay open (remember the open key in a module variable,
  e.g. `SET_CAT`). Leaving the Settings tab and coming back shows the list (reset `SET_CAT=null` in `showView`
  when switching away from settings — grep `showView`).
- Scroll to top when entering/leaving a page.
- Expose `openSettingsCat(key)` (global) so tests and other code can jump in.
- Check other code that opens Settings and expects a section to be visible (grep `showView('settings')`,
  `#themeSet`, `#lightSet`, `scrollIntoView` near settings). Make those call `openSettingsCat(...)` for the right key.

## 2. Suggested books (new, inside "Library and books", first block)

- Heading "Suggested books". The `SHELF` list grouped by first tag: **Bible** (the two Bibles), **Christian
  Classics**, **Literary Classics**, same order as `SHELF`. Each row: title, author (small), size from
  `SHELF_SIZE` if known, and on the right one control:
  - not in library → button **Add** → adds via `shelfMeta` (as `openFreeBooks` "shelf" act does) **and downloads
    it at once** with `fetchShelfBook(meta)`; while downloading the button shows "Adding…" and is disabled; on
    success it becomes a ✓ (muted, not a button). On failure, the meta stays in the library as a pending card
    (tap to download, existing behaviour) and the existing toast explains.
  - in library (pending or downloaded) → ✓ "In library" (muted).
- Show it folded if long? No: show all ~30 rows; it's a page of its own and scrolls. (Keep it compact: one line
  title, one small line author · size.)
- In `openFreeBooks` (Free books sheet), remove the "Starter shelf books you removed" block and its `shelf` act;
  instead, at the bottom, a single small link-button "Suggested books" that closes the sheet and does
  `showView('settings'); openSettingsCat('books')`. (Update `tests/feature/shelf.js` accordingly.)
- Downloading several books: `fetchShelfBook` shows `progress(...)` toasts; when downloading many in a row
  (Welcome), download **one at a time, sequentially**, in the background, and don't let a failure stop the rest.
  Write a small `downloadQueue(metas)` helper that does this and sets each library card's text to
  "Downloading…" while it is its turn (add `meta.dl=1` transiently, not saved; `docCard` shows "Downloading…" in
  place of "Free book · tap to download" when `d.dl`). Tapping a card that's mid-queue does nothing extra.

## 3. First-time Welcome (new function `welcomeFlow()` in `src/f_js3.js`)

When: in `boot()`, the existing first-run branch (`!LS.get('seeded') && !LIB.length`). For a first run:
- Still add the tutorial book (as now) and set `seeded`.
- **Do not** call `seedShelf()` for a new install, and **do not** auto-open the tutorial. Instead show the Welcome.
  Mark every SHELF id as done in `LS 'shelf'` so books never get auto-seeded later.
- For existing installs (`seeded` true or LIB non-empty) nothing changes except: stop calling `seedShelf()` at all
  (new SHELF entries will appear under Suggested books instead). Existing libraries keep what they have.
- **Test compatibility:** many tests run with `window.__toozKeepSample=true` and expect the old behaviour (all
  shelf books seeded as pending, no welcome). Keep that: if `window.__toozKeepSample && !window.__toozWelcome`,
  behave exactly as before (seedShelf, no welcome). `window.__toozWelcome=true` forces the Welcome in tests.
- Also export `welcomeFlow` globally so it can be replayed. Do **not** add a Settings button for it.

Presentation: a full-screen overlay (`#welcome`, fixed, inset 0, `var(--paper)` background, z-index above
everything incl. the sheet), safe-area padding. A horizontal scroll-snap track of 3 cards (reuse the idea of
the What's new tour: `.tourSheet` / `.tcard2` in `g_extra.js`, `whatsNewTour`) with dots and a primary button at the
bottom ("Next", "Next", "Start reading"). Swiping also moves between steps. No "Skip" text clutter: a small ✕ in
the top-right closes it (same as Start reading with no books chosen).

Step 1 — "How do you like to read?"
- A live sample paragraph (2–3 sentences from a public-domain book, e.g. opening of Pride and Prejudice), styled
  with the reader's font and current theme colours, at `S.size` px.
- Under it, three compact controls, each a `.seg` with an id:
  - `#wlMode`: Pages / Scroll / Speed → `S.mode` (values 'pages','scroll','speed'). The sample doesn't need to
    animate for mode; a tiny glyph per button is enough.
  - `#wlLook`: Match phone / Light / Dark → `S.theme` = 'auto' / 'paper' / 'dark' (fall back to `S.themes[0].id` /
    first dark-ish theme if those ids aren't in `S.themes`). Call `applyLook()` immediately so the whole Welcome
    re-colours (that IS the preview).
  - `#wlSize`: A− / A+ stepper or 3 sizes (Small 17 / Medium 19 / Large 22) → `S.size`; the sample resizes live.
  - `saveSettings()` on each change.
Step 2 — "Pick some books" (the title shows a live count "· 3 picked")
- The SHELF list in the same 3 groups as Suggested books, as tappable rows (`.wlbook[data-id]`, `aria-pressed`);
  tapping toggles a filled check circle in the accent colour with a small pop (scale 1→1.15→1, 160ms). Nothing
  pre-ticked. The list scrolls inside the card (card has its own `overflow-y:auto`).
- Bottom line above the button: "3 books · 3.4 MB" (sum of known `SHELF_SIZE`; unknown sizes just not counted).
Step 3 is not a card: "Start reading" on step 2 finishes. So really 2 cards, button "Next" then "Start reading".
  (Two steps is better than three; keep it.)

Finish (Start reading or ✕): fade the overlay out (200ms), remove it, add each picked SHELF book with `shelfMeta`
(`Store.put('meta')`, `LIB.push`), `renderLibrary()`, then `downloadQueue(picked)` in the background. If none
picked, just close. The tutorial stays in the library as a card (not opened).

## 4. Housekeeping (the main session will do releases/version — **don't** touch APP_VERSION, RELEASES, sw.js, SAMPLE_HTML)

## 5. Tests (add `tests/feature/welcome.js` and `tests/feature/setcats.js`; follow existing test style, `require('../env')`)

- welcome.js (init script `__toozKeepSample=true; __toozWelcome=true`, route `books/*.epub` to the real local
  files — they're served by the test server already): first load shows `#welcome`; library has only the tutorial;
  change mode to Scroll, look to Dark, size Large → `S.mode==='scroll'`, `S.theme` dark, `S.size` 22; Next; tick 2
  books → count text shows 2; Start reading → overlay gone, both books in LIB, and within ~10 s both are no longer
  `pending`; reload → no welcome again, no other shelf books appeared.
- setcats.js (`__toozKeepSample=true`): Settings shows 6 `.catrow`s and no `#idleSeg` visible; tap Look → `#themeSet`
  visible; back → list; re-render while in a page keeps the page; Library and books shows Suggested books with a
  ✓ for a book already in library; delete a shelf book then tap its Add → it's back and downloads (not pending).
- Update existing tests that click settings controls with Playwright (`batch11/13/14/15, notes, storage, themes,
  tour, shelf`): open the right category first (`openSettingsCat`). Run all of them plus `smoke.js`; report PASS/FAIL.

## Done when
`sh tools/build.sh` succeeds, the syntax check passes, the two new tests and the updated ones pass, no
`pageerror`s. Take 390×844 screenshots (deviceScaleFactor 1) of: Settings list, Look page, Library and books
page, Welcome step 1 (light and dark), Welcome step 2 with 2 picked — save in the scratchpad and list their paths.
Stop and report (don't commit) — list the files changed and anything you weren't sure about.
