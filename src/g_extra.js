/* ---------- version and what's new ---------- */
const APP_VERSION='2026.12.31.4';
/* Release notes, newest first. Every push to main adds (or extends) the top entry.
   items: what the tour shows, one card each. k: 'new' | 'change' | 'look'. snip: a key in TOUR_SNIPS (optional).
   fixes: bug fixes, listed plainly on the tour's last card. Older releases stay here as text for Settings. */
const RELEASES=[
  { v:'2026.12.31.4', d:'Dec 31, 2026',
    items:[
      { k:'new', h:'Replace a book, keep your notes', snip:'replace',
        t:'Add a newer copy of a book, file or web page and tap Replace it. Your place, highlights and notes move to the same words.' },
      { k:'new', h:'A PDF’s own chapters', snip:'txtchap',
        t:'Contents shows the chapters a PDF comes with. Add an old PDF again and replace it to see them.' },
      { k:'change', h:'PDFs read straight through',
        t:'Running titles and page numbers are left out, and sentences carry on over the page.' }
    ],
    fixes:['A book added back from the archive has its highlights, bookmarks and place on the right words, even if its text changed.',
      'Web pages that said no article text was found, such as a recipe filed under cookies, now load.',
      'Web pages keep captions, small headings, boxed text and the lines of a poem. A link to a text file gets its chapters.',
      'Speed, sentence steps and read aloud no longer stop after “Mr.”, “U.S.” or “Jan.”.',
      'Stats starts the new day at 0 when it was left open overnight.',
      'Archiving a finished book shows the day you finished it.',
      'Page numbers in Contents, Bookmarks and Notes match the page.',
      'Library cards stay the same width while you search.',
      'Exported files keep accented letters in their names.'] },
  { v:'2026.12.31.3', d:'Dec 31, 2026',
    items:[
      { k:'change', h:'Pasted text looks right', snip:'pastemd',
        t:'Text copied from a chat or a notes app shows its bold, lists and quotes instead of stars and dashes.' },
      { k:'new', h:'Chapters in plain text', snip:'txtchap',
        t:'Lines like “CHAPTER I” in a text file or pasted text become chapters. Add an old file again to see it.' },
      { k:'new', h:'Bookmark in Speed',
        t:'In Speed, tap Bookmarks, then Bookmark this place.' }
    ],
    fixes:['Web pages keep every line of their lists, and their tables. Add an old page again to get what was missing.',
      'Markdown files keep their footnotes, which open with a tap, and lines that start with a label in brackets.',
      'Long words fit in Speed, with the coloured letter on its marks.',
      'HTML files have contents, made from their headings.',
      'A long name with no spaces no longer pushes the ✕ or the Stats page off the screen.',
      'Times no longer read “1 h 60 min”.',
      'Search in Notes shows the part of a long highlight that matches.'] },
  { v:'2026.12.31.2', d:'Dec 31, 2026',
    items:[
      { k:'change', h:'Search by the words alone', snip:'nopunct',
        t:'Commas, dashes and apostrophes no longer matter in any search. Type “my shepherd i shall” and the verse is found.' },
      { k:'change', h:'Markdown files look right',
        t:'Bold, italics, lists, quotes and code show as they should. Add an old file again to see it.' }
    ],
    fixes:['Search finds ESV verses that have note letters in them, such as “I shall not want”.',
      'Highlights, copies, exports and saved words no longer include the ESV’s note letters.',
      'Restoring an older backup keeps the books you finished since then in your count.',
      'After a quick look at another page, the word and sentence buttons in Speed keep your place.',
      'Undo of a deleted bookmark is saved, also after you close the book.',
      'Listen offline stops at the end of the Bible instead of reading the concordance: about 92 hours for the ESV, not 142.',
      'The ⋯ next to a highlight works in books that came back from the archive.',
      'Scrolling to the last line of a book or article finishes it.',
      'Speed mode no longer lands on a note letter after a pause.',
      'The tutorial describes how to delete a downloaded voice, and three messages say eReader instead of the old name.'] },
  { v:'2026.12.31.1', d:'Dec 31, 2026',
    items:[
      { k:'new', h:'The verse, in your Notes', snip:'noteref',
        t:'Highlights and bookmarks in a Bible show their verse in the Notes tab, and in what you copy or export.' },
      { k:'new', h:'Undo for Start over',
        t:'Start over from the beginning can be undone; your place comes back.' }
    ],
    fixes:['Reset reading options no longer freezes Stats, clears your yearly goal or brings back a deleted theme.',
      'After several quick looks, or going to a saved word, your place in the book stays where it was, and “‹ Back” leads to it.',
      'Finished books stay counted when you start them over, delete them or archive them again. Both tiles in Stats agree.',
      'A place restored from a backup stays after you reopen eReader.',
      'Speed mode shows the same percentage as Pages and Scroll.',
      '“Left in chapter” counts the chapter in the ESV, not the whole book of the Bible; “‹ Back to …” names the chapter.',
      'Search inside every book opens the right spot in a book you hadn’t opened yet.',
      'Tapping a Bible reference no longer looks in a book that only has “Bible” in its name.',
      'Speed mode skips cross-reference letters and footnote numbers.',
      'Search no longer finds the ESV’s printed chapter lists, which aren’t shown.',
      'Older text files and web pages keep their curly quotes, dashes and accents.',
      'Something deleted in Storage stays deleted if you close eReader right after.',
      'Contents search takes “john 3:16-18”, “First John 4:8” and “I John 4:8”.',
      'A bookmark removed in the Notes tab leaves the list at once.',
      'Going to a psalm shows its title.',
      'A theme tapped at night is used for that night.'] },
  { v:'2026.12.30.8', d:'Dec 30, 2026',
    items:[
      { k:'change', h:'Tap a Bible book’s name for its chapters', snip:'bookname',
        t:'In a Bible, the book’s name at the top opens its chapters. So does “JEREMIAH 3” in the ESV’s text. The ESV’s printed chapter lists are gone from the reading; they show when “Use pop-up navigation” is No.' }
    ],
    fixes:[] },
  { v:'2026.12.30.7', d:'Dec 30, 2026', items:[],
    fixes:['Opening another page of the eReader site can’t replace the app’s offline copy.'] },
  { v:'2026.12.30.6', d:'Dec 30, 2026', items:[],
    fixes:['Read aloud has its sound back: the new way of playing from 2026.12.30.4 is switched off. With the phone locked, live reading may still stop after a stretch.'] },
  { v:'2026.12.30.5', d:'Dec 30, 2026',
    items:[
      { k:'change', h:'A book’s own links work', snip:'booklinks',
        t:'The chapter list that opens each book of the ESV, “return to table of contents”, and printed contents pages in any book can be tapped. “‹ Back to …” returns.' }
    ],
    fixes:[] },
  { v:'2026.12.30.4', d:'Dec 30, 2026',
    items:[
      { k:'change', h:'Lock the phone, keep listening', snip:'lockplay',
        t:'Read aloud with a natural voice goes on when the phone locks or you switch apps. The lock screen has pause, and back or forward a sentence.' }
    ],
    fixes:['Locking the phone no longer stops read aloud, live or from a downloaded book.',
      'The gap when the natural voice moved to its next stretch is gone; only the normal pauses are left.'] },
  { v:'2026.12.30.3', d:'Dec 30, 2026',
    items:[
      { k:'change', h:'Pop-up navigation can be off', snip:'popno',
        t:'On the ESV’s Preferences page, “Use pop-up navigation” now takes No. A cross-reference letter or footnote marker then goes to its note in the book, and a reference there goes to its verse. “‹ Back to …” returns.' }
    ],
    fixes:['In a Bible’s printed cross references, “ver. 2” and “ch. 3:16” can be tapped too.'] },
  { v:'2026.12.30.2', d:'Dec 30, 2026',
    items:[
      { k:'change', h:'A Bible opens on its parts', snip:'bibsec',
        t:'Contents in a Bible now starts with front matter, Old Testament, New Testament and back matter. Tap one for its books, then chapter and verse as before.' }
    ],
    fixes:['Tapping a book far down the Bible’s list opens its chapters at chapter 1, not partway down.'] },
  { v:'2026.12.30.1', d:'Dec 30, 2026',
    items:[
      { k:'change', h:'A quick look keeps your place', snip:'peek',
        t:'Open an old highlight, a library search result or a Bible reference, and your place in that book stays where it was. It moves once you read on about two pages from there.' },
      { k:'change', h:'Type a verse in the ESV',
        t:'Type “jn 3:16” or “jude 5” in the Contents search to go straight there, also when the contents list only the books.' },
      { k:'change', h:'Finished stays finished',
        t:'Opening a finished book no longer takes its finished mark off, and marks lost that way are back. Start over still clears it.' },
      { k:'new', h:'Undo a removed highlight',
        t:'Remove a highlight by mistake and Undo brings it back, with its note.' },
      { k:'new', h:'Already in your library',
        t:'Add a book you already have, and eReader offers to open that one instead.' }
    ],
    fixes:['Highlights and bookmarks stay on the right words after a book is downloaded again.',
      'Saved data from an archived book no longer lands on a different book, and bookmarks keep their colour and character in the archive.',
      'Notes save while you type; a half-written review or pasted text is kept if you close the panel.',
      'Time on a page counts when you switch apps, jump or turn back, and pausing read aloud counts what you heard.',
      'Reading time and percentages round down, so the goal and 100% show only when you’re there.',
      'A Bible’s progress ends at Revelation, not at the tables and concordance behind it.',
      'A new read-aloud speed starts with the next sentence or the one after.',
      'A book deleted while it downloads stays deleted; waiting books say so, and a tap moves one up.',
      'An update that doesn’t load completely no longer breaks reading offline.',
      'Erase everything also deletes voices and saved audio.',
      'Theme names sit under their own colours, and the bar for selected text fits small phones.'] },
  { v:'2026.12.17.2', d:'Dec 17, 2026',
    items:[
      { k:'change', h:'Smoother reading aloud', snip:'natjoin',
        t:'The natural voice now joins the sentences it has ready into one stretch, so there’s just a short, even pause between sentences instead of a gap.' }
    ],
    fixes:[] },
  { v:'2026.12.17.1', d:'Dec 17, 2026',
    items:[
      { k:'new', h:'Go straight to any verse', snip:'bibgrid',
        t:'In a Bible, tap a book in Contents, then a chapter number, then a verse number. The verse glows for a moment so you can find it.' },
      { k:'change', h:'Read aloud skips verse numbers',
        t:'Verse numbers are no longer read out. A new chapter is announced instead: “John, chapter 3.”' },
      { k:'change', h:'Psalms flow',
        t:'Poetry set one line per row, like the Psalms, is now read as whole sentences, without a stop at every line.' }
    ],
    fixes:['The ESV no longer shows its footnotes, cross references and menus in the middle of the text; tap a letter or [1] to see a note.','Copying from the ESV now cites the chapter too (John 3:16).'] },
  { v:'2026.12.02.1', d:'Dec 2, 2026',
    items:[
      { k:'change', h:'Make the bookmark, then place it', snip:'bmplace',
        t:'The bookmark button now starts with the bookmark’s colour and character. Tap Place the bookmark and it lands at the top of the page, ready to drag where you want it.' },
      { k:'change', h:'See where a bookmark lands', snip:'bmdrag',
        t:'Hold a bookmark and it lifts above your thumb; a thin line in the text shows where it will land. It’s also easier to pick up, at any text size.' },
      { k:'change', h:'Simply eReader',
        t:'The app is now called eReader. A Home Screen icon you already have keeps its old name until you add it again.' },
      { k:'change', h:'No more backup reminders',
        t:'Backup reminders no longer pop up. Save a backup any time in Settings → Backup and storage.' }
    ],
    fixes:['A new bookmark no longer slips to the end of the line above.'] },
  { v:'2026.12.01.1', d:'Dec 1, 2026',
    items:[
      { k:'change', h:'Settings, sorted', snip:'setcats',
        t:'Settings is now a short list. Tap a category to open it; each row shows what it’s set to now.' },
      { k:'new', h:'Suggested books', snip:'sugbooks',
        t:'The starter books now live in Settings → Library and books. Tap Add and the book downloads right away.' },
      { k:'new', h:'A welcome for new readers',
        t:'Someone opening eReader for the first time picks how they like to read and which books they want, and those books download for them.' }
    ],
    fixes:[] },
  { v:'2026.11.30.5', d:'Nov 30, 2026',
    items:[
      { k:'new', h:'A tour of what’s new', snip:'releases',
        t:'After an update, eReader shows each new thing in a short animated tour like this one. Settings → Help keeps the notes for every release, and What’s new plays this tour again.' }
    ],
    fixes:[] },
  { v:'2026.11.30.4', d:'Nov 30, 2026', initial:true,
    t:'The first release: Pages, Scroll and Speed reading; a library with a starter shelf; highlights, notes and bookmarks; Bible references; themes; reading goals and stats; read aloud with natural voices; and Listen offline.' }
];
const verNum=v=>String(v||'').split('.').reduce((a,x)=>a*1000+(+x||0),0);

