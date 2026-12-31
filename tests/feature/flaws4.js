// The 8 flaws and improvements A and B from the review of 2026.12.31.2. Numbers in the test names are the review's; run one with
// `node tests/feature/flaws4.js 6`. Tests run at the same time, each in its own phone.
const __E=require('../env');
const { chromium } = require('playwright');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ok=(n,c,x)=>console.log((c?'PASS ':'FAIL ')+n+(!c&&x!==undefined?' '+JSON.stringify(x):''));
(async()=>{
  const b=await chromium.launch(), only=process.argv[2], jobs=[];
  const T=(name,f)=>{ if(only && !name.split(' ').includes(only)) return; jobs.push(async()=>{
    const ctx=await b.newContext({viewport:{width:393,height:852}, serviceWorkers:'block', hasTouch:true, isMobile:true});
    await ctx.addInitScript(()=>{ window.__toozKeepSample=true; window.__toozWelcome=true; });
    await ctx.route(/fonts\.(googleapis|gstatic)/, r=>r.abort());
    const p=await ctx.newPage(); p.errs=[]; p.on('pageerror',e=>p.errs.push(e.message));
    try{ await p.goto('http://localhost:'+(process.env.TOOZ_PORT||8750)+'/'); await sleep(1300);
      await p.evaluate(()=>{ const w=document.querySelector('#welcome .wlx'); if(w) w.click(); const o=openSheet; openSheet=(...a)=>{ o(...a); sheetAt=-1e4; }; closeSheet(); window.nap=ms=>new Promise(r=>setTimeout(r,ms));
        window.mk=async(words,title,o={})=>{ const N=words.length, ends=[], blocks=[]; let s=0; for(let k=0;k<N;k++) if(k%56===55||k===N-1){ ends.push(k); blocks.push({t:'p',s,e:k+1}); s=k+1; } return addDoc({title,kind:'text',words,ends,blocks,chapters:[]}); };
        window.show=d=>d.blocks.map(b=>b.t+(b.d||'')+(b.q?'q':'')+': '+d.words.slice(b.s,b.e).join(' ')); });
      await sleep(200); await f(p); }catch(e){ ok(name+' ran',false,e.message.split('\n')[0]); }
    ok(name+': no page errors',!p.errs.length,p.errs); await ctx.close(); }); };
  const ev=(p,f,a)=>p.evaluate(f,a), has=(L,x)=>L.includes(x);
  const river='The river ran on past the mill and the children played there all day long. '.repeat(3).trim();

  T('1 web page', async p=>{
    const r=await ev(p,river=>{ const P=`<p>${river}</p>`.repeat(4), art=x=>show(extractArticle('<title>T</title><body><article><h1>T</h1>'+P+x+'</article></body>','https://x.y')).slice(5);
      return { list:art('<h2>Ingredients</h2><ul><li>2 cups flour</li><li>3 eggs<ul><li>large</li></ul></li></ul><ol><li><p>Whisk.</p><p>Rest.</p></li><li value="5">Fry.</li></ol>'),
        menu:art('<ul><li><a href=/a>Home</a></li><li><a href=/b>A long link to some other article entirely</a></li><li>Share</li></ul>'),
        link:art('<ul><li>Flour</li><li>Milk</li><li><a href=/a>Vanilla</a></li></ul>'),
        table:art('<table><tr><th>Day</th><th>Open</th></tr><tr><td>Mon</td><td><p>9 to 5</p></td></tr></table><dl><dt>Term</dt><dd>Meaning</dd></dl>'),
        layout:show(extractArticle('<title>L</title><body><table><tr><td>x</td><td><p>'+river+'</p><p>'+river+'</p></td></tr></table></body>','https://x.y')).length }; }, river);
    ok('1 short list lines stay, nested, with their numbers', r.list.join('|')==='h3: Ingredients|li: 2 cups flour|li: 3 eggs|li1: large|li: 1. Whisk. Rest.|li: 5. Fry.', r.list);
    ok('1 menus still go', r.menu.length===0, r.menu);
    ok('1 a link in a list stays', r.link.join('|')==='li: Flour|li: Milk|li: Vanilla', r.link);
    ok('1 table rows and definitions stay', r.table.join('|')==='p: Day · Open|p: Mon · 9 to 5|p: Term|p: Meaning', r.table);
    ok('1 a page laid out in a table is read cell by cell', r.layout===3, r.layout);
  });
  T('2 markdown', async p=>{
    const r=await ev(p,async()=>{ const md=t=>show(fromMarkdown(t)), o={};
      o.label=md('[Speaker 1]: What does it ask?\n\n[Bob]: Yes.\n\nEnd.'); o.links=md('See [it][1].\n\n[1]: https://a.b/c "T"\n[2]: <x y>\n[3]: ../a.md\n[4]: example.com'); o.none=md('Text[^z] and `[^1]`.\n\n[^1]: Kept.');
      const d=await parseFile(new File(['# Study\n\nRome.[^a] Again.[^b]\n\n[^b]: Second\n    more.\n[^a]: From Corinth, **AD 57**.\n\nLast.'],'s.md')); o.fn=show(d); o.notes=d.notes.map(([a,b])=>[d.words[a],d.words[b],d.words[b+1]]);
      const m=await addDoc(d); S.mode='scroll'; await openDoc(m.id); await nap(300); o.shown=document.querySelectorAll('#scFlow w.n').length===2; o.rn=R.notes.size; return o; });
    ok('2 lines with a label stay', r.label.join('|')==='p: [Speaker 1]: What does it ask?|p: [Bob]: Yes.|p: End.', r.label);
    ok('2 link addresses still go', r.links.join('|')==='p: See it.', r.links);
    ok('2 footnotes move to the end, numbered', r.fn.join('|')==='h2: Study|p: Rome. 1 Again. 2|p: Last.|p: 1. From Corinth, AD 57.|p: 2. Second more.', r.fn);
    ok('2 the numbers lead to their notes', r.notes.join('|')==='1,1.,From|2,2.,Second' && r.rn===2 && r.shown, r);
    ok('2 a note nobody points to is kept', r.none[0].includes('Text[^z]') && r.none[0].includes('[^1]') && r.none[1]==='p: 1. Kept.', r.none);
  });
  T('3 speed', async p=>{
    const r=await ev(p,async()=>{ const W='righteousness understanding responsibility Nebuchadnezzar internationalization the'.split(' '), m=await mk(W,'S'); S.mode='speed'; await openDoc(m.id); const st=$('#stage').getBoundingClientRect(), bad=[];
      for(const z of [24,44,60,72]){ S.speedSize=z; applyLook(); W.forEach((w,i)=>{ showChunk(i); const l=$('#wl').getBoundingClientRect(), q=$('#wp').getBoundingClientRect(), e=$('#wr').getBoundingClientRect(); if(l.left<st.left||e.right>st.right||Math.abs(q.left+q.width/2-st.left-st.width/2)>3) bad.push([z,w]); }); }
      return {bad, the:$('#word').style.fontSize}; });
    ok('3 long words fit, with the red letter on its marks', !r.bad.length, r.bad); ok('3 a short word keeps its size', r.the==='', r);
  });
  T('4 html file', async p=>{
    const r=await ev(p,async river=>{ const d=await parseFile(new File([`<title>G</title><h1>Wheels</h1><p>${river}</p><h2>Stones</h2><p>${river}</p>`],'g.html')); return d.chapters.map(c=>c.t+c.d+d.words[c.i]); },river);
    ok('4 headings are chapters', r.join()==='Wheels0Wheels,Stones1Stones', r);
  });
  T('5 long name', async p=>{
    const r=await ev(p,async()=>{ const m=await mk(Array(600).fill('word'),'The_Pilgrims_Progress_John_Bunyan_1678_complete_edition'), o=[]; S.mode='scroll'; await openDoc(m.id); openToc('toc'); await nap(200); o.push($('#sheet .sheet-head .icon-btn').getBoundingClientRect().right); closeSheet(); await closeReader(true); m.finished=true; m.finishedAt=Date.now(); touch(m); showView('stats'); await nap(200); o.push($('#statsBody').getBoundingClientRect().right);
      await archiveBook(m,true,{keep:{},rating:0,review:''}); openArchived(0); await nap(100); o.push($('#sheet .sheet-head .icon-btn').getBoundingClientRect().right); return o; });
    ok('5 a long name stays on the screen', r.every(x=>x>0&&x<=393), r);
  });
  T('6 times', async p=>{
    const r=await ev(p,async()=>{ const o=[59.4,59.6,60,119.7,179.8,1.4,.5].map(fmtMins); LS.set('stats',{[dayKey()]:{ms:119.7*60000,words:20000}}); showView('stats'); o.push([...document.querySelectorAll('.tile')].map(x=>x.innerText.replace(/\s+/g,' ')).filter(x=>/today|Time/.test(x)&&!/Words/.test(x)).join()); return o; });
    ok('6 never 60 min', r.slice(0,7).join()==='59 min,1 h 0 min,1 h 0 min,2 h 0 min,3 h 0 min,1 min,<1 min', r); ok('6 Stats agrees with itself', r[7]==='119 Minutes today,1 h 59 min Time reading', r);
  });
  T('7 speed bookmark', async p=>{
    const r=await ev(p,async()=>{ const m=await mk(Array.from({length:900},(_,k)=>'w'+k),'B'); S.mode='speed'; await openDoc(m.id); await goTo(500); $('#markBtn').click(); await nap(100); const o={none:/at the bottom/.test($('#tocOut').innerText)}; $('#sheet [data-act=bmadd]').click(); await nap(100); $('#sheet [data-act=bmplace]').click(); await nap(500); o.at=m.bookmarks.map(b=>b.i); o.toast=$('#toastMsg').textContent; o.mode=R.mode; o.pos=R.pos; $('#markBtn').click(); await nap(100); o.rows=document.querySelectorAll('#tocOut .list > *').length; closeSheet(); await switchMode('scroll'); openToc('marks'); await nap(100); o.scroll=!!$('#sheet [data-act=bmadd]'); return o; });
    ok('7 Speed adds a bookmark at your word', r.at.join()==='500' && r.toast==='Bookmark added' && r.mode==='speed' && r.pos===500 && r.rows===1, r); ok('7 only Speed shows the button', !r.none && !r.scroll, r);
  });
  T('8 notes search', async p=>{
    const r=await ev(p,async()=>{ const w=Array.from({length:400},(_,k)=>'mill'), m=await mk(w.map((x,k)=>k===90?'lantern':x),'N'), k=await mk(Array(60).fill('river'),'O'); m.highlights=[{id:'1',s:0,e:300,c:1,at:1}]; k.highlights=[{id:'2',s:0,e:4,c:1,at:1}]; touch(m); touch(k); NOTESEG='hl'; NQ='lantern'; showView('words'); await nap(300); const t=()=>$('#notesHl .hlrow .t').textContent; const o=[document.querySelectorAll('#notesHl mark').length,t()]; NQ=''; await renderNotes(); o.push([...document.querySelectorAll('#notesHl .t')].map(x=>x.textContent).find(x=>/mill/.test(x)).slice(0,5)); return o; });
    ok('8 the match is in what’s shown', r[0]===1 && /^…mill.*lantern.*…$/.test(r[1]) && r[1].length<=322, r); ok('8 without a search it starts at the start', r[2]==='mill ', r);
  });
  T('A paste', async p=>{
    const r=await ev(p,async()=>{ const g=t=>show(fromPasted(t)); const o={ md:g('**Key:** read *Romans 8*.\n\n- one\n- two\n\n> quote'), tight:g('**Key:** a\nNext line\n- one\n- two\nAfter'), plain:g('- Hello, she said.\nHe costs 5 * 3 * 2 and _that_ is all'), poem:g('Tyger Tyger\nburning bright'), ind:g('    An *indented* start.\n\n    Another one.'), hash:show(fromPasted('# One\ntext **b**\n\n# Two\ntext')) };
      openPaste(false); $('#pasteText').value='CHAPTER I\n\nIt began in the rain that day.\n\nCHAPTER II\n\nIt went on.'; $('#sheet [data-act=add]').click(); await nap(900); o.title=R.meta.title; o.ch=R.meta.chapters.length; return o; });
    ok('A marks become formatting', r.md.join('|')==='p: Key: read Romans 8.|li: one|li: two|pq: quote', r.md);
    ok('A without empty lines, each line stays its own', r.tight.join('|')==='p: Key: a|p: Next line|li: one|li: two|p: After', r.tight);
    ok('A plain text stays as typed', r.plain.join('|')==='p: - Hello, she said.|p: He costs 5 * 3 * 2 and _that_ is all' && r.poem.length===2, r);
    ok('A an indented line isn’t code', r.ind.join('|')==='p: An indented start.|p: Another one.', r.ind); ok('A # still makes chapters', r.hash.filter(x=>/^h/.test(x)).length===2, r.hash);
    ok('A a found chapter isn’t the title', r.title==='CHAPTER I It began in the…' && r.ch===2, r);
  });
  T('B chapters', async p=>{
    const r=await ev(p,river=>{ const g=t=>{ const d=fromPlainText(t); return d.chapters.map(c=>c.t+'/'+c.d+'@'+c.i); }, x='\n\n'+river+'\n\n';
      return { plain:g('CHAPTER I'+x+'CHAPTER II'+x), titles:g('Chapter 1: The Boy'+x+'Chapter Two\nThe Mill'+x+'EPILOGUE'+x), parts:g('PART ONE\n\nChapter 1'+x+'Chapter 2'+x+'PART TWO\n\nChapter 3'+x),
        toc:g('My Book\n\nCHAPTER I. Rain\n\nCHAPTER II. Sun\n\nCHAPTER I. Rain'+x+'CHAPTER II. Sun'+x), toc2:g('CONTENTS\n\nCHAPTER I. Rain\nCHAPTER II. Sun\n\nCHAPTER I. Rain'+x+'CHAPTER II. Sun'+x),
        not:g('Part one of the plan went well.\n\nBook I read last year.\n\nChapter 3 was hard.\n\nPart of it.'), one:g('CHAPTER I'+x), lines:g('CHAPTER I\n'+river+'\nCHAPTER II\n'+river), under:g('CHAPTER I\n'+river+'\n\nCHAPTER II\n'+river), hash:g('# A'+x+'CHAPTER I'+x+'CHAPTER II'+x) }; }, river);
    ok('B chapter lines are chapters', r.plain.join()==='CHAPTER I/0@0,CHAPTER II/0@47', r.plain); ok('B with titles, also on the next line', r.titles.map(x=>x.split('/')[0]).join('|')==='Chapter 1: The Boy|Chapter Two The Mill|EPILOGUE', r.titles);
    ok('B parts hold chapters', r.parts.map(x=>x.split('@')[0]).join('|')==='PART ONE/0|Chapter 1/1|Chapter 2/1|PART TWO/0|Chapter 3/1', r.parts);
    ok('B a printed contents list isn’t chapters', r.toc.length===2 && r.toc2.length===2 && !/@0$/.test(r.toc[0]), r);
    ok('B sentences aren’t chapters', !r.not.length && !r.one.length, r); ok('B text right below, and # wins', r.lines.length===2 && r.under.length===2 && r.hash.join()==='A/0@0', r);
  });
  while(jobs.length) await Promise.all(jobs.splice(0,3).map(j=>j()));
  await b.close();
})();
