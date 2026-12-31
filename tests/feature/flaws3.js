// The 13 flaws (and the improvement, A) from the review of 2026.12.31.1. Numbers in the test names are the review's; run one with
// `node tests/feature/flaws3.js 6`. Tests run a few at a time, each in its own phone.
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
    const pg=await ctx.newPage(); pg.errs=[]; pg.on('pageerror',e=>pg.errs.push(e.message));
    pg.boot=async()=>{ await pg.goto('http://localhost:'+(process.env.TOOZ_PORT||8750)+'/'); await sleep(1300);
      await pg.evaluate(()=>{ const w=document.querySelector('#welcome .wlx'); if(w) w.click(); const o=openSheet; openSheet=(...a)=>{ o(...a); sheetAt=-1e4; }; closeSheet(); window.nap=ms=>new Promise(r=>setTimeout(r,ms));
        /* a made-up book: a plain novel, or words given with their marks */
        window.mk=async(id,n,o={})=>{ const base='The quiet river ran past the old mill while children played along its banks.'.split(' '), words=o.words||Array.from({length:n},(_,k)=>base[k%14]), N=words.length, ends=[], blocks=[]; let s=0;
          for(let k=0;k<N;k++) if(k%56===55||k===N-1){ ends.push(k); blocks.push({t:'p',s,e:k+1}); s=k+1; }
          const chapters=o.chapters||Array.from({length:Math.ceil(N/1000)},(_,c)=>({i:c*1000-(c*1000)%56,t:'Chapter '+(c+1),d:0}));
          await Store.put('texts',{id,words,ends,blocks,wf:o.wf||null,notes:[],breaks:[],dashSplit:1,rangeJoin:1,hidCopies:1}); const m={id,title:'Novel '+id,author:'A. Writer',tags:[],kind:'text',count:N,pos:0,added:Date.now(),lastRead:0,mod:Date.now(),chapters,bookmarks:[],highlights:[],finished:false,imageCount:0,dashSplit:1,rangeJoin:1}; LIB.push(m); touch(m); renderLibrary(); return m; };
        /* a verse with note marks: "my d shepherd", "world, [9]" */
        window.verse=()=>{ const P=[['The',0],['LORD',0],['is',0],['my',0],['d',F_N|F_P],['shepherd;',F_GLUE],['I',0],['shall',0],['not',0],['e',F_N|F_P],['want.',F_GLUE],['God’s',0],['world,',0],['[9]',F_N|F_P],['that',0],['well—',0],['never',F_GLUE],['mind.',0]]; return {words:P.map(x=>x[0]), wf:Uint8Array.from(P.map(x=>x[1]))}; }; }); await sleep(200); };
    try{ await pg.boot(); await f(pg); }catch(e){ ok(name+' ran',false,e.message.split('\n')[0]); }
    ok(name+': no page errors',!pg.errs.length,pg.errs); await ctx.close(); }); };
  const ev=(p,f,a)=>p.evaluate(f,a);

  T('1 11 A search', async p=>{
    const r=await ev(p,async()=>{ await mk('v',0,verse()); await openDoc('v'); openToc('toc'); const i=$('#tocQ'), o={};
      const q=async t=>{ i.value=t; i.dispatchEvent(new Event('input',{bubbles:true})); await nap(400); const m=[...document.querySelectorAll('#tocOut .result mark')].map(x=>x.textContent).join(' '); return m; };
      o.want=await q('I shall not want'); o.my=await q('is my shepherd'); o.punct=await q('my shepherd i shall'); o.dash=await q('well—never'); o.dash2=await q('well never'); o.apos=await q("god's world that"); o.none=await q('shepherd d'); closeSheet();
      await closeReader(); const L=async t=>{ await searchAllBooks(t); const m=[...document.querySelectorAll('#sheet .ftrow mark')].map(x=>x.textContent).join(' '); closeSheet(); return m; };
      o.lwant=await L('i shall not want'); o.ldash=await L('well—never'); o.lpunct=await L('MY SHEPHERD, i'); 
      const m=LIB.find(x=>x.id==='v'); m.highlights=[{id:'h',s:0,e:10,c:1,at:1,note:'So: rest, now'}]; for(let k=0;k<10;k++) m.highlights.push({id:'x'+k,s:14,e:17,c:1,at:2}); touch(m); NQ='shepherd i shall'; NOTESEG='hl'; showView('words'); await nap(300); o.notes=[...document.querySelectorAll('#notesHl .hlrow .t mark')].map(x=>x.textContent); NQ='so rest'; await renderNotes(); o.note=[...document.querySelectorAll('#notesHl .nt mark')].map(x=>x.textContent); return o; });
    ok('1 a phrase with a note letter in it is found', r.want==='I shall not want.' && r.my==='is my shepherd;', r);
    ok('1 the library finds it too', r.lwant==='I shall not want.', r);
    ok('11 a phrase with a dash is found in both', r.dash==='well— never' && r.dash2===r.dash && r.ldash==='well— never', r);
    ok('A punctuation and apostrophes don’t matter', r.punct==='my shepherd; I shall' && r.apos==='God’s world, that' && r.lpunct==='my shepherd; I', r);
    ok('A nor in the Notes tab', r.notes[0]==='shepherd; I shall' && r.note[0]==='So: rest', r);
    ok('1 note letters aren’t found as words', r.none==='', r);
  });
  T('2 text', async p=>{
    const r=await ev(p,async()=>{ const m=await mk('v',0,verse()); await openDoc('v'); const o={t:textOf(0,10), s:sentenceAt(3).text, only:textOf(4,4)}; addHighlight(0,10,1); await closeReader(); await bookSnips(m); o.n=snip(m,0,10); return o; });
    ok('2 text taken from a book has no note letters', r.t==='The LORD is my shepherd; I shall not want.' && r.n===r.t && r.s.startsWith(r.t), r);
    ok('2 a lone note mark still has its text', r.only==='d', r);
  });
  T('3 restore', async p=>{
    const data=await ev(p,async()=>{ const m=await mk('n',6000), a=await mk('a',2000); a.finished=true; a.finishedAt=Date.now()-9e9; touch(a); await nap(200); const b=await buildBackup(); m.finished=true; m.finishedAt=Date.now(); touch(m); await nap(200); return b; });
    const go=async()=>{ await p.setInputFiles('#restoreIn',{name:'b.json',mimeType:'application/json',buffer:Buffer.from(data)}); await sleep(500); await ev(p,()=>$('#sheet [data-act=go]').click()); await sleep(900); return ev(p,()=>finishedCount()); };
    const c=[await go(), await go()]; ok('3 a finish newer than the backup stays counted, once', c[0]===2&&c[1]===2, c);
  });
  T('4 speed place', async p=>{
    const r=await ev(p,async()=>{ const m=await mk('n',6000); await openDoc('n'); await switchMode('speed'); await goTo(3000); await goTo(700,true,true); const o=[]; for(const id of ['fWord','bWord','fSent','bSent']){ $('#'+id).click(); await nap(60); o.push(m.pos); } o.push(R.pos);
      const w=document.querySelector('#scrollText .w[data-i="720"]'); o.push(!!w); await stepTo(720); o.push(m.pos); await stepTo(1100); o.push(m.pos); await goTo(3000); $('#fWord').click(); await nap(60); o.push(m.pos); return o; });
    ok('4 steps after a quick look keep your place', r.slice(0,4).every(x=>x===3000) && Math.abs(r[4]-700)<20 && r[6]===3000, r);
    ok('4 reading a stretch on makes it your place, and steps without a look move it', r[7]===1100 && r[8]===3001, r);
  });
  T('5 undo', async p=>{
    await ev(p,async()=>{ const m=await mk('n',6000); m.bookmarks=[{i:56,name:'One',at:1},{i:900,name:'Two',at:2}]; touch(m); await openDoc('n'); openToc('marks'); $('#sheet [data-act=rmbm]').click(); await nap(150); closeSheet(); await closeReader(); await nap(200); $('#toastAct').click(); await nap(300); });
    await p.boot(); const n=await ev(p,()=>LIB.find(x=>x.id==='n').bookmarks.map(b=>b.i)); ok('5 a bookmark brought back after closing the book is saved', n.join()==='56,900', n);
  });
  T('6 audio', async p=>{
    const r=await ev(p,async()=>{ const m=await mk('n',6000); await openDoc('n'); R.meta.end=4000; const o={e:abChapterEnd(3990), h:fmtHM(7185)}; openVoiceSheet(); await nap(500); o.t=$('#abSec').textContent; o.full=fmtHM(6000/155*60); o.part=fmtHM(4000/155*60);
      /* make the audio with a stand-in voice */
      closeSheet(); const mf={v:1,voice:'x',n:R.n,parts:[],at:0,done:false}; AB.mf=mf; AB.mfFor='n'; abGen=async()=>{ const sr=22050,n=sr/10,buf=new ArrayBuffer(44+n*2),v=new DataView(buf); v.setUint32(24,sr,true); for(let k=0;k<n;k++) v.setInt16(44+k*2,5000,true); return {wav:buf,ms:1}; }; abPost=()=>{}; abCall=async()=>({size:10}); const job={id:'n',voice:'x',run:true,made:0,spent:0,words:0}; await abLoop(job); o.at=mf.at; o.done=mf.done; o.last=mf.parts[mf.parts.length-1].j; return o; });
    ok('6 Listen offline ends where the Bible does', r.e===4000 && r.at===4000 && r.done && r.last===4000, r);
    ok('6 its estimate does too; no "60 m"', r.t.includes('about '+r.part) && !r.t.includes('about '+r.full) && r.h==='2 h 0 m', r);
  });
  T('7 more button', async p=>{
    const r=await ev(p,async()=>{ const m=await mk('n',6000); applyKept(m,{status:'dnf',tags:[],kept:{highlights:[{s:100,e:110,c:1,at:1,note:'my note'}]}}); const o=[!!m.highlights[0].id]; delete m.highlights[0].id; await openDoc('n'); openToc('hls'); $('#sheet [data-act=edit]').click(); await nap(200); o.push(!!m.highlights[0].id, !$('#sheet').classList.contains('toc')); return o; });
    ok('7 ⋯ works on highlights that came back with a book', r.every(Boolean), r);
  });
  T('8 scroll end', async p=>{
    const run=(peek)=>ev(p,async(peek)=>{ const id=peek?'q':'n', m=await mk(id,1200); await openDoc(id); await switchMode('scroll'); await goTo(0); if(peek) await goTo(900,true,true); SC.userScrolled=true; const o=[];
      for(let k=0;k<30;k++){ SC.gestureAt=performance.now(); SC.touching=true; scView.scrollTop+=500; await nap(30); if(k===2) o.push(m.finished); } SC.touching=false; scView.dispatchEvent(new Event('touchend')); await nap(1300); o.push(m.finished, !!m.finishedAt, $('#rInfo').textContent.slice(0,4), !!R.peek); await closeReader(); await nap(600); o.push($('#sheet').hidden? '' : $('#sheet h2').textContent); closeSheet(); return o; },peek);
    const a=await run(false); ok('8 scrolling to the last line finishes a short text, and asks what next', !a[0]&&a[1]&&a[2]&&a[3]==='100%'&&/finished it/.test(a[5]), a);
    const c=await run(true); ok('8 a quick look at the end doesn’t', !c[1] && c[4], c);
  });
  T('9 markdown', async p=>{
    const r=await ev(p,async()=>{ const md='---\ntitle: x\n---\n# Weekly plan\n\nRead **two chapters** each day, see [the guide](https://example.com/a_(b)) and *rest* or snake_case_name, 2 * 3 * 4.\n\n- Milk\n- Call the *school*\n  office\n    - Nested one\n\n1. First\n2. Second\n\n> Slow is\nsmooth.\n\nTitle two\n---\n\n```js\nlet a = **b**;\nx\n```\n\n| A | B |\n|---|---|\n| 1 | `2|` |\n\n***\n\n- [x] Done\n\nLast \\*line\\*.';
      const d=await parseFile(new File([md],'Weekly plan.md')), W=d.words, say=b=>W.slice(b.s,b.e).join(' '); const m=await addDoc(d); await openDoc(m.id); await nap(200);
      return {b:d.blocks.map(b=>[b.t,say(b),b.q||0,b.d||0,b.o||0]), ch:d.chapters, bold:W.filter((w,k)=>d.wf[k]&F_B), it:W.filter((w,k)=>d.wf[k]&F_I), code:W.filter((w,k)=>d.wf[k]&F_C), breaks:d.breaks.length, kind:m.kind}; });
    const t=r.b.map(x=>x[0]+':'+x[1]), has=x=>t.includes(x);
    ok('9 headings and chapters', has('h2:Weekly plan') && has('h3:Title two') && r.ch.map(c=>c.t+c.d).join()==='Weekly plan0,Title two1' && !t.some(x=>/title: x/.test(x)), r);
    ok('9 bold, italic, links, code', r.bold.join(' ')==='two chapters' && r.it.join(' ')==='rest or school'.replace(' or','') && has('p:Read two chapters each day, see the guide and rest or snake_case_name, 2 * 3 * 4.') && r.code.includes('**b**;'), r);
    ok('9 lists, quotes, rules', has('li:Milk') && has('li:Call the school office') && r.b.some(x=>x[1]==='Nested one'&&x[3]===1) && has('li:1. First') && has('li:2. Second') && r.b.some(x=>x[1]==='Slow is smooth.'&&x[2]===1) && r.breaks===1 && has('li:☑ Done') && has('p:Last *line*.'), r);
  });
  T('10 rewind', async p=>{
    const r=await ev(p,async()=>{ await mk('v',0,verse()); await openDoc('v'); await switchMode('speed'); S.autoRewind=3; const o=[]; for(const at of [7,12]){ await goTo(at); R.lastNav=false; R.hasPlayed=true; play(); o.push(isNote(R.pos), $('#word').textContent.replace(/\s+/g,'')); pause(); } return o; });
    ok('10 play after a pause never lands on a note letter', !r[0]&&!r[2]&&r[1]==='shepherd;'&&r[3]==='want.', r);
  });
  T('12 13 words', async p=>{
    await p.setInputFiles('#restoreIn',{name:'b.json',mimeType:'application/json',buffer:Buffer.from('{}')}); await sleep(300);
    const r=await ev(p,()=>{ const o=[$('#toastMsg').textContent]; openLink(); o.push($('#sheet').textContent); closeSheet(); o.push(sampleDoc().words.join(' ')); return o; });
    ok('13 messages say eReader', /eReader backup/.test(r[0]) && /eReader asks/.test(r[1]) && !/Tooz/.test(r.join(' ')), r.slice(0,2));
    ok('12 the tutorial names real buttons', !/Remove all downloaded/.test(r[2]) && /See what’s stored/.test(r[2]));
  });
  await Promise.all([0,1,2,3].map(async()=>{ while(jobs.length) await jobs.shift()(); }));
  await b.close();
})();