/* ---------- snips: small live illustrations of just the part of eReader that changed ----------
   Each returns markup for a .snip stage. Draw with theme colours (var(--...)) so a snip matches the reader's theme.
   Kit: .sn-card (a settings group), .sn-row, .sn-btn, .sn-sheet (slides up), .sn-tap (a finger tap: put it where the tap lands).
   Animations loop on --snt (the snip's cycle length); keyframes are in a_head.html under "snips". */
const TOUR_SNIPS={
  replace:()=>`<div class="snip" style="--snt:4.4s">
    <div class="sn-card">
      <span class="sn-btn sn-hit">Replace it<i class="sn-tap"></i></span>
      <span class="sn-btn">Open the one I have</span>
      <div class="sn-line w80" style="background:var(--hl1);height:9px"></div>
    </div>
  </div>`,
  pastemd:()=>`<div class="snip" style="--snt:4.4s">
    <div class="sn-card" style="font-family:var(--f-read,Georgia,serif);font-size:13px;gap:6px">
      <div class="sn-row" style="justify-content:flex-start;gap:4px"><b>Key point:</b><i>Romans 8</i></div>
      <div class="sn-row" style="justify-content:flex-start"><span style="color:var(--accent)">•</span><div class="sn-line w60"></div></div>
      <div class="sn-row" style="justify-content:flex-start"><span style="color:var(--accent)">•</span><div class="sn-line w70"></div></div>
    </div>
  </div>`,
  txtchap:()=>`<div class="snip" style="--snt:4.4s">
    <div class="sn-card">
      <div class="sn-row sn-hit" style="position:relative"><b style="color:var(--accent)">CHAPTER I</b><span class="sn-mono">1</span><i class="sn-tap"></i></div>
      <div class="sn-row"><b>CHAPTER II</b><span class="sn-mono">48</span></div>
      <div class="sn-row"><b>CHAPTER III</b><span class="sn-mono">95</span></div>
    </div>
  </div>`,
  nopunct:()=>`<div class="snip" style="--snt:4.4s">
    <div class="sn-card">
      <div class="sn-row"><span class="sn-btn" style="flex:1;font-weight:400">my shepherd i shall</span></div>
      <div class="sn-row" style="justify-content:flex-start;gap:4px;font-size:12px"><span>The Lord is</span><mark class="sn-hit" style="background:color-mix(in srgb,var(--accent) 22%,transparent);color:var(--accent);font-weight:700;border-radius:4px;padding:1px 3px">my shepherd; I shall</mark><span>not…</span></div>
    </div>
  </div>`,
  peek:()=>`<div class="snip" style="--snt:4.4s">
    <div class="sn-card">
      <div class="sn-row sn-hit" style="position:relative"><span class="sn-dot"></span><div class="sn-line w80" style="flex:1"></div><i class="sn-tap"></i></div>
      <div class="sn-row"><b>Your place</b><span class="sn-mono">61%</span></div>
      <div class="sn-line" style="position:relative;margin:0"><span style="position:absolute;inset:0 39% 0 0;border-radius:3px;background:var(--accent)"></span></div>
    </div>
  </div>`,
  lockplay:()=>`<div class="snip" style="--snt:4s">
    <div class="sn-card"><div class="sn-row"><b>Chapter 3</b><span class="sn-mono">9:41</span></div>
      <div class="sn-wave"><i style="flex:5"></i><i style="flex:3"></i><i style="flex:6"></i><i style="flex:4"></i><span class="sn-head"></span></div>
      <div class="sn-row" style="justify-content:space-evenly"><b>${ICON.bsent}</b><b>${ICON.pause}</b><b>${ICON.fsent}</b></div>
    </div>
  </div>`,
  natjoin:()=>`<div class="snip" style="--snt:4s">
    <div class="sn-card"><div class="sn-row"><b>${ICON.speaker}</b><span></span></div>
      <div class="sn-wave"><i style="flex:5"></i><i style="flex:3"></i><i style="flex:6"></i><i style="flex:4"></i><span class="sn-head"></span></div>
    </div>
  </div>`,
  popno:()=>`<div class="snip" style="--snt:4.4s">
    <div class="sn-card">
      <div class="sn-row"><span>Use pop-up navigation</span><span class="sn-btns"><span class="sn-btn">Yes</span><span class="sn-btn sn-hit">No<i class="sn-tap"></i></span></span></div>
    </div>
  </div>`,
  noteref:()=>`<div class="snip" style="--snt:4.4s">
    <div class="sn-card"><div class="sn-line w80" style="background:var(--hl1);height:9px"></div><div class="sn-line w60" style="background:var(--hl1);height:9px"></div><div class="sn-row"><span class="sn-hit" style="color:var(--accent);font-weight:700;font-size:12px">Jeremiah 3:12</span></div></div>
  </div>`,
  bookname:()=>`<div class="snip" style="--snt:4.4s">
    <div class="sn-card"><div class="sn-row" style="justify-content:center"><span class="sn-btn sn-hit">Jeremiah ⌄<i class="sn-tap"></i></span></div><div class="sn-line w80"></div></div>
    <div class="sn-sheet"><div class="sn-grab"></div><div class="sn-grid">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<span class="sn-n">${n}</span>`).join('')}</div></div>
  </div>`,
  booklinks:()=>`<div class="snip" style="--snt:4.4s">
    <div class="sn-card" style="color:var(--page-link)">
      <div class="sn-row"><span>Jeremiah 1</span><span>Jeremiah 2</span></div>
      <div class="sn-row"><span class="sn-btn sn-hit">Jeremiah 3<i class="sn-tap"></i></span><span>Jeremiah 4</span></div>
    </div>
  </div>`,
  bibsec:()=>`<div class="snip" style="--snt:4.4s">
    <div class="sn-card">
      ${['Front matter','Old Testament','New Testament','Back matter'].map((t,x)=>x===2?`<span class="sn-btn sn-hit">${t}<i class="sn-tap"></i></span>`:`<span class="sn-btn">${t}</span>`).join('')}
    </div>
  </div>`,
  bibgrid:()=>`<div class="snip" style="--snt:4.4s">
    <div class="sn-card">
      <div class="sn-row"><b>‹ John</b><span></span></div>
      <div class="sn-grid">${[1,2,3,4,5,6,7,8,9,10].map(n=>n===3?`<span class="sn-n sn-hit">3<i class="sn-tap"></i></span>`:`<span class="sn-n">${n}</span>`).join('')}</div>
    </div>
  </div>`,
  bmplace:()=>`<div class="snip" style="--snt:4.6s">
    <div class="sn-card">
      <div class="sn-bmrow">${ICON.mark}<span class="sn-dot on"></span><span class="sn-dot"></span><span class="sn-dot"></span><span class="sn-dot"></span></div>
      <div class="sn-row"><div class="sn-line w60"></div></div>
      <span class="sn-btn sn-place">Place the bookmark<i class="sn-tap"></i></span>
    </div>
  </div>`,
  bmdrag:()=>`<div class="snip" style="--snt:4.8s">
    <div class="sn-text"><div class="sn-line w80"></div><div class="sn-line w70"></div><div class="sn-line w80"></div><div class="sn-line w60"></div></div>
    <div class="sn-drag">${ICON.mark}<i class="sn-car"></i><i class="sn-thumb"></i></div>
  </div>`,
  setcats:()=>`<div class="snip" style="--snt:4.6s">
    <div class="sn-card">
      <div class="sn-row"><b>Reading</b><span class="sn-mono">›</span></div>
      <div class="sn-row sn-hit"><b>Look</b><span class="sn-mono">›</span><i class="sn-tap"></i></div>
      <div class="sn-row"><b>Library and books</b><span class="sn-mono">›</span></div>
      <div class="sn-row"><b>Backup and storage</b><span class="sn-mono">›</span></div>
    </div>
    <div class="sn-sheet"><div class="sn-grab"></div><div class="sn-ver">Look</div><div class="sn-line w80"></div><div class="sn-line w60"></div><div class="sn-line w70"></div></div>
  </div>`,
  sugbooks:()=>`<div class="snip" style="--snt:4.6s">
    <div class="sn-card">
      <div class="sn-row"><b>Pride and Prejudice</b><span class="sn-mono">✓</span></div>
      <div class="sn-row sn-btns"><b>Moby-Dick</b><span class="sn-btn sn-hit">Add<i class="sn-tap"></i></span></div>
      <div class="sn-row"><b>Treasure Island</b><span class="sn-btn">Add</span></div>
    </div>
  </div>`,
  releases:()=>`<div class="snip" style="--snt:5.2s">
    <div class="sn-card">
      <div class="sn-row"><b>eReader</b><span class="sn-mono">${APP_VERSION}</span></div>
      <div class="sn-row sn-btns"><span class="sn-btn">What’s new</span><span class="sn-btn sn-hit">Release notes<i class="sn-tap"></i></span></div>
    </div>
    <div class="sn-sheet">
      <div class="sn-grab"></div>
      <div class="sn-ver">${APP_VERSION}</div><div class="sn-line w80"></div><div class="sn-line w60"></div>
      <div class="sn-ver">${RELEASES[RELEASES.length-1].v} <span>Initial release</span></div><div class="sn-line w70"></div>
    </div>
  </div>`
};

const relItems=r=>(r.items||[]);
/* the tour: one card per new thing, then a card listing the fixes */
function whatsNewTour(rels){
  rels=(rels&&rels.length?rels:[RELEASES[0]]);
  const items=rels.flatMap(relItems), fixes=rels.flatMap(r=>r.fixes||[]);
  const cards=items.map(it=>`<div class="tcard2">
      ${it.snip&&TOUR_SNIPS[it.snip]?TOUR_SNIPS[it.snip]():''}
      <b class="t-h">${it.h}</b><div class="small t-t">${it.t}</div></div>`);
  if(fixes.length) cards.push(`<div class="tcard2"><b class="t-h">Fixed</b><ul class="t-fix">${fixes.map(f=>`<li>${f}</li>`).join('')}</ul></div>`);
  if(!cards.length) cards.push(`<div class="tcard2"><b class="t-h">Small improvements</b><div class="small t-t">Nothing new to see, just things running better.</div></div>`);
  const n=cards.length;
  openSheet('What’s new in eReader', `<div class="tour" id="tourTrack">${cards.join('')}</div>
    <div class="tour-foot">${n>1?`<div class="tour-dots">${cards.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div>`:'<span></span>'}
    <button class="btn primary" type="button" data-act="next" id="tourNext">${n>1?'Next':'Got it'}</button></div>`,
    { next:()=>{ const tr=$('#tourTrack'), i=Math.round(tr.scrollLeft/tr.clientWidth); if(i>=n-1) closeSheet(); else tr.scrollTo({left:(i+1)*tr.clientWidth, behavior:'smooth'}); } }, 'tourSheet');
  const tr=$('#tourTrack');
  tr.addEventListener('scroll',()=>{ const i=Math.round(tr.scrollLeft/tr.clientWidth);
    document.querySelectorAll('.tour-dots i').forEach((d,k)=>d.classList.toggle('on',k===i));
    $('#tourNext').textContent= i>=n-1?'Got it':'Next'; },{passive:true});
}
/* Settings → Help → Release notes: every release as text, newest first */
function releaseNotesSheet(){
  openSheet('Release notes', `<div class="wn">${RELEASES.map(r=>`<div class="rel">
      <div class="rel-h"><b>${r.v}</b><span class="small">${r.initial?'Initial release · ':''}${r.d}</span></div>
      ${r.t?`<div class="small">${r.t}</div>`:''}
      ${relItems(r).map(it=>`<div class="wn-i"><b>${it.h}</b><div class="small">${it.t}</div></div>`).join('')}
      ${(r.fixes||[]).length?`<div class="wn-i"><b>Fixed</b><ul class="t-fix small">${r.fixes.map(f=>`<li>${f}</li>`).join('')}</ul></div>`:''}
    </div>`).join('')}</div>`, {});
}
const whatsNewSheet=()=>whatsNewTour([RELEASES[0]]);
/* shown once after an update; never on the very first launch. Covers every release since the last one seen. */
function checkUpdated(hadData){
  const seen=LS.get('seenVer','');
  LS.set('seenVer',APP_VERSION);
  if(!hadData || seen===APP_VERSION) return;
  const sv=verNum(seen), rels=RELEASES.filter(r=>!r.initial && verNum(r.v)>sv);
  const show=()=>whatsNewTour(rels);
  setTimeout(()=>{ if($('#sheet').hidden && $('#v-reader').hidden) show(); else toast('eReader was updated', {label:'What’s new', fn:show}, 8000); }, 900);
}

/* ---------- storage used ---------- */
const fmtBytes=n=>n<1024?Math.round(n)+' B':n<1048576?Math.round(n/1024)+' KB':n<1073741824?(n/1048576).toFixed(n<10485760?1:0)+' MB':(n/1073741824).toFixed(1)+' GB';
function sizeOf(x){
  if(x==null) return 0;
  if(x instanceof Blob) return x.size;
  if(ArrayBuffer.isView(x)) return x.byteLength;
  if(typeof x==='string') return x.length*2;
  if(Array.isArray(x)){ let n=0; for(const v of x) n+= typeof v==='string'? v.length*2+8 : typeof v==='number'? 8 : sizeOf(v); return n; }
  if(typeof x==='object'){ let n=0; for(const k in x) n+=sizeOf(x[k]); return n; }
  return 8;
}
async function bookBytes(id){
  const t=await Store.get('texts',id).catch(()=>null); if(!t) return 0;
  let n=0; for(const k of ['words','ends','blocks','wf','notes','breaks','chapters']) n+=sizeOf(t[k]);
  for(const f of (t.images&&t.images.files)||[]) n+= f.blob?f.blob.size:(f.data||'').length;
  for(const f of (t.font&&t.font.faces)||[]) n+= f.blob?f.blob.size:(f.data||'').length;
  return n;
}
async function storageSummary(el, short){
  if(!el) return;
  try{
    if(navigator.storage&&navigator.storage.estimate){ const e=await navigator.storage.estimate(); el.innerHTML= short? `<b>${fmtBytes(e.usage||0)}</b> on this phone` : `eReader is using <b>${fmtBytes(e.usage||0)}</b> on this device${e.quota?' (space allowed: about '+fmtBytes(e.quota)+')':''}.`; }
    else el.textContent='This browser doesn’t report how much space eReader uses.';
  }catch(err){ el.textContent='Couldn’t read storage use.'; }
}
/* Storage: one list of everything kept on the phone, biggest first. Swipe a row left to delete it; the delete itself
   waits until the Undo toast is gone (STG.hide keeps the row out of the list meanwhile), so Undo can't lose anything. */
const STG={hide:new Set(), timers:{}};
async function stgItems(){
  const items=[];
  for(const d of LIB){ if(d.pending) continue; items.push({k:'book:'+d.id, kind:'Book', name:d.title, n:await bookBytes(d.id)}); }
  try{ const root=await navigator.storage.getDirectory(); const a=await root.getDirectoryHandle('audiobooks');
    for await (const [id,h] of a.entries()){ if(h.kind!=='directory') continue; let n=0; for await (const [,f] of h.entries()) if(f.kind==='file') n+=(await f.getFile()).size;
      const d=LIB.find(x=>x.id===id); items.push({k:'audio:'+id, kind:'Saved audio', name:d?d.title:'Removed book', n}); } }catch(e){}
  try{ const root=await navigator.storage.getDirectory(); const dir=await root.getDirectoryHandle('piper'); const sums={};
    for await (const [name,h] of dir.entries()){ const m=h.kind==='file' && name.match(/^(.+?)\.onnx(\.json)?$/); if(m) sums[m[1]]=(sums[m[1]]||0)+(await h.getFile()).size; }
    const known=PIP_VOICES.flatMap(g=>g[1]);
    for(const v in sums){ const kv=known.find(x=>x[0]===v); items.push({k:'voice:'+v, kind:'Voice', name:kv?kv[1]:v, n:sums[v]}); } }catch(e){}
  return items.filter(x=>!STG.hide.has(x.k)).sort((a,b)=>b.n-a.n);
}
async function storageSheet(again){
  if(!again) openSheet('Storage','<p class="note">Adding it up…</p>');
  const items=await stgItems();
  let other=0; try{ for(let k=0;k<localStorage.length;k++){ const key=localStorage.key(k); if(key.startsWith('rf.')) other+=(key.length+(localStorage.getItem(key)||'').length)*2; } }catch(e){}
  if($('#sheet').hidden) return;
  const row=(cls,inner)=>`<div class="li ${cls}" style="cursor:default"><span class="grow" style="min-width:0">${inner[0]}</span><span class="small" style="font-family:var(--f-mono);white-space:nowrap">${inner[1]}</span></div>`;
  openSheet('Storage', `
    <p class="note" style="margin-top:0" id="stgUse"></p>
    <div class="list" id="stgList">${items.map(x=>`<div class="swrow" data-k="${esc(x.k)}"><button class="swdel" type="button" tabindex="-1">Delete</button>${row('swfront',[`<b>${esc(x.name)}</b><span class="small" style="display:block">${x.kind}</span>`, fmtBytes(x.n)])}</div>`).join('')}${row('',['<b>Notes, highlights, settings and reading log</b>', fmtBytes(other)])}</div>`);
  storageSummary($('#stgUse'), true);
  swipeRows($('#stgList'), stgDelete);
}
/* Before a starter-shelf book's download is deleted, remember a few words at each saved place (reading position,
   highlights, bookmarks). If the book later downloads with a different word count (import rules changed since), the
   places are found again by those words (moveToAnchors), so notes don't drift. Adding back an archived book and replacing a book
   with a newer copy (f_js3.js) use the same. */
/* a place in a book's words: e, a highlight's last word; q, its words (or the ones that follow); b and a, the words before and after it */
const anchorAt=(t,s,e)=>({i:s, ...(e!=null?{e}:{}), q:joinWords(t,s,e!=null?e:s+7), b:s>0?joinWords(t,Math.max(0,s-8),s-1):'', a:e!=null?joinWords(t,e+1,e+8):''});
function anchorsOf(d,t){
  const L=[], pt=i=>{ if(typeof i==='number' && i>0 && i<t.words.length) L.push(anchorAt(t,i)); }; pt(d.pos); pt((LS.get('pos.'+d.id,null)||{}).pos); pt(LS.get('tear.'+d.id,null)); pt(d.nearAsked);
  for(const b of d.bookmarks||[]) pt(b.i); for(const h of d.highlights||[]) if(h.s<t.words.length) L.push(anchorAt(t,h.s,h.e));
  for(const w of WORDS) if(w.docId===d.id && w.pos<t.words.length) L.push(anchorAt(t,w.pos,w.pos));
  return {n:t.words.length, L};
}
async function keepAnchors(d){ try{ const t=await Store.get('texts',d.id); if(t&&t.words) d.reAnc=anchorsOf(d,t); }catch(e){} }
/* the anchors an archived book kept (older records have no words around a place, only the highlight's own) */
function keptAnchors(kp,count){
  const L=[]; if(kp.progress && kp.progress.pos>0) L.push({i:kp.progress.pos, q:kp.progress.q||'', b:kp.progress.b||''});
  for(const b of kp.bookmarks||[]) L.push({i:b.i, q:b.q||'', b:b.b||''}); for(const h of kp.highlights||[]) L.push({i:h.s, e:h.e, q:h.q||'', b:h.b||'', a:h.a||''});
  return {n:count, L};
}
const bareWord=w=>String(w||'').toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu,'');
/* Finds places again in another copy of the book. The text is compared as one run of letters, so it doesn't matter where words are split
   or what the punctuation is. Long quotes are looked up first; the short ones are then looked for near where those went. */
function placeFinder(text, R0){
  const W=text.words, wf=text.wf&&text.wf.length===W.length?text.wf:null, n=W.length, off=new Int32Array(n+1); let s='';
  for(let k=0;k<n;k++){ off[k]=s.length; if(!(wf&&wf[k]&F_N)) s+=bareWord(W[k]); } off[n]=s.length;
  const wordOf=c=>{ let lo=0, hi=n-1; while(lo<hi){ const m=(lo+hi+1)>>1; if(off[m]<=c) lo=m; else hi=m-1; } return lo; };
  const edge=c=>c>=s.length || off[wordOf(c)]===c;
  const find=(q,near)=>{ if(!q) return -1; const ok=c=>edge(c) && (q.length>=12 || edge(c+q.length));
    let f=s.indexOf(q,near), r=near>0? s.lastIndexOf(q,near-1) : -1; while(f>=0 && !ok(f)) f=s.indexOf(q,f+1); while(r>=0 && !ok(r)) r=r>0? s.lastIndexOf(q,r-1) : -1;
    return f<0? r : r<0? f : f-near<=near-r? f : r; };
  const known=[], out=new Map(), clampW=i=>Math.max(0,Math.min(n-1,i));
  const guess=i=>{ let k=null; for(const x of known) if(!k || Math.abs(x[0]-i)<Math.abs(k[0]-i)) k=x; return clampW(k? i+k[1]-k[0] : Math.round(i*n/Math.max(1,R0.n))); };
  const L=R0.L.map(x=>({...x, w:String(x.q||'').split(/\s+/).map(bareWord).filter(Boolean), bb:bareWord(x.b), aa:bareWord(x.a)})).sort((x,y)=>Math.min(80,y.w.join('').length+y.bb.length)-Math.min(80,x.w.join('').length+x.bb.length));
  const put=(x,c,c2)=>{ const a=wordOf(c), b=x.e==null? a : Math.max(a,wordOf(Math.max(c,c2-1))); if(x.q.length>=12 || x.bb || x.aa) known.push([x.i,a]); out.set(x.key,{s:a,e:b}); };
  const rest=[]; for(const x of L){ x.key=x.i+'-'+(x.e==null?'':x.e); x.q=x.w.join(''); if(out.has(x.key)) continue; const near=off[guess(x.i)]; let c=-1;
    if(x.q) for(const [b,a] of [[x.bb,x.aa],[x.bb,''],['',x.aa],['','']]){ const at=find(b+x.q+a,near); if(at>=0){ c=at+b.length; break; } }
    if(c>=0) put(x,c,c+x.q.length); else rest.push(x); }
  for(const x of rest){ if(out.has(x.key)) continue; const g=guess(x.i), near=off[g], far=Math.max(2500,s.length*.02), C=[];   /* changed inside: its first or last words, near where it should be */
    for(const m of [8,5]) if(!C.length && x.w.length>m){ const h=x.w.slice(0,m).join(''), z=x.w.slice(-m).join(''), a=find(h,near), q=x.q.length;
      if(a>=0) C.push([a,-1]); const t=x.e==null? -1 : find(z,near+Math.max(0,q-z.length)); if(t>=0) C.push([-1,t+z.length]);
      if(C.length===2){ const d=t+z.length-a; if(d>h.length && d<=q*1.5+60) C.splice(0,2,[a,t+z.length]); }
      for(const y of C.splice(0)){ const c=y[0]<0? off[wordOf(Math.max(0,y[1]-q))] : y[0], c2=y[1]<0? Math.min(s.length,c+q) : y[1]; if(Math.abs(c-near)<=far) C.push([c,c2]); } }
    C.sort((a,b)=>Math.abs(a[0]-near)-Math.abs(b[0]-near)); if(C[0]) put(x,...C[0]); else out.set(x.key,{s:g, e:clampW(g+(x.e==null?0:x.e-x.i)), lost:!!x.q}); }
  return out;
}
/* moves every saved place of a book (its reading place, highlights, bookmarks, saved words) into a new copy's words. A highlight whose words are
   gone keeps them in its note. Returns how many there were */
function moveToAnchors(meta, text){
  let R0=meta.reAnc; delete meta.reAnc; if(!R0) return 0; const W=text.words, n=W.length;
  if(R0.a) R0={n:R0.n, L:Object.keys(R0.a).map(i=>({i:+i, q:R0.a[i]}))};   /* kept by a version before Jan 2027 */
  if(R0.n===n && R0.L.every(x=>{ const a=bareWord(joinWords(text,x.i,x.e==null?x.i+11:x.e)), q=bareWord(x.q); return a.startsWith(q) || q.startsWith(a); })) return 0;   /* the same copy */
  const F=placeFinder(text,R0), P=i=>{ if(!(i>0)) return i; const x=F.get(i+'-'); return x? x.s : Math.min(n-1,Math.round(i*n/Math.max(1,R0.n))); };
  if(typeof meta.pos==='number') meta.pos=P(meta.pos); if(typeof meta.nearAsked==='number') meta.nearAsked=P(meta.nearAsked);
  const lp=LS.get('pos.'+meta.id,null); if(lp && typeof lp.pos==='number'){ lp.pos=P(lp.pos); LS.set('pos.'+meta.id,lp); }
  const tr=LS.get('tear.'+meta.id,null); if(typeof tr==='number') LS.set('tear.'+meta.id,P(tr));
  let lost=0;
  if(Array.isArray(meta.highlights)) meta.highlights=meta.highlights.map(h=>{ const x=F.get(h.s+'-'+h.e); if(!x){ const s=P(h.s); return {...h, s, e:Math.max(s,P(h.e))}; }
    if(!x.lost) return {...h, s:x.s, e:x.e}; lost++; const q=(R0.L.find(y=>y.i===h.s && y.e===h.e)||{}).q; return {...h, s:x.s, e:x.s, note:(h.note? h.note+'\n\n' : '')+'These words aren’t in the new copy: “'+q+'”'}; });
  if(Array.isArray(meta.bookmarks)) meta.bookmarks=meta.bookmarks.map(b=>({...b, i:P(b.i)}));
  let ws=false; for(const w of WORDS) if(w.docId===meta.id){ const x=F.get(w.pos+'-'+w.pos); w.pos=x? x.s : P(w.pos); ws=true; } if(ws) saveWords();
  return lost;
}
function stgCollapse(row){
  if(!row) return; row.style.height=row.offsetHeight+'px'; row.style.transition='height .22s ease'; void row.offsetHeight; row.style.height='0';
  setTimeout(()=>row.remove(), 240);
}
/* what's been deleted here but can still be undone: written down, so it's finished at the next start if eReader is closed first */
const stgWaiting=()=>LS.get('stgDel',[]);
const stgForget=k=>{ const L=stgWaiting(); if(L.includes(k)) LS.set('stgDel',L.filter(x=>x!==k)); };
async function stgCommit(k){
  const type=k.slice(0,k.indexOf(':')), id=k.slice(k.indexOf(':')+1), d=LIB.find(x=>x.id===id);
  if(type==='audio'){ if(TTS.on && TTS.ab && R.meta && R.meta.id===id) ttsStop(); await abDelete(id); }
  else if(type==='voice'){ if(TTS.on && pipVoice()===id) ttsStop(); await pipRemove(id); }
  else if(d && d.source && SHELF.some(s=>s.id===id)){ if(!d.pending) return; await keepAnchors(d); await Store.del('texts',id).catch(()=>{}); BK.cache.delete(id); FTX.delete(id); touch(d); }
  else await removeBook(id);
}
/* at the start, before the library is drawn */
async function stgFinish(){
  for(const k of stgWaiting()){ const d=k.startsWith('book:') && LIB.find(x=>x.id===k.slice(5)); if(d && d.source && SHELF.some(s=>s.id===d.id)) d.pending={src:d.source};
    try{ await stgCommit(k); }catch(e){} stgForget(k); }
}
function stgDelete(row){
  const k=row.dataset.k, type=k.slice(0,k.indexOf(':')), id=k.slice(k.indexOf(':')+1);
  let msg, undo, commit=()=>stgCommit(k); const hide=[k];
  if(type==='book'){
    const d=LIB.find(x=>x.id===id); if(!d) return;
    if(R.meta&&R.meta.id===id&&R.mode) closeReader(true);
    if(d.source && SHELF.some(s=>s.id===id)){   /* starter-shelf book: only the download goes; places and notes stay */
      d.pending={src:d.source}; renderLibrary(); msg='Deleted download of '+d.title;
      undo=()=>{ d.pending=null; renderLibrary(); };
    } else {                                    /* a book he added: gone from the library, with its saved audio */
      const at=LIB.indexOf(d); LIB.splice(at,1); renderLibrary(); hide.push('audio:'+id); msg='Deleted '+d.title;
      undo=()=>{ LIB.splice(Math.min(at,LIB.length),0,d); renderLibrary(); };
      commit=()=>{ if(!LIB.includes(d)) FINLOG.keep(d); return stgCommit(k); };
    }
  } else if(type==='audio'){
    const d=LIB.find(x=>x.id===id); msg='Deleted audio'+(d?' for '+d.title:'');
    undo=()=>{};
  } else {
    const kv=PIP_VOICES.flatMap(g=>g[1]).find(x=>x[0]===id); msg='Deleted '+(kv?kv[1]:id)+' voice';
    undo=()=>{};
  }
  for(const h of hide){ STG.hide.add(h); stgCollapse(h===k?row:document.querySelector('#stgList [data-k="'+h+'"]')); }
  LS.set('stgDel',[...stgWaiting().filter(x=>x!==k), k]);
  STG.timers[k]=setTimeout(async()=>{ delete STG.timers[k]; try{ await commit(); }catch(e){} stgForget(k); for(const h of hide) STG.hide.delete(h); }, 5400);
  toast(msg, {label:'Undo', fn:()=>{
    clearTimeout(STG.timers[k]); delete STG.timers[k]; stgForget(k); undo(); for(const h of hide) STG.hide.delete(h);
    if(!$('#sheet').hidden && $('#stgList')) storageSheet(true);
  }});
}

/* ---------- search inside every book ---------- */
const FTX=new Map(); /* id -> {s: lower-case text, o: word start offsets} */
async function ftIndex(d){
  if(FTX.has(d.id)) return FTX.get(d.id);
  const t=(R.meta&&R.meta.id===d.id&&R.text)||await Store.get('texts',d.id).catch(()=>null)||fetchText(d); if(!t||!t.words) return null;
  if(t!==R.text) prepText(t, d);
  const wf=t.wf&&t.wf.length===t.words.length? t.wf : null, {s,off:o}=searchText(t.words, wf, []);
  const x={s,o,wf,t,hid:printedLists(t)}; FTX.set(d.id,x); return x;
}
/* where a Bible not open now has its printed chapter lists ("Jeremiah 1 • Jeremiah 2 …", with the "return to table of contents"
   above): they're left out of the reading unless "Use pop-up navigation" is No, so search leaves them out too */
function printedLists(t){
  const B=t.blocks||[], W=t.words, said=b=>b.e-b.s>30? '' : nameKey(W.slice(b.s,b.e).join(' ')), out=[]; if(!t.wf) return out;
  for(let q=0;q<B.length;q++){ const b=B[q]; if(/^h/.test(b.t)) continue; const top=q>0 && said(B[q-1])==='return to table of contents';
    if(![2,3,4,5].some(n=>W[b.s+n]==='•') && !(top && b.e-b.s<=4)) continue;
    const it=W.slice(b.s,b.e).join(' ').split('•').map(nameKey), m=/^(.+) 1$/.exec(it[0]);
    if(it.length>1? !(m && isBookTitle(m[1]) && it.every((x,n)=>x===m[1]+' '+(n+1))) : !(top && isBookTitle(it[0]))) continue;
    out.push([top? B[q-1].s : b.s, b.e]); }
  return out;
}
const FT_PER_BOOK=25;
async function searchAllBooks(q){
  const said=q.trim(); q=norm(q); if(q.length<3) return;
  const books=LIB.filter(d=>!d.pending), skipped=LIB.length-books.length;
  openSheet('Search inside books', `<p class="note">Searching ${books.length} book${books.length===1?'':'s'} for “${esc(said)}”…</p>`);
  const res=[]; let total=0;
  for(const d of books){
    const x=await ftIndex(d); if(!x) continue;
    const s=x.s;
    const hits=[]; let p=s.indexOf(q), n=0;
    const hid=x.hid.length && !(d.bp && d.bp.nav===false)? x.hid : null;
    while(p>=0){ const i=hid||hits.length<FT_PER_BOOK? wordAt(x.o,p) : 0; if(!hid || !hid.some(([a,b])=>i>=a&&i<b)){ n++; if(hits.length<FT_PER_BOOK) hits.push([i, wordAt(x.o,p+q.length-1)]); } p=s.indexOf(q,p+q.length); }
    if(n){ total+=n; res.push({d,x,hits,n}); }
    await new Promise(r=>setTimeout(r,0));
  }
  if($('#sheet').hidden) return;
  res.sort((a,b)=>b.n-a.n);
  const snipOf=(x,i,j)=>{ const a=Math.max(0,i-8), b=Math.min(x.t.words.length-1,j+12); return (a>0?'…':'')+hitHTML(x.t.words,x.wf,a,b,i,j)+(b<x.t.words.length-1?'…':''); };
  openSheet('Search inside books', `
    <p class="note" style="margin-top:0">${total?`“${esc(said)}” appears ${total.toLocaleString()} time${total===1?'':'s'} in ${res.length} book${res.length===1?'':'s'}.`:`“${esc(said)}” doesn’t appear in any downloaded book.`}</p>
    ${res.map(r=>`<div class="nbook"><div class="nbook-h"><b>${esc(r.d.title)}</b><span class="small">${r.n.toLocaleString()} match${r.n===1?'':'es'}</span></div>${r.hits.map(([i,j])=>`<button class="hlrow ftrow" type="button" data-act="go" data-id="${r.d.id}" data-i="${i}"><span class="bar" style="background:var(--accent)"></span><div class="grow"><div class="t">${snipOf(r.x,i,j)}</div><div class="where">${esc(chapterName(r.d,i))}${chapterName(r.d,i)?' · ':''}${pctOf(r.d,i)}%</div></div></button>`).join('')}${r.n>r.hits.length?`<p class="note" style="margin:4px 0 0">Showing the first ${r.hits.length} of ${r.n.toLocaleString()}. Open the book and use its search for the rest.</p>`:''}</div>`).join('')}
    ${skipped?`<p class="note">Not searched: ${skipped} book${skipped===1?'':'s'} on your shelf that ${skipped===1?'hasn’t':'haven’t'} been downloaded yet.</p>`:''}`, {
    go:async(b)=>{ closeSheet(); const id=b.dataset.id, i=+b.dataset.i; if(await openDoc(id)!==false){ R.returnTo='library'; goTo(i,true,true); } }
  });
}

/* ---------- export highlights, notes and bookmarks ---------- */
function exportSheet(src){
  openSheet('Export highlights and notes', `
    <p class="note" style="margin-top:0">Save every highlight, note and bookmark from “${esc(src.title)}” as a document.</p>
    <button class="btn primary block" type="button" data-act="html">Document for reading or printing (.html)</button>
    <button class="btn block" type="button" data-act="txt">Plain text (.txt)</button>
    <p class="note">The .html file opens in Safari or Files and can be printed or saved as a PDF from the share button. Plain text pastes cleanly into Notes or an email.</p>`, {
    html:()=>exportBook(src,'html'), txt:()=>exportBook(src,'txt')
  });
}
/* src is a library book or an archived record */
async function exportData(src){
  const arch=!!src.kept; const items=[];
  if(arch){
    for(const h of src.kept.highlights||[]) items.push({kind:'h', i:h.s, q:h.noteOnly?'':h.q, note:h.note||'', c:h.c, at:h.at, ref:h.ref});
    for(const b of src.kept.bookmarks||[]) items.push({kind:'b', i:b.i, q:b.q||'', name:b.name||'', at:b.at, ref:b.ref});
  } else {
    await bookSnips(src);
    for(const h of src.highlights||[]) items.push({kind:'h', i:h.s, q:snip(src,h.s,h.e), note:h.note||'', c:h.c, at:h.at, ref:vref(src,h.s,h.e)});
    for(const b of src.bookmarks||[]) items.push({kind:'b', i:b.i, q:snip(src,b.i,b.i+11), name:b.name||'', at:b.at, ref:vref(src,b.i,b.i+11)});
  }
  items.sort((a,b)=>a.i-b.i);
  const ch=i=>arch?'':chapterName(src,i);
  const groups=[]; for(const it of items){ const c=ch(it.i); if(!groups.length || groups[groups.length-1].c!==c) groups.push({c, L:[]}); groups[groups.length-1].L.push(it); }
  return {items, groups, pct:i=>src.count?pctOf(src,i):null};
}
/* a title as a file name: every letter stays, only what a file name can't hold goes */
const fileName=(t,none,max)=>[...String(t||'').normalize('NFC').replace(/[\\/:*?"<>|\u0000-\u001f]+/g,' ').replace(/\s+/g,' ').trim().replace(/^\.+/,'')].slice(0,max).join('').trim()||none;
async function exportBook(src, fmt){
  const {items, groups, pct}=await exportData(src);
  const nH=items.filter(x=>x.kind==='h'&&x.q).length, nN=items.filter(x=>x.note).length, nB=items.filter(x=>x.kind==='b').length;
  const day=new Date().toLocaleDateString([], {month:'long', day:'numeric', year:'numeric'});
  const sum=`${nH} highlight${nH===1?'':'s'}, ${nN} note${nN===1?'':'s'}, ${nB} bookmark${nB===1?'':'s'}`;
  const where=it=>{ const p=pct(it.i); return [it.ref || (p!=null?p+'%':''), it.at?fmtDay(it.at):''].filter(Boolean).join(' · '); };
  let out, type, ext;
  if(fmt==='txt'){
    const L=[src.title, src.author?'by '+src.author:'', 'Exported from eReader on '+day+' · '+sum, ''];
    for(const g of groups){ if(g.c) L.push('', '== '+g.c+' ==', '');
      for(const it of g.L){
        if(it.kind==='b') L.push('[Bookmark] '+(it.name||'Bookmark')+(it.q?' — '+it.q+'…':''));
        else { if(it.q) L.push('“'+it.q+'”'); if(it.note) L.push('Note: '+it.note); }
        const w=where(it); if(w) L.push('('+w+')'); L.push(''); } }
    out=L.filter((x,k)=>x!==''||L[k-1]!=='').join('\n'); type='text/plain'; ext='txt';
  } else {
    const body=groups.map(g=>(g.c?`<h2>${esc(g.c)}</h2>`:'')+g.L.map(it=> it.kind==='b'
      ? `<p class="bm">🔖 <b>${esc(it.name||'Bookmark')}</b>${it.q?' — '+esc(it.q)+'…':''}<span class="w">${esc(where(it))}</span></p>`
      : `<div class="h c${it.c||1}">${it.q?`<blockquote>${esc(it.q)}</blockquote>`:''}${it.note?`<p class="n"><b>Note:</b> ${esc(it.note)}</p>`:''}<span class="w">${esc(where(it))}</span></div>`).join('')).join('');
    out=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(src.title)} — highlights and notes</title><style>
body{font:17px/1.55 Georgia,serif;max-width:680px;margin:0 auto;padding:28px 20px;color:#222;background:#fff}h1{font-size:1.6em;margin:0 0 4px}.by{color:#555;margin:0}.meta{color:#777;font:13px system-ui,sans-serif;margin:6px 0 26px}
h2{font:600 15px system-ui,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#7a5a2f;margin:30px 0 10px;border-bottom:1px solid #e6dccb;padding-bottom:4px}
.h{border-left:4px solid #f2d26b;padding:2px 0 2px 14px;margin:0 0 18px;break-inside:avoid}.c2{border-color:#9fd39a}.c3{border-color:#9cc3ef}.c4{border-color:#f1a7c0}
blockquote{margin:0}.n{margin:6px 0 0;font-family:system-ui,sans-serif;font-size:15px}.w{display:block;color:#888;font:12px system-ui,sans-serif;margin-top:4px}.bm{font-family:system-ui,sans-serif;font-size:15px;margin:0 0 16px}
@media (prefers-color-scheme:dark){body{background:#151515;color:#ddd}.by{color:#aaa}h2{color:#d8b77d;border-color:#333}}
</style></head><body><h1>${esc(src.title)}</h1>${src.author?`<p class="by">${esc(src.author)}</p>`:''}<p class="meta">Exported from eReader on ${day} · ${sum}</p>${body||'<p>Nothing saved yet.</p>'}</body></html>`;
    type='text/html'; ext='html';
  }
  const name=fileName(src.title,'Book',50)+' - highlights.'+ext;
  const file=new File([out], name, {type});
  closeSheet();
  try{ if(navigator.canShare && navigator.canShare({files:[file]})){ await navigator.share({files:[file]}); return; } }catch(err){ if(err&&err.name==='AbortError') return; }
  const a=document.createElement('a'); a.href=URL.createObjectURL(file); a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast('Exported '+sum);
}

