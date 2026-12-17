// Mick, Dec 17: his Crossway ESV (1) read verse numbers aloud, (2) paused at every poetry line, (3) let him pick only the
// book in Contents, (4) showed footnotes and cross references in the middle of the text. Cause of (4): every chapter file
// ends with a hidden copy of its notes (<section class="hidden">) and the book's script-only menus (<div class="hide">),
// both display:none in its stylesheet. This builds a small Bible the same way and checks all four, for a fresh import
// and for a copy added before the fix (repaired once on open, keeping a highlight on the same words).
const __E=require('../env');
const { chromium } = require('playwright');
const JSZip=require(__E.NM+'jszip');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fails=0; const ok=(n,c,x)=>{ console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?' '+JSON.stringify(x):'')); if(!c) fails++; };

const CSS='span.verse-num{font-weight:bold;font-size:75%;vertical-align:super} span.crossref{font-size:75%;vertical-align:super} span.footnote{font-size:75%;vertical-align:super} span.book-name,span.chapter-num{font-weight:bold} .hidden{display:none} .hide { display: none; } @media print{ .normal{display:none} }';
const BOOKS={Genesis:{1:12,2:9,3:7}, Psalms:{1:6,2:12}, John:{1:20,2:11,3:36}};
const vtext=(b,c,v)=>`Words of ${b} ${c} verse ${v} go here and on.`;
const fid=b=>b.toLowerCase();
function chapterFile(b){
  let h='<section epub:type="chapter">', notes='';
  for(const c in BOOKS[b]){ const n=BOOKS[b][c], up=b.replace(/s$/,'').toUpperCase(), id=`${fid(b)}${c}`;
    if(b==='Psalms'){   /* poetry: one paragraph per line, a sentence across several lines */
      h+=`<p class="line"><span class="book-name"><a>${up}</a></span><span class="chapter-num"> ${c} </span>Blessed is the man</p><p class="line">who walks not in the counsel,</p><p class="line">nor stands in the way.</p>`;
      for(let v=2;v<=n;v++) h+=`<p class="line"><span class="verse-num"><a>${v}</a></span>He is like a tree</p><p class="line-indent">planted by streams of water.</p>`;
    } else {
      h+=`<p class="normal"><span class="book-name"><a>${up}</a></span><span class="chapter-num"> ${c} </span><span class="crossref"><a href="crossrefs.xhtml#rr${id}.a">a</a></span>${vtext(b,c,1)}<span class="footnote">&#160;<a href="footnotes.xhtml#f${id}.1">[1]</a></span>`;
      for(let v=2;v<=n;v++) h+=` <span class="verse-num"><a>${v}</a></span>${vtext(b,c,v)}`+(v%5===0?'</p><p class="normal">':'');
      h+='</p>';
    }
    notes+=`<aside epub:type="footnote"><p class="note"><span><a href="#x">${b} ${c}:1 [1]</a> <span class="footnote-popup"><span>${c}:1</span> Or hidden copy of a footnote</span></span></p></aside>`
      +`<aside epub:type="footnote"><p class="crossref"><span><span>${c}:1</span> <span><a href="#v">a</a></span> Gen. 1:1; hidden copy</span></p></aside>`;
  }
  h+='</section><section class="hidden"><h1>Footnotes</h1>'+notes+'</section>'
    +'<div class="hide"><div><p class="nav-header">ESV</p><p class="nav">The Old Testament</p><p class="nav">The New Testament</p><p class="nav">Show Last Hilite</p></div>'
    +'<div><p class="nav-header">ESV • The Old Testament</p><p class="nav">Genesis • Exodus • Leviticus • Numbers • Deuteronomy • 1 Samuel</p></div>'
    +'<div><p class="nav-header">ESV • The Old Testament • BookNAME</p><p class="nav">chAPTErs</p></div></div>';
  return h;
}
async function epub(){
  const z=new JSZip(); z.file('mimetype','application/epub+zip');
  z.file('META-INF/container.xml','<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
  const doc=(t,body)=>`<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>${t}</title><link rel="stylesheet" href="styles.css"/></head><body>${body}</body></html>`;
  let man='<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="css" href="styles.css" media-type="text/css"/>', spine='', fn='<h1>Footnotes</h1>', xr='<h1>Cross-references</h1>';
  for(const b in BOOKS){ man+=`<item id="${fid(b)}" href="${fid(b)}.xhtml" media-type="application/xhtml+xml"/>`; spine+=`<itemref idref="${fid(b)}"/>`;
    z.file(`OEBPS/${fid(b)}.xhtml`, doc(b, `<h1>${b}</h1>`+chapterFile(b)));
    for(const c in BOOKS[b]){ const id=`${fid(b)}${c}`; fn+=`<p class="note" id="f${id}.1">${b} ${c}:1 [1] Or a real footnote</p>`; xr+=`<p class="crossref" id="rr${id}.a">${c}:1 a Gen. 1:1</p>`; } }
  man+='<item id="fn" href="footnotes.xhtml" media-type="application/xhtml+xml"/><item id="xr" href="crossrefs.xhtml" media-type="application/xhtml+xml"/>';
  spine+='<itemref idref="fn" linear="no"/><itemref idref="xr" linear="no"/>';
  z.file('OEBPS/styles.css', CSS); z.file('OEBPS/footnotes.xhtml', doc('Footnotes', fn)); z.file('OEBPS/crossrefs.xhtml', doc('Cross-references', xr));
  z.file('OEBPS/nav.xhtml', doc('Contents', `<nav epub:type="toc"><ol>${Object.keys(BOOKS).map(b=>`<li><a href="${fid(b)}.xhtml">${b}</a></li>`).join('')}</ol></nav>`));
  z.file('OEBPS/content.opf',`<?xml version="1.0"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>ESV Bible</dc:title><dc:language>en</dc:language><dc:identifier id="id">esvread</dc:identifier></metadata><manifest>${man}</manifest><spine>${spine}</spine></package>`);
  return [...await z.generateAsync({type:'uint8array'})];
}

(async()=>{
  const b=await chromium.launch({});
  const ctx=await b.newContext({viewport:{width:390,height:780}, serviceWorkers:'block', hasTouch:true, isMobile:true, deviceScaleFactor:1});
  await ctx.addInitScript(()=>{window.__toozKeepSample=true});
  await ctx.route(/cdnjs/,r=>r.fulfill({path:__E.NM+'jszip/dist/jszip.min.js',contentType:'application/javascript'}));
  await ctx.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('http://localhost:'+(process.env.TOOZ_PORT||8750)+'/'); await sleep(1200);
  const bytes=await epub();
  for(const old of [false, true]){
    const tag=old? 'old copy: ' : 'fresh: ';
    const r=await pg.evaluate(async({bytes,old})=>{
      const keep=cssClasses; if(old) cssClasses=css=>{ const x=keep(css); x.hide=new Set(); return x; };   /* import as before Dec 17 */
      const d=await parseFile(new File([new Uint8Array(bytes)], 'esv.epub')); cssClasses=keep;
      const m=await addDoc(d); const o={};
      if(old){ o.before=d.words.includes('chAPTErs'); const t=await Store.get('texts',m.id); delete t.hidCopies; await Store.put('texts',t);
        const k=d.words.indexOf('tree', d.words.indexOf('PSALM')); m.highlights=[{id:'h1', s:k-4, e:k, c:1}]; touch(m); }
      await openDoc(m.id);
      const W=R.words.join(' ');
      o.copies=['chAPTErs','Hilite','BookNAME','hidden'].filter(x=>W.includes(x));
      o.hl= old? textOf(R.meta.highlights[0].s, R.meta.highlights[0].e) : '';
      const jn=R.meta.chapters.findIndex(c=>c.t==='John'); let q=R.meta.chapters[jn].i; while(!(R.wf[q]&F_N)) q++;
      o.note=R.notes.has(q) && R.words.slice(R.notes.get(q), R.notes.get(q)+4).join(' ');
      const ck=[]; let i=R.meta.chapters[jn].i; while(R.words[i]!=='JOHN') i++; for(let n=0;n<3;n++){ const c=natChunkAt(i); ck.push(c.text); i=c.j; }
      const ps=R.meta.chapters.findIndex(c=>c.t==='Psalms'); i=R.meta.chapters[ps].i; while(R.words[i]!=='PSALM') i++; for(let n=0;n<2;n++){ const c=natChunkAt(i); ck.push(c.ends+'|'+c.text); i=c.j; }
      o.ck=ck;
      o.chs=R.meta.chapters.map((c,k)=>c.t+':'+bookChapters(k).map((x,y)=>chapterVerses(k,y).length).join(','));
      return o; }, {bytes, old});
    if(old) ok(tag+'imported the hidden copies the old way', r.before);
    ok(tag+'hidden note copies and menus are gone', !r.copies.length, r.copies);
    if(old) ok(tag+'a highlight stays on the same words', r.hl==='He is like a tree', r.hl);
    ok(tag+'a cross-reference letter still opens its real note', /^1:1 a Gen/.test(r.note||''), r.note);
    ok(tag+'no verse numbers read aloud; chapter announced', r.ck[0].startsWith('JOHN chapter 1. Words of John 1 verse 1') && r.ck.slice(0,3).every(t=>!/\b(2|3|4)\s*Words/.test(t)), r.ck.slice(0,3));
    ok(tag+'poetry lines read as one sentence', r.ck[3]==='block|PSALM 1. Blessed is the man who walks not in the counsel, nor stands in the way.', r.ck[3]);
    ok(tag+'chapters and verses for every book', JSON.stringify(r.chs)===JSON.stringify(['Genesis:12,9,7','Psalms:6,12','John:20,11,36']), r.chs);
  }
  /* Contents: book → chapter grid → verse grid → lands on the verse */
  await pg.evaluate(()=>openToc('toc')); await sleep(500);
  await pg.click('#tocOut .li[data-act=bk]:has-text("John")'); await sleep(400);
  const nch=await pg.$$eval('#tocOut .vgrid button', x=>x.length);
  ok('John shows 3 chapter numbers', nch===3, nch);
  await pg.click('#tocOut .vgrid button:text-is("3")'); await sleep(400);
  const nv=await pg.$$eval('#tocOut .vgrid button', x=>x.length);
  ok('John 3 shows 36 verse numbers', nv===36, nv);
  await pg.click('#tocOut .vgrid button:text-is("16")'); await sleep(1200);
  const at=await pg.evaluate(()=>({w:R.words.slice(R.pos,R.pos+9).join(' '), ref:verseRef(R.pos,R.pos+1), sheet:!$('#sheet').hidden}));
  ok('tapping 16 goes to John 3:16', at.ref==='John 3:16' && /Words of John 3 verse 16/.test(at.w) && !at.sheet, at);
  await pg.evaluate(()=>openToc('toc')); await sleep(800); await pg.click('#tocOut .li.on'); await pg.waitForSelector('#tocOut [data-act=gback]',{timeout:5000}).catch(()=>{});
  await pg.click('#tocOut [data-act=gback]'); await sleep(300);
  ok('back returns to the books', await pg.$$eval('#tocOut .li[data-act=bk]', x=>x.length)===3);
  ok('no page errors', !errs.length, errs);
  await b.close();
  console.log(fails? `${fails} FAILED` : 'ALL PASS'); process.exit(fails?1:0);
})();
