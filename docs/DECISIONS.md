# Decisions log

Newest first. One short entry per decision: date, what was decided, why, who decided (Mick or Claude). Mick's
feel-check feedback goes here too. Older history (before Nov 22) is summarized in `HISTORY.md` and `PRODUCT.md`.

## 2026-12-31

- **Mick: "Fix all" (fifth flaw review; all 10, plus a PDF's own chapters and Replace; 2026.12.31.4).** Test: `flaws5.js` (numbered
  like the review). Claude's calls:
  - A saved place is found again by its words (`placeFinder`), wherever the text moved. A highlight whose words are gone from the new
    copy stays near its old spot and keeps its words in its note, so nothing is dropped silently.
  - The Replace question comes up when the title or the link is the same and much of the text is too. The very same copy isn't offered;
    starter-shelf books aren't either. Replacing deletes the book's saved audio, and the sheet says so. The title and tags stay his.
  - A PDF without its own chapter list keeps "Page N" in Contents, but a PDF page no longer starts a new page in eReader.
  - "Mr.", "Dr." and other titles never end a sentence; "U.S.", "Ph.D.", "etc." and the like do when a new sentence seems to follow.
  - A web page's box, form or class name ("cookie", "promo", "related"…) only gets it left out when it isn't the article itself.
- **Mick: "Fix all and implement both improvements" (fourth flaw review; all 8, plus Markdown marks in pasted text and chapters in
  plain text; 2026.12.31.3).** Test: `flaws4.js` (numbered like the review). Claude's calls:
  - A web page's list or table is left out only when most of it is links (a menu). Pages already saved aren't changed.
  - Pasted text counts as Markdown when it has bold or italic stars, two or more list lines, a quote, a code fence, a web link or a
    table; otherwise it stays as typed. Without empty lines, each line stays its own paragraph.
  - A chapter line must stand alone and there must be two or more. A printed contents list isn't chapters, and lines with # win.
  - Speed's bookmark goes on the word showing, from the Bookmarks list, so Speed gets no extra button on its screen.
  - Time reading on Stats rounds down, like Minutes today.