/* ---------- year in books ---------- */
/* books that are gone (deleted, or deleted from the archive) stay counted as finished */
const FINLOG={ list:()=>LS.get('finlog',[]),
  merge(L){ const all=FINLOG.list(), key=x=>x.id+'|'+(x.at?dayKey(new Date(x.at)):''), have=new Set(all.map(key)); let n=0;
    for(const x of L) if(x && x.id && !have.has(key(x))){ have.add(key(x)); all.push(x); n++; } if(n) LS.set('finlog',all); },
  keep(d){ if(!d || d.kind==='sample') return; const x=(at,rating)=>({id:d.id, title:d.title, author:d.author||'', at:at||null, rating:rating||0});
    FINLOG.merge([...(d.history||[]).filter(h=>h.status==='finished').map(h=>x(h.finishedAt,h.rating)), ...(d.finished||(d.kept&&d.status==='finished')? [x(d.finishedAt,d.rating)] : [])]); } };
const finishedCount=()=>{ const {list, undated}=finishedRecords(); return list.length+undated; };
function finishedRecords(){
  const seen=new Set(), out=[];
  const add=(id,title,author,at,rating)=>{ const k=id+'|'+new Date(at).toDateString(); if(seen.has(k)) return; seen.add(k); out.push({id,title,author,at,rating:rating||0}); };
  let undated=0;
  for(const a of ARCH.list()){ if(a.status==='finished' && a.finishedAt) add(a.id,a.title,a.author,a.finishedAt,a.rating);
    for(const h of a.history||[]) if(h.status==='finished' && h.finishedAt) add(a.id,a.title,a.author,h.finishedAt,h.rating); }
  for(const d of LIB){
    for(const h of d.history||[]) if(h.status==='finished' && h.finishedAt) add(d.id,d.title,d.author,h.finishedAt,h.rating);
    if(d.finished && d.kind!=='sample'){ if(d.finishedAt) add(d.id,d.title,d.author,d.finishedAt,0); else undated++; }
  }
  for(const x of FINLOG.list()){ if(x.at) add(x.id,x.title,x.author,x.at,x.rating); else if(!LIB.some(d=>d.id===x.id && d.finished)) undated++; }
  out.sort((a,b)=>b.at-a.at);
  return {list:out, undated};
}
function longestStreak(st, met){
  const keys=Object.keys(st).filter(met).sort(); let best=0, run=0, prev=null;
  for(const k of keys){ const t=new Date(k+'T12:00:00').getTime(); run= prev!=null && Math.round((t-prev)/86400000)===1 ? run+1 : 1; prev=t; if(run>best) best=run; }
  return best;
}
function yearHTML(st, met){
  const {list, undated}=finishedRecords(); const yr=new Date().getFullYear();
  const byYear=new Map(); for(const r of list){ const y=new Date(r.at).getFullYear(); if(!byYear.has(y)) byYear.set(y,[]); byYear.get(y).push(r); }
  const thisYear=(byYear.get(yr)||[]).length, goal=S.yearGoal||0;
  const start=new Date(yr,0,1), dayOfYear=Math.floor((Date.now()-start)/86400000)+1, daysIn=((yr%4===0&&yr%100!==0)||yr%400===0)?366:365;
  const pace=goal?Math.round(goal*dayOfYear/daysIn*10)/10:0;
  const best=longestStreak(st, met);
  const years=[...byYear.keys()].sort((a,b)=>b-a);
  return `<div class="chart" id="yearBox">
      <div class="topbar" style="padding:0"><h2>${yr} in books</h2><span class="val" style="font-family:var(--f-mono);color:var(--accent)">${thisYear}${goal?' / '+goal:''}</span></div>
      ${goal?`<p class="note" style="margin:6px 0 0">${thisYear} of ${goal} books finished${thisYear>=goal?' · goal reached':thisYear>=pace?' · on pace':' · '+Math.max(1,Math.ceil(pace-thisYear))+' behind pace'}</p><div class="goalbar"><i data-k="y" data-to="${Math.min(100,Math.round(100*thisYear/goal))}" style="width:${Math.min(100,Math.round(100*thisYear/goal))}%"></i></div>`:'<p class="note" style="margin:6px 0 0">Set a goal for the number of books to finish this year.</p>'}
      <div class="chips" id="yearChips" style="margin-top:10px">${[0,6,12,24,36,52].map(v=>`<button class="chip" type="button" data-ygoal="${v}" aria-pressed="${goal===v}">${v?v+' books':'Off'}</button>`).join('')}<input class="chip chipnum" id="yearCustom" type="number" inputmode="numeric" min="1" max="9999" placeholder="books" aria-label="Custom number of books"${[0,6,12,24,36,52].includes(goal)?'':' value="'+goal+'" aria-pressed="true"'}></div>
      <div class="tiles" style="margin-top:12px"><div class="tile"><div class="v">${best}</div><div class="k">Longest streak (days)</div></div><div class="tile"><div class="v">${list.length+undated}</div><div class="k">Books finished, all time</div></div></div>
      ${years.length?years.map(y=>{ const L=byYear.get(y); return `<details class="tdet yr"${y===yr?' open':''}><summary>${y} <span>· ${L.length} book${L.length===1?'':'s'}</span></summary><div class="list">${L.map(r=>`<div class="li" style="cursor:default"><span class="grow" style="min-width:0"><b>${esc(r.title)}</b><span class="small" style="display:block">${r.author?esc(r.author)+' · ':''}${fmtDay(r.at)}${r.rating?' · <span style="color:var(--accent)">'+starsTxt(r.rating)+'</span>':''}</span></span></div>`).join('')}</div></details>`; }).join(''):'<p class="note">Books you finish, in your library or archive, are listed here by year.</p>'}
      ${undated?`<p class="note">Not counted by year: ${undated} book${undated===1?'':'s'} marked finished before eReader recorded finish dates.</p>`:''}
    </div>`;
}

