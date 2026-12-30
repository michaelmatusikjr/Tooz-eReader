// Mick, Dec 30: the "Jeremiah 1 • Jeremiah 2 …" list and "(return to table of contents)" that open each book of his ESV
// were plain text. A book's own links to its other pages now work: in a new import from the file's links, and in a copy
// added before (no text.links) worked out from the wording. Titles, web links and script-only pop-ups stay plain.
const __E=require('../env');
const { chromium } = require('playwright');
const JSZip=require(__E.NM+'jszip');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fails=0; const ok=(n,c,x)=>{ console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?' '+JSON.stringify(x):'')); if(!c) fails++; };
async function epub(title, files, nav, css){
  const z=new JSZip(); z.file('mimetype','application/epub+zip');
  z.file('META-INF/container.xml','<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="O/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
  const doc=body=>`<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>x</title><link rel="stylesheet" href="s.css"/></head><body>${body}</body></html>`;
  let man='<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="css" href="s.css" media-type="text/css"/>', sp='';
  Object.keys(files).forEach((f,i)=>{ man+=`<item id="f${i}" href="${f}" media-type="application/xhtml+xml"/>`; sp+=`<itemref idref="f${i}"/>`; z.file('O/'+f, doc(files[f])); });
  z.file('O/s.css', css||''); z.file('O/nav.xhtml', doc(`<nav epub:type="toc"><ol>${nav.map(([t,h])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ol></nav>`));
  z.file('O/content.opf',`<?xml version="1.0"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${title}</dc:title><dc:language>en</dc:language><dc:identifier id="id">${title}</dc:identifier></metadata><manifest>${man}</manifest><spine>${sp}</spine></package>`);
  return [...await z.generateAsync({type:'uint8array'})];
}
const BK={Genesis:3, Psalms:2, Obadiah:1, John:3}, one=b=>b==='Psalms'?'Psalm':b, id=b=>b.toLowerCase();
function bible(){
  const f={'toc.xhtml':`<h1 id="top">ESV Bible<br/>Table of Contents</h1><p><a href="pre.xhtml#p">Preface</a></p><p><a href="#ot">The Old Testament</a></p><p><a href="http://www.example.org/x">Our Website</a></p><h3 id="ot">The Old Testament</h3>`
    +Object.keys(BK).map(b=>`<p class="toc1"><a href="${id(b)}.main.xhtml#m">${b.replace(' ','&#160;')}</a></p>`).join(''), 'pre.xhtml':'<h1 id="p">Preface to the Test Edition</h1><p>Some opening words here.</p>'};
  for(const b in BK){ const n=BK[b];
    f[id(b)+'.main.xhtml']=`<h1 id="m">${b}</h1><p class="link"><span><a href="toc.xhtml#top">(return to table of contents)</a></span></p><p class="index"><span>`
      +(n===1?`<a href="${id(b)}.xhtml#v1">${b}</a>`:Array.from({length:n},(_,i)=>`<a onclick="nav.wait(); return true;" href="${id(b)}.xhtml#v${i+1}">${one(b)}&#160;${i+1}</a>`).join('&#160;&#8226; '))+'</span></p>';
    let h=''; for(let c=1;c<=n;c++){ h+=(c===2?`<h3 id="v${c}">A Section Title</h3>`:'')+`<p class="normal"${c===2?'':` id="v${c}"`}><span class="book-name"><a class="pop-link" href="${id(b)}.main.xhtml#m">${one(b).toUpperCase()}</a></span><span class="chapter-num"> ${c} </span>First words of ${b} chapter ${c} here.`;
      for(let v=2;v<=30;v++) h+=` <span class="verse-num"><a class="pop-link">${v}</a></span>Words of ${b} ${c} verse ${v} go here and on for a while.`; h+='</p>'; }
    f[id(b)+'.xhtml']=h; }
  return epub('ESV Bible', f, [['Table of Contents','toc.xhtml'],['Preface to the Test Edition','pre.xhtml'],...Object.keys(BK).map(b=>[b,id(b)+'.main.xhtml'])],
    'span.verse-num{font-weight:bold;font-size:75%;vertical-align:super} span.book-name,span.chapter-num{font-weight:bold}');
}
const novel=()=>{ const f={'c.xhtml':'<h1>Contents</h1>'+[1,2,3].map(n=>`<p><a href="t${n}.xhtml">Chapter ${n}</a></p>`).join('')};
  for(const n of [1,2,3]) f[`t${n}.xhtml`]=`<h2><a href="c.xhtml">Chapter ${n}</a></h2><p>${`Story words of part ${n} go on. `.repeat(60)}${n===1?'See <a href="t3.xhtml">the third chapter</a> for more.':''}</p>`;
  return epub('A Novel', f, [['Contents','c.xhtml'],...[1,2,3].map(n=>['Chapter '+n,`t${n}.xhtml`])]); };

(async()=>{
  const b=await chromium.launch({});
  const ctx=await b.newContext({viewport:{width:390,height:780}, serviceWorkers:'block', hasTouch:true, isMobile:true, deviceScaleFactor:1});
  await ctx.addInitScript(()=>{window.__toozKeepSample=true});
  await ctx.route(/cdnjs/,r=>r.fulfill({path:__E.NM+'jszip/dist/jszip.min.js',contentType:'application/javascript'}));
  await ctx.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('http://localhost:'+(process.env.TOOZ_PORT||8750)+'/'); await sleep(1200);
  /* every link as "its words > the words it leads to" */
  const open=(bytes,old)=>pg.evaluate(async({bytes,old})=>{ let m=old&&LIB.find(x=>x.title===old);
    if(!m) m=await addDoc(await parseFile(new File([new Uint8Array(bytes)],'b.epub')));
    if(old){ await closeReader(); const t=await Store.get('texts',m.id); delete t.links; await Store.put('texts',t); }
    await openDoc(m.id); const g=[]; let last=null;
    for(const [i,l] of R.links){ if(l!==last){ g.push([i,i,l.t]); last=l; } else g[g.length-1][1]=i; }
    return g.map(([a,b,t])=>R.words.slice(a,b+1).join(' ')+' > '+R.words.slice(t,t+4).join(' ')); }, {bytes,old});
  const bb=await bible(), nb=await novel();
  for(const old of [null,'ESV Bible']){ const tag=old?'old copy: ':'fresh: ', L=await open(bb,old), has=x=>L.includes(x);
    ok(tag+'chapter lists lead to their chapters', has('Genesis 1 > GENESIS 1 First words') && has('Genesis 3 > GENESIS 3 First words') && has('Psalm 1 > PSALM 1 First words') && has('John 3 > JOHN 3 First words'), L.slice(0,14));
    ok(tag+'a chapter opens at the section title above it', has('John 2 > A Section Title JOHN'));
    ok(tag+'a one-chapter book’s list works', has('Obadiah > OBADIAH 1 First words'));
    ok(tag+'“return to table of contents” works in every book', L.filter(x=>x==='(return to table of contents) > ESV Bible Table of').length===4);
    ok(tag+'the printed contents page works', has('Preface > Preface to the Test') && has('The Old Testament > The Old Testament Genesis') && has('Genesis > Genesis (return to table') && has('John > John (return to table'));
    ok(tag+'nothing else is a link', L.length===4+9+6, L.length);
    for(const mode of ['pages','scroll']){
      await pg.evaluate(async mode=>{ await switchMode(mode); await goTo(R.meta.chapters.find(c=>c.t==='John').i); }, mode); await sleep(700);
      const w=pg.locator('#v-reader w.lk:visible',{hasText:/^3/}).last(); await w.tap(); await sleep(900);
      const at=await pg.evaluate(()=>[R.words.slice(R.pos,R.pos+2).join(' '), $('#toast').innerText.trim(), $('#toast').hidden]);
      ok(tag+mode+': a tap goes to the chapter, with a way back', at[0]==='JOHN 3' && /Back to John/.test(at[1]) && !at[2], at);
      await pg.evaluate(()=>ghostBack()); await sleep(500);
      ok(tag+mode+': back returns to the list', await pg.evaluate(()=>R.words[R.pos]==='John' && R.pos<=R.meta.chapters.find(c=>c.t==='John').i+1));
    } }
  let L=await open(nb,null);
  ok('any book: contents page and links in the text; titles stay plain', JSON.stringify(L)===JSON.stringify(['Chapter 1 > Chapter 1 Story words','Chapter 2 > Chapter 2 Story words','Chapter 3 > Chapter 3 Story words','the third chapter > Chapter 3 Story words']), L);
  L=await open(nb,'A Novel'); ok('any book, old copy: its contents page', L.length===3 && L[1]==='Chapter 2 > Chapter 2 Story words', L);
  ok('no page errors', !errs.length, errs);
  await b.close();
  console.log(fails? `${fails} FAILED` : 'ALL PASS'); process.exit(fails?1:0);
})();
