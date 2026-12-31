# Tooz handbook

Short working guide so a new session can start without re-reading the source. Keep it short and current: when you
learn where something lives or how it behaves, add a line here. Decisions go in `DECISIONS.md`, the spec in
`PRODUCT.md`.

## Where things live

All source is in `src/` and builds into one `index.html` (`cd src && python3 assemble.py`). Big files: `f_js3.js`
(~115 KB), `old.html` (~105 KB), `e_reader.js` (~100 KB). **Search them with grep for a name below; don't read them
whole.**

| Area | File | Names to grep for |
|---|---|---|
| CSS (all of it) | `a_head.html` | class names |
| Markup: library, notes, stats, settings, reader, sheets | `b_body.html` | element ids (`#v-reader`, `#sheet`) |
| Settings, themes, fonts, EPUB/PDF import | `c_js1.js` | `DEFAULTS`, `S`, `THEMES`, `applyLook`, `parseEpub`, `parseFile` |
| Reader core, open/close a book | `e_reader.js` | `R`, `openDoc`, `closeReader`, `goTo`, `switchMode`, `MODES` |
| Pages mode | `e_reader.js` | `P`, `pgLoad`, `pgSet`, `pgTurn`, `pgCheckAnchor`, `holdPlace` |
| Scroll mode, auto-scroll, tear | `e_reader.js` | `SC`, `scShow`, `scEnsure` (never trims/prepends above the screen mid-swipe: iOS ignores the scroll correction), `asStart`, `asStop`, `tearMark`, `tearShowOnReturn` |
| Speed mode | `e_reader.js` | `speedText`, `difficulty`, `hyphenSlow` |
| Contents sheet in a book: three pills (Contents / Bookmarks / Notes), search, section filter | `e_reader.js` | `openToc`, `tocList`, `hlList`, `placeLabel`, `tocSpan`, `R.tocOn`, `tocPills`|
| Bookmarks in the text (add, drag by word, edit) | `e_reader.js` | `bmMark`, `bmMap`, `bmDragMove`, `bmChanged`, `bmEdit`; markers are `<bm class="ibm">` before word `b.i`, wrapped with that word in `<span class="bmg">` (no-wrap); add = `#rMark` → `bmEdit(meta,b,null,place)` (draft sheet, Place the bookmark) → `bmShow` pulse; drag = `bmLift` (floating `.bmfloat`, `BM_LIFT` px above the finger, `.ibm.landing` caret), grab area = `.ibm::before` |
| Keyboard lift | `g_extra.js` (end) | `--kb` CSS variable on `#sheet` |
| Goals per day | `f_js3.js` | `dayGoalMins`, `setGoalMins`, `stats[day].goal`, `S.goalLegacy` |
| Selection, highlights | `e_reader.js` | `SEL`, `hasSelection`, `decorate` |
| Reading clock / stats credit | `e_reader.js`, `f_js3.js` | `CLK`, `markActivity`, `creditFor`, `recordStats` |
| Word splitting migrations | `e_reader.js` | `dashSplitText`, `rangeJoinText`, `remapWords` |
| What read aloud says | `i_speech.js` | `speechChunk`, `refPhrase`, `acronymSpoken`, `ellipsisPause` |
| Natural voices (Piper), live playback (ready sentences joined into one clip) | `h_voice.js` | `PIP_VOICES`, `natSpeakFrom`, `natChunkAt`, `natPauseFor`, `natPlayNext`, `wavJoin`, `NAT_AHEAD`, `NAT_JOIN_S` |
| Live reading as one stream, locked phone, fallback to clips | `h_stream.js` | `stCan`, `stSpeakFrom`, `stFeed`, `stTick`, `stCut`, `NAT.st`, `NAT.noStream`; lock-screen buttons: `natMedia`, `natKeys` in `h_voice.js` |
| Listen offline | `j_audiobook.js` | `AB`, `abStart`, `abPlayFrom`, `abJoin` (parts played as one file), `abShareSheet` |
| Where you were (ghost drop, same book); return link (other book) | `e_reader.js`, `k_blob.js` | `setBack`, `showGhost`, `Drop.ghost`, `#dropGhost`; `jumpDoc`, `RT`, `showReturnLink`, `endReturnLink`, `returnBack`, `#rCrumb`, `.crumbing` |
| A book's own preference switches (Crossway ESV) | `c_js1.js` import → `text.marks` {woc,xr,fn,vn: word ranges} (`bp.nav` false = notes open in the book: `openFootnote`/`openRefPeek` → `goFlash`), `text.acts` [[s,e,'crossrefs.hide']]; `e_reader.js` `loadMarks`, `R.mk`, `R.acts`, `tapBookPref`, per-book `meta.bp`; older copies repaired on open by `oldPrefs` (switches found by wording, marks from flags; no red letters); CSS `#v-reader.bp-no*` | 
| A book's own links (contents page, chapter lists) | `c_js1.js` `ctx.links`, `resolveLinks` → `text.links` [[a,b,target]]; `e_reader.js` `loadLinks`, `oldLinks` (copies added before), `R.links`, `w.lk` |
| A Bible book's name opens its chapters; the ESV's printed chapter lists left out while pop-ups are on | `e_reader.js` `loadBooks` (`R.books`, `R.menus`, `R.bkn`), `openBook` (sheet class `chaps`), `menuAt`, `shownAt`, `popNav`, `chapStart`; `#runBook`, `#v-reader.inbook`, `w.bkn`, `.bmenu` |
| Scroll mode keeps a jump's word on screen while things settle | `e_reader.js` `scSettle` (called from `scShow`); lands below the back toast (`scGap`) |
| Where you were: "‹ Back to …" toast (replaced the hollow drop) | `e_reader.js` `setBack`, `showBackToast`, `clearBack`, `ghostBack`; re-shown in `setChrome`; swipe → `R.backGone` (`f_js3.js` toast swipe) |
| Verses tinted after Read it in context | `R.flash` {s,e} set in the peek's ctx handler, drawn in `decorate`, cleared by `clearFlash`/`openDoc`/closing |
| Toast placement (below the reader's controls) | `f_js3.js` `placeToast` |
| Scripture peek (tap a reference) | `e_reader.js` | `scanRefs`, `R.refMap`, `w.sref`, `openRefPeek`, `pickBibles`, `findVerses` (→ `bibleBookSpan`, `textChapters`, `textVerses` when the contents don't list chapters; cached in `R.bibleCache`); `refsIn` finds references in any word range; note cards show only the tapped entry (`R.noteT`), take the book from the tapped verse (`bookAt`) so "ch. 3:28"/"ver. 33"/"Rev. 1:4, 8" work; import reads stylesheet-raised classes (`cssClasses` → `ctx.supCls`) as superscripts; note cards (`openFootnote`) make them tappable (`.nref` → `peekRef`) |
| Bible contents: parts (front matter, OT, NT, back matter) → books → number grids (chapter → verse) | `e_reader.js` | `bibleSections` (null = plain list), `testamentOf`, `R.tocSec`, acts `sec`/`sback`; `bookChapters`, `capChapters`, `chapterVerses`, `gridHTML`, `R.tocGrid`, `gridShow`, acts `bk`/`gch`/`gv`/`gback`; CSS `.vgrid`, `.gridhd` |
| Stylesheet-hidden content left out at import; Crossway hidden copies repaired on open | `c_js1.js`, `e_reader.js` | `cssClasses` → `hide`, `ctx.hideCls`; `hiddenCopiesText` (flag `text.hidCopies`) |
| Read aloud: verse numbers silent, "John chapter 3.", poem lines run on | `i_speech.js` | `vnSilent`, `chapOpen`, `runOn` |
| Exact citations | `e_reader.js` | `citation`, `verseRef`, `placeCite` |
| Daily goal circle in the reader; goal celebration | `e_reader.js`, `f_js3.js`, `k_blob.js` | `goalRing`, `#goalRing`, `.goalpop`, `updateToday`, `todayMs`, `Drop.celebrate`, `.drop-buddy` |
| Reopen the book you were in | `e_reader.js`, `f_js3.js` | `LS 'resume'` (set in `openDoc`, cleared in `closeReader`, read in `boot`) |
| Toasts (top, themed, flick away) | `f_js3.js`, `a_head.html` | `toast`, `#toast`, `toastT` |
| Version, releases, What's new tour, snips, search, export, year stats | `g_extra.js` | `APP_VERSION`, `RELEASES`, `TOUR_SNIPS`, `whatsNewTour`, `releaseNotesSheet`, `checkUpdated`, `searchAllBooks`, `exportBook` |
| Library, filters, tags, archive | `f_js3.js` | `renderLibrary`, `openFilter`, `suggestTags`, `archiveFlow` |
| Settings screen, backup (no reminders since Dec 2), erase | `f_js3.js` | `renderSettings`, `buildBackup`, `eraseAll`; categories: `SET_CATS`, `SET_CAT`, `catSummary`, `openSettingsCat(key)`, `closeSettingsCat` (all pages always in the DOM, `.catpage[data-cat]` hidden; ids unchanged) |
| Suggested books, download queue, first-time Welcome | `f_js3.js` | `sugHTML`, `sugAdd`, `downloadQueue`/`DLQ` (one at a time; `meta.dl` transient), `welcomeFlow`, `#welcome`; boot: `__toozKeepSample` alone = old seeding, no Welcome; add `__toozWelcome` to get the Welcome in tests |
| Quick look (place kept), finished mark, end of a Bible | `e_reader.js` | `goTo(…, peek)`, `R.peek` (ended in `saveProgress`, patched in `assemble.py`), `markFinished`, `R.justFin`, `setBookEnd`, `docEnd`, `pctAt` |
| Going back after several looks | `e_reader.js` | `goTo(i, jump, peek, place)`, `R.backKeep`/`R.viaKeep` (your real place while “‹ Back” points at an earlier look), `RT.back.keep` |
| Chapter of a Bible book when the contents list only books | `e_reader.js` | `bibChap`, `chapTop`, `chapLabel` ("Jeremiah 3"), `chapterEnd`, `bibleAt` |
| One-time text repairs, needed before anything keeps word numbers | `e_reader.js` | `prepText` (called by `openDoc` and `ftIndex`) |
| Speed mode skips note marks | `e_reader.js` | `isNote`, `speedAt`, `speedNext`, `gluedOn`, `speedPos` |
| Finished-book count | `g_extra.js` | `finishedRecords`, `finishedCount`, `FINLOG` (LS `finlog`: books that are gone) |
| Verse references without opening the book | `f_js3.js` | `bookRefs` (borrows `R` for a moment, no awaits inside), `vref`, `REFS` |
| Theme in force, theme tapped at night | `c_js1.js` | `pickedTheme`, `pickTheme`, `S.nightNow` |
| Storage delete finished at next start | `g_extra.js`, `f_js3.js` | `stgCommit`, `stgFinish` (boot), LS `stgDel` |
| Text file encodings | `c_js1.js` | `decodeText` |
| Markdown import, pasted text | `c_js1.js` | `fromMarkdown` (footnotes become notes at the end), `mdBlocks`, `mdInline`; `fromPasted` picks Markdown or plain |
| Chapters in plain text | `c_js1.js` | `fromPlainText`, `findChapters`, `chapterLine` |
| Text of a web article | `c_js1.js` | `extractArticle` (what to leave out, which box is the article), `wrapLoose`, `articleParas`; `linkedText` for a link to a .txt or .md file |
| PDF import | `c_js1.js` | `parsePdf`, `pdfLines`, `pdfFurniture` (running titles, page numbers), `pdfOutline`; page chapters carry `pg:1` |
| Where a sentence ends | `i_speech.js`, `assemble.py` | `abbrAt` (abbreviations), `isSentEnd`, `noBreakAfter` |
| Finding saved places in another copy of a book | `g_extra.js` | `anchorsOf`, `keptAnchors`, `placeFinder`, `moveToAnchors` (`meta.reAnc`) |
| A new day while eReader is open | `f_js3.js` | `newDay` |
| How every search compares text; text taken from a book | `e_reader.js` | `norm`, `searchKey`, `searchText`, `wordAt`, `hitHTML`; `plainText`, `textOf`, `joinWords` (`f_js3.js`) |
| Reading time | `e_reader.js`, `h_voice.js`, `f_js3.js` | `noteProgress`, `creditLastPage`, `creditHold`, `CLK.paid`, `ttsPart` (part of a sentence heard), `recordStats` |
| Adding: same book twice, adding back an archived one | `f_js3.js` | the `addDoc` wrapper, `findCopy`, `copySheet`, `replaceBook`, `askSheet`, `titleKey`, `ARCH_RESTORE`; sheets closed without a button call `sheetActs.__gone` (`dismissSheet`) |
| Tutorial book, starter shelf, boot | `f_js3.js` | `SAMPLE_HTML`, `SAMPLE_V`, `SHELF` |
| The drop (accent guide), flowing `.seg` selections (a redrawn control with the same `id`/`data-set` slides from where the old one was; give new `.seg`s an id) | `k_blob.js` | `Drop`, `Drop.progress`, `#drop` |
| Themes (his list, max 5; chrome colours derived) | `c_js1.js`, `e_reader.js` | `SHIPPED`, `S.themes`, `normThemes`, `themeById`, `resolveTheme`, `chromeTokens`, `effectiveTheme`; Settings cards/editor/night switch: `themesHTML`, `bindThemes`, `openThemeEditor`, `TH_DOTS`; CSS `.tcard`, `.tprev` |
| Storage list (swipe to delete, deferred delete + Undo) | `g_extra.js` | `storageSheet`, `stgItems`, `stgDelete`, `STG`; shelf-book word anchors `keepAnchors` → `moveToAnchors` (called in `fetchShelfBook`) |
| Goal ring fill curve (never looks closed early) | `e_reader.js` | `goalRing`, `ringFill`, `RING_CAP` |
| Notes tab: folded books + search | `f_js3.js` | `renderNotes`, `nfoldToggle`, `NFOLD`, `NQ`, `markQ`, `#notesQ` |
| Bookmark character + colour | `e_reader.js` | `bmIcon`, `bmEdit` (3rd arg = where Close goes back to; sheet act `__back`), `graphemes`; fields `b.ch`, `b.c` |
| Motion (stats grow-in, card collapse) | `f_js3.js` | `statsGrow`, `leaveCard`, `reducedMotion`; CSS `.bars.pre`, `.goalbar.glow` |
| ePub import quirks + check books | `c_js1.js`, tests | `walkHTML`, `parseEpub` (`lookup`, `walkOl`); `tests/feature/mk_epubcheck.py`, `epubcheck.js`; findings `docs/briefs/epub-check-findings.md` |
| Offline cache | `src/site/sw.js` (root `sw.js` is copied by the build) | `CACHE` |

Storage: `localStorage` keys start with `rf.`; IndexedDB via `Store` (books in `texts`) and `tooz-kv`; OPFS folders
`piper` (voices) and `audiobooks/<book id>`. Library metadata is the `LIB` array; save one with `touch(m)`.

## Shipping checklist

1. Batch the related work. Bump `APP_VERSION` (`YYYY.MM.DD.N`) and `CACHE` in `src/site/sw.js`; add a `RELEASES` entry (items + snips, fixes)
   (trim old items). Update the tutorial + `SAMPLE_V` if it explains something that changed.
2. Build (`sh tools/build.sh`), syntax check (see CLAUDE.md), run the feature tests for the areas touched plus `smoke.js`. Add a test for
   each bug fixed.
3. Commit and push to `main` (from a branch: `git push origin <branch>:main`).
4. Tell Mick: what changed (in feel terms), the version, how to try it ("open **eReader**, swipe it away and
   reopen"), and what couldn't be tested here.
5. Log notable decisions in `DECISIONS.md`.

## Storage on the phone

A home-screen web app has its own storage, separate from Safari and from any other installed web app, even on the same
site. Moving the app to a new address starts with an empty library; carry data across with Settings → Backup and
restore. If a change migrates stored data (like `dashSplitText`), say so.

## Working with subagents

The main session is the director. Spawn a subagent only for genuinely parallel work, a fresh pair of eyes, or work
a cheaper model can do just as well. Every brief states: the role, the goal in delightful-usefulness terms, the exact
files/names to look at (from the table above), what "done" looks like, and when to stop and report back.

| Role | When | Model | Agent type |
|---|---|---|---|
| **Designer** | Drafting the 3 options for a new feature, interaction and motion design, "what can we take away?" | opus | main session |
| **Debugger** | Tricky bugs: timing, Safari quirks, audio, layout that only breaks sometimes | opus | main session |
| **Builder** | Implementing a chosen, well-specified design | sonnet | `builder` |
| **Fresh-eyes reviewer** | Only for large or risky changes: reviews for bugs and clutter, reports to the main session, doesn't fix | sonnet | `reviewer` |
| **Tester** | Writing a Playwright test for a fixed bug, running test batches, reporting PASS/FAIL | haiku | `tester` |
| **Mechanic** | Version/cache/What's new bumps, doc updates, renames, search-and-list chores | haiku | `mechanic` |

The agent types live in `.claude/agents/*.md`; each one's `model:` line fixes its model, so always pass
`subagent_type` (a bare Agent call inherits the main session's model). Standing permission (CLAUDE.md, "Delegate
by role"): the main session delegates work below its own tier itself. Briefs live in `docs/briefs/`. Order for a
normal change: build → `tester` → (`reviewer`, large/risky only) → main session's single final review → push to `main`.
Very minor edits (typo, color, spacing, docs) skip tests and review entirely; see CLAUDE.md "Match the checking".

Small tasks (a one-line fix, a version bump) are faster done directly than briefed. Don't spawn a subagent to
re-read files you already have in context.

## Tests

Playwright against the built app on port 8750, or any port with `TOOZ_PORT=N` (`tests/README.md`). Run one with `node tests/feature/<name>.js`; each
prints `PASS`/`FAIL`. `tests/README.md` lists which tests are out of date. Patterns: see CLAUDE.md "Tests".

## What's new tour and snips

- `RELEASES` (top of `g_extra.js`), newest first. `{v, d, items:[{k, h, t, snip}], fixes:[…]}`; the last entry is
  `initial:true` (2026.11.30.4, text only). `checkUpdated` shows `whatsNewTour` for every release newer than
  `LS seenVer` (numeric compare, `verNum`); in a book it's a toast with a What's new button instead.
- Tour = a sheet (class `tourSheet`) with a sideways scroll-snap track of `.tcard2` cards, dots, Next/Got it. Fixes get
  one last card. Settings → Help: **What's new** replays the newest release; **Release notes** lists all as text.
- Snips: `TOUR_SNIPS.<key>()` returns a `.snip` stage (196px, `var(--paper)`). Kit in `a_head.html` under "snips":
  `.sn-card`, `.sn-row`, `.sn-btn`, `.sn-hit` (pressed on the tap), `.sn-tap` (finger tap, put inside the target),
  `.sn-sheet` (slides up), `.sn-line` (placeholder text). One cycle = `--snt`; keyframes use % of it. Reduced motion
  shows the end state. Draw only the part that changed; theme colours only. `tests/feature/tour.js` checks every
  named snip exists.