/* ---------- the keyboard never covers the field being typed into ----------
   --kb is how tall the on-screen keyboard is (sheets sit above it); a focused field is scrolled into the visible part. */
(function(){
  const vv=window.visualViewport; if(!vv) return;
  let t=0;
  const kb=()=>Math.max(0, Math.round(window.innerHeight-vv.height-vv.offsetTop));
  const isField=el=>el&&el.matches&&el.matches('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),textarea,[contenteditable=true]');
  function reveal(){
    const el=document.activeElement; if(!isField(el)) return;
    const r=el.getBoundingClientRect(), bottom=vv.offsetTop+vv.height-10;
    if(r.bottom>bottom || r.top<vv.offsetTop){ try{ el.scrollIntoView({block:'center',behavior:'smooth'}); }catch(e){ el.scrollIntoView(); } }
  }
  function sync(){ const k=kb(); document.documentElement.style.setProperty('--kb', k>80? k+'px' : '0px'); if(k>80) reveal(); }
  vv.addEventListener('resize',()=>{ clearTimeout(t); t=setTimeout(sync,60); });
  vv.addEventListener('scroll',()=>{ clearTimeout(t); t=setTimeout(sync,60); });
  document.addEventListener('focusin',e=>{ if(isField(e.target)) setTimeout(reveal,350); });
})();