- **Mick: "Go for all" (third flaw review of the day's version; all 13, plus search that ignores punctuation; 2026.12.31.2).** Test:
  `flaws3.js` (numbered like the review); also checked on his ESV file. Claude's calls:
  - Every search (in a book, across books, the Notes tab) compares words alone: no punctuation, apostrophes dropped, note marks
    left out. Verse numbers still count, so a phrase that runs from one verse into the next isn't found.
  - Text taken from a book (highlights, copy, share, export, saved words) leaves out note marks everywhere (`plainText`).
  - A step in Speed during a quick look counts as reading on from there: it becomes your place after a stretch, as elsewhere.
  - Scrolling by hand to the last line finishes a book after resting there for about a second, not during a quick look; leaving it
    asks what to do, with "I haven't finished it", as after the last page.
  - Restoring a backup still replaces a book's copy and place; only the finish is kept, in `finlog`.
  - Listen offline ends at Revelation (`abEnd`). Live reading that is started or carries on past it still reads the back matter.
  - Markdown goes through a small converter to HTML (`fromMarkdown`), then the web page import; links keep only their words.
- **Mick: "fix all flaws and make both improvements" (second flaw review; all 17, plus verse references in Notes and Undo for
  Start over; 2026.12.31.1).** Test: `flaws2.js` (numbered like the review); also checked on his ESV file. Claude's calls:
  - A finish counts for good: deleting a book, or its archive entry, moves it to `finlog` (in backups too). Only "I haven't
    finished it" takes one away. Books finished without a date count in both tiles.
  - A theme tapped at night lasts until that night ends and leaves the day and night themes as they were.
  - A Bible for looking up references is one whose contents list 20 or more books of the Bible (or a starter Bible); a smaller one
    is used only when it really has the verse, and another Bible is only downloaded if there is none.
  - Reset reading options also leaves the idle limit alone, since it belongs to Stats.
- **Mick: no before-and-after pictures unless he asks.** Report fixes in words.

## 2026-12-30

- **Mick: the chapter list should pop up from the book's name at the top, not be a page you read through (2026.12.30.8).**
  The ESV's "How to Use" page agrees: tapping the book's name where a chapter begins opens the chapters, with the way to other
  books; the printed list is for readers without pop-ups. Now the name at the top (controls shown or hidden, any Bible with
  chapters) and "JEREMIAH 3" in the text open the chapter grid alone, no search or pills; a chapter goes straight there (no
  verse step, unlike Contents). Claude's calls: with pop-ups on, the printed list is left out of pages, read aloud and
  Speed, and the title sits above chapter 1; with "Use pop-up navigation: No" the list shows and the name goes to it.
  Tapping a verse number, which also opens a menu in Crossway's design, was not added. Test: `links.js`; checked on his file.
- **Mick, feel check: "It's all working now including when the phone is locked"** (after 2026.12.30.6: clips, stream off; he
  didn't say for how long it was locked). So the stream isn't needed unless a long locked stretch turns out to stop. If it
  does, have him run `books/sound-test.html` first; if it never does, delete that page, its .mp3 and `h_stream.js`' stream.
- **Claude: a sound test page, `books/sound-test.html` (temporary).** Five ways of playing, each with its own number of beeps, to
  find on Mick's iPhone why the stream was silent. One lead: his phone was in silent mode at 13:50. Delete it (and its .mp3)
  when done. The service worker saved any page of the site as the app's own copy; fixed (2026.12.30.7).
- **Mick: "Now I don't hear the playback at all when I play" (after 2026.12.30.4).** The stream and the joined chapters are
  switched off (`stOn`, 2026.12.30.6); sound plays as clips and single parts again. Kept: eReader no longer stops read aloud on
  lock. The cause of the silence isn't known yet. Don't switch the stream on again without a check on his iPhone first.
- **Mick: the "Jeremiah 1 • Jeremiah 2 …" page that opens each ESV book is just plain text (2026.12.30.5).** They are the
  book's own links; import only kept note links. Now `text.links` keeps every link to a place in the book, for any EPUB
  (not in titles, not web links, not Crossway's script-only `.pop-link`). A tap goes there with the usual "‹ Back to …".
  Claude's calls: link colour, no underline; a short link never breaks over two lines; a Bible reference still opens its
  card. Copies added before get the chapter lists and the contents page by their wording (`oldLinks`), nothing to add
  again; links in running text need the book added again. Test: `links.js`; checked on his file (all 1,189 chapters).
- **Mick: "Locking the phone during read aloud still stops the playback" (2026.12.30.4).** Two causes. (1) eReader stopped it
  itself: the `visibilitychange` handler called `stopActivity`, which ends read aloud, for live and downloaded audio alike. Now
  only Speed, auto-scroll and iPhone voices stop there. (2) iOS suspends a locked web app once its audio stops, so changing
  clips while locked fails. Live reading is now one endless stream (`h_stream.js`, ManagedMediaSource, iOS 17.1+), a minute
  ahead, with silence added if the voice falls behind; downloaded parts are joined into one file of up to 4 hours
  (`abJoin`). If the stream won't start, clips are used as before (they may stop when locked).
  Claude's calls: lock-screen buttons are previous/next sentence, not 10 seconds; its clock shows the time into the chapter.
  Test: `lock.js` (simulated lock). Needs his check on the iPhone.
- **Mick: "Use pop-up navigation" on the ESV's Preferences page is stuck on Yes; make it work (2026.12.30.3).** It had been
  left on Yes on purpose (Nov 25). The ESV's own "How to Use" page says No means a tapped letter or marker opens the page
  with its note. Now `meta.bp.nav` false does that (`goFlash`, tinted, reading place kept); a reference in the notes goes
  straight to its verse; the toast goes back to the note, then to the verse (`R.backVia`). Yes is unchanged. In Apple Books
  the switch also covers chapter menus on verse numbers and book names; eReader has no such menus, Contents does that.
  Also: "ver. 2" / "ch. 3:16" are tappable in a Bible's notes section (`noteHome`). Test: `bibles.js`; checked on his file.
- **Mick: one more, higher level in a Bible's Contents: front matter, Old Testament, New Testament, back matter
  (2026.12.30.2).** `bibleSections` works it out from the book names, so it needs no testament lines in the file (the ESV has
  none). Claude's calls: Contents always opens on this level with your part marked; a part with nothing in it is left out
  (the KJV and WEB have no back matter); bookmarks show under their part, and again under their book; a Bible without both
  testaments keeps the plain list; the search still covers everything. Test: `esvread.js`.
- **Mick: fix all 18 flaws from the review of 2026.12.17.2, plus A (Undo for a removed highlight) and B ("Already in your
  library") (2026.12.30.1).** Test: `flaws.js`, numbered like the review.
- **Mick: a quick look moves your place only once you read on** (over asking on leaving). `goTo(i, jump, peek)` sets
  `R.peek`; `saveProgress` keeps the old place until about 1.6 screens of words from the spot (two page turns). It covers the
  Notes tab, this book's highlights list, Search inside books and "Read it in context"; Contents, the book's own search,
  the bookmark list in Contents and the slider still move it at once.
- **Claude's calls.** A finished book opens at the start, or where a re-read got to; the finish question comes only the first
  time and has "I haven't finished it". Books with a finish date but no mark get the mark back at start. Reading time on a
  page counts when leaving the app (`creditHold`), jumping, turning back or starting read aloud, never twice (`CLK.paid`).
  A Bible's end is the end of Revelation (`meta.end`, `docEnd`, `pctAt`); the slider and Location still cover the whole file.
  A speed change cuts the joined clip after the current sentence, or one later when under 1.2 s is left (`TTS.clip.cut`).

## 2026-12-17

- **Mick — feel check: still "too long of a pause between one audio file and the next" (2026.12.17.2).** The gap is the
  iPhone switching clips (one sentence per clip, no pause added). Now `natPlayNext` joins every sentence that is already
  made (up to ~20 s, `NAT_JOIN_S`) into one WAV (`wavJoin`) with the exact pauses Listen offline uses (sentence 180 ms,
  paragraph 550 ms); only the end of a joined clip has a switch. Sentences are made 8 ahead (`NAT_AHEAD`, was 4). A
  speed change still applies from the next clip. Test: `natjoin.js` (fake voice). Needs his ear on the iPhone.
- **Mick — ESV fixes (2026.12.17.1), from his Crossway "ESV Classic Reference Bible" (file checked, not committed).**
  (1) Read aloud said verse numbers: now silent (`vnSilent`: verse-number marks, or raised digits in a Bible); a chapter
  opening "JOHN 3" is said "JOHN chapter 3." (`chapOpen`). (2) ~1 s pause at every line: the ESV sets poetry one
  paragraph per line; a paragraph that ends mid-sentence now runs on into the next with no paragraph pause (`runOn` in
  `speechChunk`). (3) Contents only went to books: **Mick chose number grids** (of three: grids; books unfold in place;
  slide a thumb with a live verse preview): book → chapter grid → verse grid → jump, verse flashes. Chapters come from the
  contents, else the bold "JOHN 3" openers (`capChapters`, handles John 8 starting mid-paragraph), else `textChapters`;
  his file gives all 1,189 chapters and 31,086 verses. (4) Notes "inline": every ESV chapter file ends with a hidden
  copy of its notes plus script-only menus, `display:none` in the book's CSS. Import now skips classes the stylesheet
  always hides (`cssClasses` → `hide`, not inside @media); copies added before are repaired once on open
  (`hiddenCopiesText`, positions/highlights remapped), result identical to a fresh import except the script-only
  "Preferences" contents line. Also: citations in the ESV now include the chapter (`bibleAt`). Test: `esvread.js`.
  Not testable here: how the pauses feel on his iPhone with the natural voice.

## 2026-12-02

- **Mick: bookmark drag lifts above the thumb (2026.12.02.1).** He chose "lift above thumb" of three (magnifier bubble;
  words spreading apart). Holding a bookmark makes it float just above the landing line, a thumb's width (52 px) over
  the finger; the text shows a thin accent line where it lands; the drop spot is under the float. The grab area is a
  little bigger than the icon, in em (min 6 px each way), so it grows with the text and stays in the gaps beside it.
- **Mick: adding a bookmark starts with its look.** The bookmark button opens the bookmark sheet (colour, character)
  with **Place the bookmark**; ✕ cancels and adds nothing. Placing puts it before the first word showing, it pulses,
  and a toast says "Drag the bookmark where you want it". Claude's calls: no keyboard on open (it would hide Place);
  the bookmark and its word are wrapped in a no-wrap span (`.bmg`) because Safari broke the line between them, which
  is why a new bookmark sometimes sat at the end of the line above.
- **Mick: backup reminder toasts removed**, along with their setting (Off / Daily / Weekly). Automatic folder backups
  (desktop browsers only) stay.
- **Mick: the app is now called "eReader"** (title, Home Screen name, Settings, tutorial, release notes). Internals keep
  the Tooz name (repo, `rf.`/`tooz` storage keys, backup file format `app:'Tooz'`, `tooz-backup.json`), so nothing
  migrates. An existing Home Screen icon keeps its old label until re-added.
- **Mick: Tooz the bear is not coming to the Welcome or What's new.** Offered three ways (Show me on the real screen,
  hosting the cards, meeting you where a feature lives); he changed his mind: "Disregard the Tooz direction and kit."
  Don't propose it again unless he brings it back.

## 2026-12-01

- **Mick: Settings in categories, Suggested books, and a first-time Welcome (2026.12.01.1).** He chose option A of three
  (A: tap into a page like iPhone Settings; B: categories open in place; C: set up by reading a welcome book). Settings
  is a list of 6 rows (Reading, Look, Library and books, Backup and storage, Help, Erase), each showing its current
  state; a tap slides the page in. The starter shelf moved to **Settings → Library and books → Suggested books** (Add =
  download now). New installs get a 2-step Welcome (reading style with a live sample, then pick books) instead of 30
  pending cards; picked books download one at a time in the background. Existing libraries are untouched; no more
  auto-seeding. Claude's calls: Welcome is 2 steps not 3 (the "start" step was just a button), ✕ keeps what was
  picked, no "replay Welcome" button (test it in a private Safari tab).

## 2026-11-30

- **Mick — feel check: the What's new tour "looks good"** on his iPhone (2026.11.30.5). Still open: whether it opens
  by itself after a real update; he checks that on the next release (reminder in `HANDBOOK.md`).

- **Mick — releases get a What's new tour (2026.11.30.5).** After an update, a swipeable tour shows each new feature,
  change or new look with a **snip** (a small animated drawing of only the part that changed); bug fixes are a plain
  list on the last card. Settings → Help keeps text-only notes for every release back to the initial release, plus a
  replay of the latest tour. Everything up to 2026.11.30.4 is the "Initial release"; the old What's new list was
  dropped from the app (it's in git history). Snips: Mick picked option A, live drawings in the app's own markup
  (theme colours, offline, cheapest per release) over recorded clips (B) or a live spotlight on the real screens (C).
- **Claude — tour covers every unseen release**, not only the newest, so skipping a few updates never hides a
  feature; Replay shows the newest only. `WHATSNEW` replaced by `RELEASES`; snips live in `TOUR_SNIPS`.

- **Mick — "Let's just do them all"; push to main.** Claude built the rest of the Nov 25 backlog (2026.11.30.2–.3):
  keyboard, Contents pills, wheels removed, in-line bookmarks, goals. Calls: Contents pills default to Contents +
  Bookmarks on (as the old "Both"), saved per phone; "Notes" shows highlights/notes grouped by chapter; the filter lists
  only chapters containing the search; a bookmark's place is the word it sits before (never inside a glued word run);
  tapping a bookmark opens its editor, which now also has Remove; a day with no saved goal uses the goal in force at
  this release (`S.goalLegacy`). Dragging uses press-and-hold 0.4 s, then the marker moves in the text word by word live.
  Not testable here (needs his iPhone): the real touch drag in Pages mode (page swipes vs drag), keyboard lift, motion.

- **Claude — started the Nov 25 backlog (scheduled run), preview 2026.11.30.1, pushed to the working branch only.**
  Built items 1, 2 and 8: six themes (existing installs get "Wild and crazy" once, `S.wildAdded`), Match phone with his
  own light / dark theme (`S.themeLight`, `S.themeDark`; night switch still wins), switches slide instead of jumping
  when a panel redraws. Items 3–7 remain (keyboard, Contents pills, remove wheels, in-line bookmarks, goals). Needs his
  feel check on iPhone: the Wild theme's colours and switch motion. Tests: `themes.js`. `tools/build.sh` needs a
  working Pillow here (used a venv).

## 2026-11-25

- **Mick — new backlog (notes only).** Five items added to Pending changes in `PRODUCT.md`: light/dark theme choice
  for "Match phone", six themes with a "Wild and crazy" default, keyboard never covers a field, Contents sheet as
  three on/off pills (Contents, Bookmarks, Notes) with fixed search and a search-only filter, and remove the contents
  wheels entirely. Then item 6: bookmarks in line with the text (draggable word by word, tap to edit, several per
  place), the bookmark button becomes a plain "add bookmark", and a custom colour picker for bookmarks. Item 7: custom daily and yearly goal numbers, and past days keep
  the goal they had. Item 8: toggle switches animate their accent colour like the rest of the app.
- **Claude — preview 2026.11.25.18: the whole Nov 24 backlog.** Themes, Storage, Notes tab, bookmark marks, motion,
  ePub import fixes and the goal ring, built by five parallel builders in worktrees, merged and reviewed. Reviewer
  findings fixed: contents-page lists (in `<nav>` / list-style none) get no numbers; a list number can't leak; a
  starter book whose download is deleted keeps word anchors (`keepAnchors`) so notes land on the same words if it
  re-downloads with a different count (`moveToAnchors`); Paper + night Gray both kept on theme migration. Left as is:
  Storage swipe-delete has no confirmation (Undo only, as chosen). Needs his feel check on iPhone: theme colours
  across the app, colour picker, bookmark character centring, motion timing, goal ring gap. Tests: themes, storage,
  notesfold, bmmark, motion, epubcheck, batchfix18, delight.
- **Mick — the goal circle looked closed in the last couple of minutes.** Cause: its rounded ends add ~5.5% of the
  circle, so a 94% ring looked shut. Mick proposed a curve (5% as soon as there's progress, matches the goal, then slows
  over the last 20% so 99% ≈ 95%, closed only at 100%). Built that in what you *see* (`ringFill`, `RING_CAP` in
  `e_reader.js`), with 99% → ~93% after Claude checked the 95% gap was too faint at 18 px. Test: `delight.js`.
- **Mick — backlog choices (all six items started).** Storage: **one list, biggest first, swipe left to delete**
  (books, each book's saved audio, each voice; Undo). Themes: **theme cards in Settings** (up to 5, edit page/text/
  accent with live preview, + while under 5, delete; Aa keeps a quick switch; night switch picks from his themes).
  Notes tab: **folded books + search**. Bookmarks: **not named** — Mick's own idea: keep the chapter as the name and
  let him put **one character inside the bookmark icon and change its fill colour**. Claude's calls: motion = stats
  bars grow in on view, library rows collapse out, bookmark button drop-in, goal-met bar pulse; the ePub check is a
  feature sweep with small fixes, bigger gaps listed for a decision. Briefs in `docs/briefs/`. Tests now take
  `TOOZ_PORT` so several can run at once.
- **Mick + Claude — branch cleanup; backlog recovered.** Mick's six backlog items (Nov 24) had been saved only on branch
  `claude/happy-planck-sknlbs` and never reached `main`. Copied into Pending changes in `PRODUCT.md`, each checked
  against the code: ePub cross-references already done (2026.11.25.9–.14); the other five not built. Old `claude/*`
  branches (all fully merged) OK to delete; cloud sessions can't delete branches (403), so Mick does it on GitHub. Rule: notes-only work must also land on `main`, or later sessions
  can't see it.
- **Mick — tint the verses a reference takes you to; replace the hollow drop with a toast; toasts at the top, pushed
  down by the controls.** Built as he specified (2026.11.25.17): "Read it in context" (same Bible or from another
  book) tints the verses until he goes back or leaves the book. Any jump shows "‹ Back to <chapter>" as a toast:
  stays until swiped (swipe = gone for good) or 3 minutes (then it returns when he shows the controls). Toasts sit
  below #rTop/#rCrumb when the controls show. Claude's calls: the "‹ Book" line for cross-book jumps stays (he asked
  for it Nov 25); going back ends the cycle (no "forth" toast); in Scroll mode the jump lands below the toast; a swipe
  can start on the toast's button. Tests: delight, toast, scrolljump.
- **Mick — Scroll mode, ESV: "Read it in context" for Heb. 1:7 showed Hebrews 6 cross references.** The lookup was
  right on his file (every import version tested) and his footer showed the right place ("48 min left"), so the page
  slid away after the jump (iPhone Safari dropping a scroll correction while text is added/trimmed, or a late font).
  Fix (2026.11.25.16): `scSettle` re-checks for 2.6 s after a jump and puts the word back unless he's scrolled.
  Test: `scrolljump.js` (fails without the fix). Not reproducible in desktop Chromium; needs his feel check.
- **Mick — screenshot after .14: preferences still dead, "No" still a note link.** His ESV copy was added before .14
  (import-time info missing). Rather than make him re-add, .15 repairs older copies on open (`oldPrefs`): finds the
  switches by their wording, drops the mistaken note links, marks cross-reference letters / footnote markers / verse
  numbers from stored flags. Red letters still need a re-add (that colour wasn't kept). Verified by adding his file
  with the .13 build and opening it with .15.
- **Mick — "the preferences don't work" (ESV's Preferences page).** They're worked by the book's own scripts, which
  Tooz never runs. Offered 3 options; **Mick chose: make the book's own page work** (over Bible switches in Aa, or
  marks that fade by themselves). Built (2026.11.25.14): import records words of Christ, cross-reference letters,
  footnote markers, verse numbers and the preference links; tapping applies per book (`meta.bp`); chosen option bold.
  "Use pop-up navigation" stays Yes. The preference "No" links had been mistaken for footnote links; fixed. Verified
  on his file; test `bibles.js`. He must re-add the ESV.
- **Mick sent his ESV EPUB (Crossway "ESV Classic Reference Bible").** Checked against the real file (not committed):
  chapter starts are mid-paragraph bold "Section Title JOHN 3", books open with chapter-number grids, cross-reference
  entries are spans several to a paragraph, stored after all books, using "ch." and "ver." for the same book/chapter.
  Fixed (2026.11.25.13): chapter detection (bold number followed by words; verses restart at 2), the card shows just
  the tapped entry titled by verse, same-book/same-chapter and "Rev. 1:4, 8" references are tappable, brackets stay
  outside the links. Verified end to end on his file; `bibles.js` style R mirrors it. Still needs re-adding the ESV.
- **Mick — screenshot of his ESV (Crossway, has a Preferences page): cross-reference letters show as plain "h",
  verse numbers stuck to words ("17And").** Real cause: the ESV raises verse numbers and cross-reference letters with
  its stylesheet (vertical-align), not <sup>, so import saw plain text and the letters weren't links. Now
  (2026.11.25.12) import treats stylesheet-raised classes as superscripts, and a raised letter link counts as a note
  link. Existing books aren't re-read: he has to remove and re-add the ESV. Test: `bibles.js` (style E).
- **Mick — ESV cross references "still not working" after .10.** Likely cause: a Bible with real superscript verse
  numbers was treated as a Bible proper, and no references were marked anywhere in it (the rule meant to keep its
  verse text clean also hid its cross-reference section). Now (2026.11.25.11) references are marked in a Bible's
  paragraphs that have no verse numbers. Also: verse 1 found when superscript verses start at 2. Still untested on
  his real file; asked for a screenshot if it still fails. Test: `bibles.js` (new superscript variant).
- **Mick — ESV cross references "can't tap the references".** Tapping a cross-reference letter showed the note as
  plain text. Now (2026.11.25.10) every reference in a note card is tappable and opens the verse card (Read it in
  context works within the same Bible). Also: a bare "1:2" only continues the previous book after ";", ",", "and",
  "cf.", so a note's own verse number ("b 1:2 Jer. 4:23") isn't misread. Test: `bibles.js`.
- **Mick — bug: his ESV Reference Bible EPUB said it "didn't have" passages a book linked to.** Cause: the lookup
  only worked when the Bible's contents named every chapter ("Genesis 1") and verse numbers were real superscripts
  (true of the shelf KJV/WEB, not of commercial EPUBs). Fixed (2026.11.25.9): find the book in the contents or a
  heading, then read chapters ("3:1" markers, or a number opening a paragraph after which verses restart at 2) and
  verses (numbers counting up, also when stuck to the next word, verse 1 unnumbered) from the text. Also: a book
  titled "English Standard Version"/ESV/NIV etc. counts as a Bible, and cards say "· ESV". Couldn't test with his
  actual file (it's on his phone); `tests/feature/bibles.js` builds three Bibles the ways real ones are made.
- **Mick — subagents must use the cheapest fitting model; very minor edits need no QA.** Added agent types in
  `.claude/agents/` (`mechanic`, `tester` on Haiku; `builder`, `reviewer` on Sonnet) so the model is fixed by the
  type, not remembered per call. Delegation now applies to any main session ("below its own tier"), not only Opus.
  Review happens once (main session); the Sonnet `reviewer` is only for large or risky changes. Typos, colors,
  spacing and doc-only edits skip tests and review: build + syntax check only. No app change, no preview release.
- **Mick — likes the way back, wants it on its own line under the header, readable, visible in the same place with
  the controls hidden, without overlapping the text.** Built 2026.11.25.8: `#rCrumb` row (32 px) under `#rTop`; in
  overlay (focus) mode it's absolutely placed at 49 px and the text area moves down (`.crumbing`); otherwise it's a
  normal flex row. The re-flow anchors on the exact jumped-to word (first try anchored on the page top and landed
  on verse 5 instead of 8). Header back arrow is plain again. Test: `delight.js`.
- **Mick — tapping the goal circle after the goal is met plays the celebration too** (2026.11.25.7; popup shows as
  well). Test: `delight.js`.
- **Mick — the "Return to …" toast didn't look tappable and covered the title; "move it or do it another way".**
  Claude's call (2026.11.25.6): the back arrow becomes "‹ <book>" in the link colour (iOS's "◀ Safari" pattern), plus
  a small "‹ <book>" at the top left of the page with the controls hidden. No toast, nothing to swipe. Same end
  rules (leave the book, 10 minutes). Test: `delight.js`.
- **Mick — the celebration creature should be amorphous:** no eyes or mouth, only vaguely apparent appendages that
  stretch a bit, subtle, at the bottom of the screen. Rebuilt (2026.11.25.5): the outline is computed each frame
  (12 points, smooth curve) so the blob flows; it stays within ~25 px of the bottom; the page line fades while it
  plays (in narrow bottom space it would otherwise sit on the text). No sparkles.
- **Mick — celebrate reaching the reading goal:** the drop comes alive as a little creature, plus a 7-second toast.
  Built 2026.11.25.4 (`Drop.celebrate` in `k_blob.js`, called from `recordStats`). Claude's calls: a drop-shaped
  body with eyes, smile and arms (the drop's own shape, so it reads as the drop waking up), two hops with waving
  arms, a sparkle burst, ~3.3 s, then it melts back; starts from the drop, else the goal circle; skipped with
  Reduce Motion. Test: `delight.js`.
- **Mick — feedback on the Nov 25 batch (2026.11.25.3).** (2) A link into another book: no hollow drop; a toast
  "Return to <title>" that lasts until he leaves the Bible, flicks it away, or 10 minutes. (3) He doesn't like the
  tab-bar fill; instead a small progress circle in the reader, visible with the controls hidden, nothing else on it,
  absent without a goal; tap → "x minutes read today" / "Goal x minutes". (4) Haptics didn't work → removed.
  Claude's calls: the whole toast is the way back (no extra button); another toast in the meantime is followed by the
  return toast again; the circle sits at the bottom right beside the page line; the same-book hollow drop stays.
  Test: `delight.js` updated.
- **Mick (screen recording) — Scroll mode glitch in The Imitation of Christ.** Past the "Book I" heading the page went
  blank and raced to chapter XX. Cause: Scroll mode keeps ~5 sections rendered and removes far ones above the screen
  with a scrollTop correction; iPhone Safari ignores that correction during a coasting swipe, and Imitation's
  preface is ~9,600 px, so the page jumped that far into unrendered text. Fix (2026.11.25.2): never remove or prepend
  above the screen while a swipe is moving (finger down, or a scroll event in the last 700 ms; auto-scroll exempt);
  tidy 800 ms after it stops. Test: `scrolljump.js` (old code: a 9,662 px jump; now 0).
- **Mick — drop stage 2: unsure about the pool.** Saw mock-ups of the four pool takes, wasn't sure he likes the idea,
  asked for other ways to make the app delightfully useful. Offered: where you were (A), today's reading (B),
  chapter horizon (C), then scripture peek, exact citations, open into your book, sleep timer, today's highlight,
  haptics. **He chose "all except 4 and 5" (read as: not the sleep timer, not today's highlight), all at once, and
  went to bed: "make any decisions you can on your own".** Built as 2026.11.25.1. Claude's calls:
  - Ghost: replaces the back pill; back-and-forth; 3-minute fade; cross-book ghost at the line's start with ‹.
  - Peek: never inside a Bible; Bible = most recently read, downloaded first, KJV default; ≤8 verses; position
    looked up again after opening (opening a book can renumber words — the first try landed a few words off).
  - Today's drop: 15-minute default goal when none is set (so the gauge means something); ripple once a day.
  - Haptics: best-effort borrowed iOS 18 switch tick; may not fire during momentum scrolling. Feel unverified.
  - Resume: only if you left from inside a book; the back button means "next time, the library".
  - Citations: verse ranges for Bibles, "Book I, ch. XII" style elsewhere.
  Tests: `delight.js` (all six), older tests switched from `#backPill` to `#dropGhost`.

## 2026-11-24

- **Mick — Aa drop works except going to Speed.** Switching to Speed rebuilds the panel twice within ~20 ms (Speed
  needs no layout), and the new control's first ResizeObserver callback moved the drop to the end before the
  queued slide ran. Fix (2026.11.24.12, `k_blob.js`): a `pending` flag blocks the ResizeObserver until the slide
  starts. Test: `aadrop.js` (scroll → speed, speed → pages, mid-slide).
- **Mick — the sidebar handle should scroll through all the pages, not just the first wheel** (Imitation: the bulk
  of the book is one section, pages 30–300+). Fix (2026.11.24.11): dragging the line seeks every wheel to the spot
  under the thumb and Go targets that exact spot (page shown under Go); moving a wheel clears it. Test: `spine.js`.
- **Mick (screenshot, Imitation of Christ) — three wheels hard to read; Go doesn't include the chapter title.**
  Causes: a wrapper heading ("The Imitation of Christ") took the first wheel, pushing Book I–IV to the second and
  chapters to the third; long names truncated; contents list names chapters only "I". Fix (2026.11.24.10): skip
  wrappers (level choice penalises a level where one entry holds >50% of the book; shallower leaves like Preface
  stay beside it), short wheel names (text before ":"), wheels sized by their names, pages only as a second wheel,
  and Go reads the subtitle under a numbered heading. Same fix tidies Les Misérables, Karamazov, Gatsby.
- **Mick — wheels: "drag and flick to scroll the wheels quickly"; and drag the sidebar to move through books
  faster.** Cause of the weak flick: `.spnmap` still had `touch-action:none` from the old drag spine; Safari applies
  ancestors' touch-action, Chrome doesn't (so tests passed here). Removed; `spine.js` now fails if any ancestor of
  a wheel says `none`. Momentum itself is native iOS scroll-snap and can't be checked headless (no WebKit here).
  New: dragging the thin left line spins the first wheel to that point of the book; wheels fill in at rest.
  (2026.11.24.9)
- **Mick — toasts: move to the top, match the theme, swipe away.** Built 2026.11.24.8: `#toast` sits under the
  top safe area, uses `--surface`/`--ink`/`--line` (in a book: `--page-bg`/`--page-ink`/`--page-link`, via
  `body:has(#v-reader:not([hidden]))`), drops in from the top, flicks away up (26px) or sideways (64px); a short
  drag springs back and stays 2.6 s more (progress toasts stay). Test: `toast.js`.
- **Mick — "the drop in the reading options still doesn't work right."** The mode/segmented controls slid after
  2026.11.24.6, but the theme swatches and font tiles (`.themes`, `.fontrow`, `.fontgrid`) weren't `.seg`, so their
  selection still jumped. Now they get a sliding accent **ring** (same stretch-and-settle motion; `.drop-ring`,
  `.lqr`). Test: `aadrop.js`.
- **Mick — "I can't even see all the books"; wants wheels.** His idea: a vertical wheel with momentum and an
  indicator on the current book; when it lands, a chapter wheel, then a verse wheel; commit with Go, not on
  release. Offered A (picker wheels, his idea + thin spine map kept), B (grids, Bible-app style), C (one zooming
  wheel). **He chose A, plus typed references in search, and said build it (no mock-up).** Built 2026.11.24.7:
  the spine's drag/step-sideways/pointer-speed code is gone; the setting reads List | Wheels (value still 'spine').
  Calls: native scroll-snap for momentum (feels like iOS pickers); wheels refill after 160 ms of quiet; single-
  chapter books (Jude) still get a chapter wheel ("Jude 1:3"); novels' third level is pages (Loc in Scroll mode).
  Test: `spine.js` (rewritten for wheels).
- **Mick — the drop didn't flow in the reading options (Aa) panel like in Settings.** Causes: switching mode
  rebuilds the panel (twice: before and after `switchMode`), so the mode control was new each time and the drop was
  placed, not slid; controls in folds only woke when ≥90% in view inside the scrolling sheet, so many never did.
  Fix in `k_blob.js` (2026.11.24.6), general for any screen: the drop remembers each control's last position (by
  `id`/`data-set`) and a redrawn control slides from there, continuing mid-slide if a second redraw lands during the
  slide (negative animation delay); a control woken by a tap slides; wake at 60% in view. Test: `aadrop.js`.
- **Mick — feel check on 2026.11.24.4: very sluggish, and it jumps at the top/bottom.** Fix (2026.11.24.5): slow
  step 22→14px per item and normal speeds count as fast (0.5 px/ms, was 0.8); the end-snap is replaced by a
  room-aware catch-up in the last stretch of the line (the last item arrives exactly at the end). Tried making the
  catch-up apply everywhere: that is just absolute tracking again and kills fine control, so it's only near the
  ends. Test: steady slide to the bottom never moves more than 3 books per 4px (old version: 42-book jump).
- **Mick — feel check: the spine is too sensitive; Jude is hard to get to.** Cause: the main line followed the
  thumb absolutely and is proportional to length, so Jude was ~1px and 66 books got ~6px each. Fix
  (2026.11.24.4): pointer-style selection — touch-down is absolute, then relative and speed-sensitive (slow ≈ a
  fingertip, 22px, per book; a quick swipe still covers the whole Bible); ends snap only when heading for them; a
  dot marks the pick on the line. Inner line the same. Test: `spine.js` (slow fingertip from Revelation → Jude and
  holds; quick swipe reaches the start).
- **Mick — spine for big books: step sideways (option 1 + a bit of 2).** His idea: slide to the book, slide right
  into its chapters, slide up/down to pick. He asked how Revelation 22 works at the bottom edge: the inner line is
  always full height and starts at the matching spot, so the bottom of Revelation lands on 22 and there's room to
  go up. Saw a mock-up first, then OK'd the build (2026.11.24.3). Claude's calls: inner chapters evenly spaced
  (short psalms as easy as long ones); plain novels step into pages; moving right freezes the item so a drift
  doesn't change it; further right is finer; the lens fits the big label to the width and hides the inner line's
  own labels near the thumb. Rejected: fine-tune-only (runs out of room at edges) and the swell (slippery).
- **Mick — the List | Spine switch belongs in the reader's Aa panel, not app Settings.** Moved (2026.11.24.2) to Aa →
  More text options → Contents (and Word display in Speed mode). Still one global setting.
- **Mick — feel check: the drop between Contents and Notes didn't travel** (it shrank on one tab and grew on the
  other). Cause: switching tabs redrew the whole sheet, so the tab control was a new element and the drop grew in
  fresh. Fix (2026.11.24.1): the Contents | Notes control (`#tocTabs`) stays put and only `#tocPane` below it is
  redrawn; the Both/Contents/Bookmarks switch also updates in place. Rule for the future: **to get the flowing drop
  on a `.seg`, flip `aria-pressed` on the existing buttons; never re-render the control.** Test: `sheet.js`
  checks the same element is kept and the drop is mid-stretch partway through.

## 2026-11-23

- **Mick — one sheet for contents, bookmarks and notes: build A and C, switchable in Settings.** Shown three
  mock-ups (A two tabs, B one list, C the spine), he chose to have both A and C, with a Settings switch. Claude: A
  first (2026.11.23.6) because C reuses its search, bookmark placement and drop; C next round. Claude's calls: the
  Contents search covers titles, bookmarks and the book's text (so it does what the magnifying glass does; the
  magnifying glass was kept, ask him whether to drop it); the filter is a native picker under the filter icon (no new
  UI to learn); the Both/Contents/Bookmarks switch only appears once a book has a bookmark; numbers are pages in
  Pages mode (estimated for sections not yet laid out) and locations in Scroll; the sheet keeps a steady height so
  switching tabs doesn't jump; in-sheet taps re-render in place (re-opening the sheet made the 420 ms ghost-tap
  guard eat quick taps). Test: `tests/feature/sheet.js`.
  Mick then OK'd removing the magnifying glass from the top bar (done with the spine round).
- **Claude — the spine (2026.11.23.7).** Built option C as a Settings choice (Reading → Contents: List | Spine).
  Calls: release jumps to the chapter start (the big label says exactly where you'll land) rather than a raw
  position; releasing off the spine cancels (no cancel button); with a search typed the spine swaps to the same
  result list as List (one search behaviour to learn), rather than lighting beads; resting labels use the chapter
  level whose count best fits the height. Removed the magnifying glass and the old search sheet (`openSearch`).
  Gotcha: don't name an inner element class `spine` — `#sheet` carries `.spine` too. Test: `tests/feature/spine.js`.
- **Mick — drop stage 1 feel check: "feels great" (Nov 23, 2026).** Stage 2 (pull-up pool) is a go in principle.
  Claude recommended building the contents/notes sheet first as its own round, then drop stage 2, so each feel
  check is about one change and the pool can include the new sheet as a bead.
- **Mick — the guide drop (Nov 23, 2026).** He wants one living drop of the accent colour as a calm guide: fun
  (personality, never in the way), a guide where accent colour already is (selections animate from old to new, plus
  a few non-obvious controls made noticeable), and an assistant (tap/hold/drag gestures replacing hidden controls).
  It must always be on screen: tab indicator, or the bottom base the app sits on. Of three takes he chose
  **1: Foundation** (bottom base). Stage 1 built (2026.11.23.2, `src/k_blob.js`): one fixed drop on the tab bar and
  as reading progress in the reader (controls hidden); `.seg` selections flow. **He asked to be reminded to come
  back and add Option 3 (the pull-up pool) if he likes it**; it's in Pending changes in `PRODUCT.md`. Not yet
  verified on a real iPhone (bottom-edge position vs the home indicator, how the stretch feels under a thumb).
  Mick (same day) couldn't see the reader drop (a progress-sized line was a 6px speck on page 11 of 5126, so 2026.11.23.4 makes it a 36px bead that rides along the bottom): it only showed with the controls hidden, so 2026.11.23.3 shows it in Pages and Scroll whether or not the controls are up, above the home indicator. Stage 1 has no touch response yet (press/hold/drag is stage 2). Mick then asked (2026.11.23.5) for the drop to be the scrubber itself while the controls are up, dripping down to the bottom edge when they hide, and travelling from the scrubber to whichever tab he goes to next; built (the native scrubber thumb is invisible, the drop is drawn over it). Rejected for now: "Offspring" (highlights as droplets; adds more than it removes) and edge-pull "Frame".
- **Mick — work happens in preview (Nov 23, 2026).** He wants the live app left alone while he tests: all source,
  tests and docs moved into `ToozeReader-preview`, which is now the working repo. Approved versions are released to
  `readfast-app` with `tools/release.sh`, and every release is logged in `docs/RELEASES.md` so it can be undone.
  `tools/ship-preview.sh` (readfast-app → preview) is retired; it would have overwritten preview work.
- **Fix — bottom info line overlapped text (2026.11.23.1).** With the bars hidden, the text area now ends above
  the "Page X of Y" line, whatever the home-indicator inset. Test: `tests/feature/runfoot.js`.
- **Mick — model workflow.** Haiku copies notes verbatim into Pending changes. Opus interprets, plans options and
  writes briefs (`docs/briefs/`), and reviews. Sonnet builds from briefs. Haiku tests and does chores. Mick runs the
  session on Opus; Opus delegates the cheaper work itself (standing permission in CLAUDE.md). Nothing ships to
  preview without an Opus review.

## 2026-11-22

- **Mick — overall direction.** The #1 goal is *delightful usefulness*: maximum usefulness with very little on
  screen, no feature that needs explaining, communication through color/size/position/motion rather than labels,
  and purposeful motion that feels good. Claude acts as "director of delightful usefulness", using subagents in
  specific roles only where they help. Written into `CLAUDE.md`.
- **Mick — new features start with 3 options** (2 proven, 1 boundary-pushing), each with feel, screen, risks and
  cost, plus a recommendation. Small things (implementation, polish, bug fixes) Claude decides alone.
- **Mick — test before release.** New work ships automatically to a preview app; it goes to the live app only after
  he tests it on his iPhone and approves. Replaces the Nov 12 rule of merging straight to `main`.
- **Mick — preview repo.** A new, separate repo `michaelmatusikjr/ToozeReader-preview` (GitHub Pages at
  /ToozeReader-preview/) starts as a copy of the live app. The older `tooz-preview` repo holds abandoned experiments
  and is left untouched. The new repo is a deploy target only: `tools/ship-preview.sh` copies the built site from
  `readfast-app`, so there is one source of truth and releasing is just merging `ereader` into `main`. The copy is
  named "Tooz Preview" with an orange-tinted icon and its own cache name.
- **Claude — What's new across previews.** `WHATSNEW` collects everything since the last live release, so the live
  release tells him (and other users) the whole story; it starts fresh after each live release.
- **Claude — model use.** opus for design options and tricky debugging; sonnet for building and review; haiku for
  tests, version bumps and docs. Roster in `HANDBOOK.md`.
