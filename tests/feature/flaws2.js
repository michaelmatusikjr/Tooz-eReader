// The 17 flaws (and 2 improvements) from the review of 2026.12.30.8. Numbers in the test names are the review's; run one with
// `node tests/feature/flaws2.js 6`.
const __E=require('../env');
const { chromium } = require('playwright');
const JSZip=require(__E.NM+'jszip');
const fs=require('fs');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ok=(n,c,x)=>console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?' '+JSON.stringify(x):''));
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
/* a small study Bible built like Crossway's: contents list only the books, printed chapter lists, titles above chapters */
const BK={Genesis:3, Psalms:3, Jeremiah:4, John:4, '1 John':4, Obadiah:1}, id=b=>b.toLowerCase().replace(' ','');
function bible(){ const f={'toc.xhtml':'<h1 id="top">Table of Contents</h1><p>The books.</p>'}, one=b=>b==='Psalms'?'Psalm':b;
  for(const b in BK){ const n=BK[b];
    f[id(b)+'.main.xhtml']=`<h1 id="m">${b}</h1><p><a href="toc.xhtml#top">(return to table of contents)</a></p><p>`+(n===1?`<a href="${id(b)}.xhtml#v1">${b}</a>`:Array.from({length:n},(_,i)=>`<a href="${id(b)}.xhtml#v${i+1}">${one(b)}&#160;${i+1}</a>`).join('&#160;&#8226; '))+'</p>';
    let h=''; for(let c=1;c<=n;c++){ h+=`<h3>Title of ${one(b)} ${c}</h3>`+(b==='Psalms'?'<p>A Psalm of David.</p>':'')+`<p id="v${c}"><b>${one(b).toUpperCase()} ${c} </b>First words of ${b} chapter ${c} here.`;
      for(let v=2;v<=30;v++) h+=` <sup>${v}</sup>Words of ${b} ${c} verse ${v} go here and on for a good long while, line after line.`; h+='</p>'; }
    f[id(b)+'.xhtml']=h; }
  return epub('Test Bible', f, [['Table of Contents','toc.xhtml'],...Object.keys(BK).map(b=>[b,id(b)+'.main.xhtml'])]); }
(async()=>{
  const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
  const cors={'access-control-allow-origin':'*'};
  const mk=async(w=393)=>{
    const ctx=await b.newContext({viewport:{width:w,height:852}, serviceWorkers:'block', hasTouch:true, isMobile:true});
    await ctx.addInitScript(()=>{ window.__toozKeepSample=true; window.__toozWelcome=true; });
    await ctx.route(/fonts\.(googleapis|gstatic)/, r=>r.abort());
    await ctx.route(/cdnjs.*jszip/, r=>r.fulfill({path:__E.NM+'jszip/dist/jszip.min.js',headers:cors}));
    await ctx.route(/cdnjs.*onnxruntime-web\/1\.18\.0\//, r=>{ const f=r.request().url().split('/').pop(); r.fulfill({path:__E.NM+'onnxruntime-web/dist/'+f, headers:Object.assign({'content-type':f.endsWith('.wasm')?'application/wasm':'application/javascript'},cors)}); });
    await ctx.route(/piper-wasm@1\.0\.0\/build\//, r=>{ const f=r.request().url().split('/').pop(); r.fulfill({path:__E.NM+'@diffusionstudio/piper-wasm/build/'+f, headers:Object.assign({'content-type':f.endsWith('.wasm')?'application/wasm':'application/octet-stream'},cors)}); });
    await ctx.route(/huggingface\.co/, r=>{ const body=fs.readFileSync(__E.FEAT+'fake-piper/'+(r.request().url().endsWith('.onnx')?'model.onnx':'model.json')); r.fulfill({body, headers:Object.assign({'content-length':String(body.length)},cors)}); });
    const pg=await ctx.newPage(); pg.errs=[]; pg.on('pageerror',e=>pg.errs.push(e.message));
    await pg.goto('http://localhost:'+(process.env.TOOZ_PORT||8750)+'/'); await sleep(1300);
    await pg.evaluate(()=>{ const w=$('#welcome'); if(w) w.querySelector('.wlx').click(); const o=openSheet; openSheet=(...a)=>{ o(...a); sheetAt=-1e4; }; S.mode='pages'; S.focus=false; saveSettings(); });
    await sleep(300);
    /* a small made-up book */
    pg.book=(id,title,n=6000)=>pg.evaluate(async([id,title,n])=>{ const words=[],ends=[],blocks=[]; let s=0; const base='The quiet river ran past the old mill while children played along its banks.'.split(' ');
      for(let k=0;k<n;k++){ words.push(base[k%14]); if(k%14===13) ends.push(k); if(k%56===55||k===n-1){ blocks.push({t:'p',s,e:k+1}); s=k+1; } }
      const chapters=[]; for(let k=0;k<n;k+=1000) chapters.push({i:k-k%56,t:'Chapter '+(chapters.length+1),d:0});
      await Store.put('texts',{id,words,ends,blocks,wf:null,notes:[],breaks:[]}); const m={id,title,author:'A. Writer',tags:[],kind:'text',count:n,pos:0,added:Date.now(),lastRead:0,mod:Date.now(),chapters,bookmarks:[],highlights:[],finished:false,imageCount:0}; LIB.push(m); touch(m); renderLibrary(); },[id,title,n]);
    pg.open=async id=>{ await pg.evaluate(id=>openDoc(id),id); await sleep(700); };
    return pg; };
  const ev=(p,f,a)=>p.evaluate(f,a);
  const only=process.argv[2]; const T=async(name,f,w)=>{ if(only && !name.split(' ').includes(only)) return; const p=await mk(w); try{ await f(p); }catch(e){ ok(name+' ran',false,e.message.split('\n')[0]); } ok(name+': no page errors',!p.errs.length,p.errs.length?p.errs:undefined); await p.context().close(); };
  const bb=await bible();
  const add=async p=>ev(p,async x=>{ const m=await addDoc(await parseFile(new File([new Uint8Array(x)],'b.epub'))); window.B=m.id; closeSheet(); return m.id; },bb);
  const boot=async p=>{ await p.reload(); await sleep(1300); await ev(p,()=>{ const o=openSheet; openSheet=(...a)=>{ o(...a); sheetAt=-1e4; }; closeSheet(); }); };
  const saved=(p,id)=>ev(p,id=>{ const m=LIB.find(x=>x.id===id); return [m.pos, LS.get('pos.'+id,{}).pos]; },id);

  await T('1 reset', async p=>{
    await ev(p,()=>{ S.yearGoal=24; S.goalMins=20; S.themes=S.themes.filter(t=>t.id!=='wild'); S.size=30; saveSettings(); LS.set('stats',{'2026-01-05':{ms:6e5,words:900}}); resetReading(); });
    const s=await ev(p,()=>[S.yearGoal,S.goalMins,S.goalLegacy>=0,S.themes.some(t=>t.id==='wild'),S.size===DEFAULTS.size]);
    ok('1 reset keeps the goals and the theme list', s[0]===24&&s[1]===20&&s[2]&&!s[3]&&s[4], s);
    const r=await Promise.race([ev(p,()=>{ S.goalLegacy=-1; S.goalMins=0; showView('stats'); renderStats(); return $('#statsBody').innerText.length>50; }),sleep(5000).then(()=>'hung')]);
    ok('1 Stats opens even with the broken setting', r===true, r); if(r==='hung') process.exit(1); });

  await T('2 back', async p=>{ await p.book('n','Novel'); await p.open('n');
    for(const mode of ['pages','scroll','speed']){
      const s=await ev(p,async m=>{ await switchMode(m); await goTo(300); R.peek=null; saveProgress(true); await goTo(2000,true,true); await goTo(4000,true,true); await ghostBack(); const a=[R.pos,R.meta.pos,R.backPos]; await ghostBack(); return [...a,R.pos,R.meta.pos,R.peek]; },mode);
      ok('2 '+mode+': two looks, back twice', Math.abs(s[0]-2000)<40 && Math.abs(s[1]-300)<40 && Math.abs(s[2]-300)<40 && Math.abs(s[3]-300)<40 && s[5]===null, s); }
    await p.book('o','Other');
    const s=await ev(p,async()=>{ await switchMode('pages'); await goTo(300); await goTo(2000,true,true); await jumpDoc('o',900); await returnBack(); const m=LIB.find(x=>x.id==='n'); const a=[R.pos,m.pos]; await ghostBack(); return [...a,R.pos,m.pos]; });
    ok('2 back from another book', Math.abs(s[0]-2000)<40&&Math.abs(s[1]-300)<40&&Math.abs(s[2]-300)<40&&Math.abs(s[3]-300)<40, s); });

  await T('3 word', async p=>{ await p.book('n','Novel'); await ev(p,async()=>{ await openDoc('n'); await goTo(4500); WORDS.unshift({id:'w1',word:'river',sentence:'river',docId:'n',docTitle:'Novel',pos:702,at:Date.now()}); await closeReader(); showView('words'); NOTESEG='w'; renderNotes(); });
    await ev(p,()=>$('#wordList [data-look]').click()); await sleep(200); await ev(p,()=>$('#sheet [data-act=goto]').click()); await sleep(1200);
    const a=await saved(p,'n'), t=await ev(p,()=>[R.pos,$('#toastAct').textContent,$('#toast').hidden]);
    ok('3 a saved word is only a look', a.every(x=>Math.abs(x-4500)<40) && Math.abs(t[0]-702)<40 && /Back/.test(t[1]) && !t[2], [a,t]); });

  await T('4 finished', async p=>{ for(const x of ['a','b','c','d']) await p.book(x,'Book '+x);
    const s=await ev(p,async()=>{ const o=[], n=()=>{ showView('stats'); renderStats(); const g=k=>[...document.querySelectorAll('#statsBody .tile')].find(t=>t.querySelector('.k').textContent===k).querySelector('.v').textContent; o.push(g('Books finished')+'/'+g('Books finished, all time')); };
      let q=1; for(const i of ['a','b','c','d']){ const m=LIB.find(x=>x.id===i); m.finished=true; m.finishedAt=Date.now()-864e5*q++; } n();
      startOver(LIB.find(x=>x.id==='a')); n(); await removeBook('b'); n();
      const st={keep:{progress:true,bookmarks:true,highlights:true,notes:true},rating:0,review:''}; const c=LIB.find(x=>x.id==='c'); startOver(c); await archiveBook(c,false,st); n();
      await archiveBook(LIB.find(x=>x.id==='d'),true,st); n(); openArchived(ARCH.list().findIndex(a=>a.id==='d'),true); $('#arcDel [data-act=del]').click(); n(); openArchived(ARCH.list().findIndex(a=>a.id==='c'),true); $('#arcDel [data-act=del]').click(); n(); await removeBook('a'); n();
      const b=JSON.parse(await buildBackup()); LS.set('finlog',[]); FINLOG.merge(b.finlog); FINLOG.merge(b.finlog); n(); return o; });
    ok('4 four finished books stay four, on both tiles', s.every(x=>x==='4/4'), s); });

  await T('5 restore', async p=>{ await p.book('n','Novel');
    const data=await ev(p,async()=>{ const m=LIB.find(x=>x.id==='n'); m.pos=500; m.lastRead=Date.now()-1000; touch(m); const b=await buildBackup(); await openDoc('n'); await goTo(5000); await closeReader(); return b; });
    await p.setInputFiles('#restoreIn',{name:'b.json',mimeType:'application/json',buffer:Buffer.from(data)}); await sleep(500); await ev(p,()=>$('#sheet [data-act=go]').click()); await sleep(1200);
    const a=await ev(p,()=>LIB.find(x=>x.id==='n').pos); await boot(p); const b=await ev(p,()=>LIB.find(x=>x.id==='n').pos);
    ok('5 a restored place survives a restart', a===500&&b===500, [a,b]); });

  await T('6 speed 7 chapter 10 notes', async p=>{ await add(p);
    const s=await ev(p,async()=>{ await openDoc(B); R.meta.end=Math.round(R.n*0.7); const o=[]; for(const i of [0.2,0.5,0.69]){ const x=[]; for(const m of ['scroll','speed']){ await switchMode(m); await goTo(Math.round(R.n*i)); x.push(m==='speed'? $('#posLabel').textContent.split('%')[0] : String(pctAt(R.meta,R.pos))); } o.push(x); } await goTo(R.meta.end-1); o.push([$('#posLabel').textContent,$('#leftLabel').textContent]); delete R.meta.end; return o; });
    ok('6 Speed and Scroll agree', s.slice(0,3).every(x=>x[0]===x[1]) && /^100%/.test(s[3][0]) && s[3][1]==='', s);
    const c=await ev(p,async()=>{ await switchMode('pages'); const J=q=>refTarget(q).i; const a=J('jer 3:1'); await goTo(a); const e=chapterEnd(R.pos), n=J('jeremiah 4'); await goTo(J('john 2'),true); return [e===n, $('#toastAct').textContent, chapLabel(J('obadiah 1:3')), chapterEnd(J('jer 4:9'))===R.meta.chapters.find(c=>c.t==='John').i]; });
    ok('7 “left in chapter” ends at the next chapter; Back names it', c[0]&&/Back to Jeremiah 3$/.test(c[1])&&c[2]==='Obadiah'&&c[3], c);
    const n=await ev(p,async()=>{ await switchMode('speed'); const at=refTarget('john 1:5').i; const o=[]; await goTo(at); const wf=R.wf, W=R.words; const keep=[W[at+2],W[at+4],wf[at+2],wf[at+4],wf[at+5]]; W[at+2]='a'; wf[at+2]=F_N; W[at+4]='[1]'; wf[at+4]=F_N|F_GLUE;
      const word=()=>$('#word').textContent.replace(/\s+/g,' ').trim(); await goTo(at); o.push(word()); for(let k=0;k<4;k++){ $('#fWord').click(); await new Promise(r=>setTimeout(r,30)); o.push(word()); } const f=R.pos; for(let k=0;k<4;k++){ $('#bWord').click(); await new Promise(r=>setTimeout(r,30)); } o.push(R.pos===at); await goTo(at+2); o.push(R.pos===at+3); o.push($('#context').textContent.includes('[1]')); return o; });
    ok('10 note marks are skipped, forward and back', !n.slice(0,5).some(x=>/^a$|\[1\]/.test(x)) && new Set(n.slice(0,5)).size>=4 && n[5]===true && n[6]===true && n[7]===false, n); });

  await T('8 library search', async p=>{
    const s=await ev(p,async()=>{ const words=[]; for(let k=0;k<4000;k++) words.push(k%10===3?'one—two':k===3500?'zebra':'word'); await Store.put('texts',{id:'d',words,ends:[3999],blocks:[{t:'p',s:0,e:4000}],wf:null,notes:[],breaks:[]}); const m={id:'d',title:'Dashes',author:'',tags:[],kind:'text',count:4000,pos:0,added:1,lastRead:0,chapters:[],bookmarks:[],highlights:[],finished:false}; LIB.push(m); touch(m);
      await searchAllBooks('zebra'); await $('#sheet [data-act=go]').click(); await new Promise(r=>setTimeout(r,1500)); return [R.words.indexOf('zebra'),R.pos,R.words[+0+R.pos]]; });
    ok('8 the hit is where the word is', s[0]===s[1]&&s[2]==='zebra', s); });

  await T('9 which Bible', async p=>{ await add(p);
    const s=await ev(p,()=>{ const t=LIB.find(x=>x.id===B); const names='Genesis Exodus Leviticus Numbers Deuteronomy Joshua Judges Ruth Ezra Nehemiah Esther Job Psalms Proverbs Isaiah Jeremiah Daniel Hosea Joel Amos John'.split(' ').map((t,i)=>({t,i})); const real={id:'r',title:'The Holy Bible',chapters:names,count:7e5,lastRead:5}, kids={id:'k',title:"The Children's Bible",chapters:[{t:'Noah',i:0}],count:5e4,lastRead:99}, shelf={id:'shelf-kjv',title:'KJV',pending:{},chapters:[]};
      const was=LIB; const o=[]; LIB=[kids,shelf,real]; o.push(pickBibles().map(x=>x.m.id)); LIB=[kids]; o.push(pickBible()); LIB=was; return o; });
    ok('9 only real Bibles, a downloaded one first', JSON.stringify(s)==='[["r","shelf-kjv"],null]', s); });

  await T('11 lists 14 refs 16 psalm A refs', async p=>{ await add(p);
    const s=await ev(p,async()=>{ const o={}; const m=LIB.find(x=>x.id===B); const L=async()=>{ await searchAllBooks('jeremiah 2 jeremiah 3'); const r=[...document.querySelectorAll('#sheet .ftrow .t')].map(x=>x.textContent); closeSheet(); return r.length; };
      m.bp={nav:false}; o.shown=await L(); delete m.bp; o.hidden=await L(); await openDoc(B); const n=q=>{ const {s}=buildSearchIndex(); return s.split(q).length-1; }; o.inBook=n('jeremiah 2 jeremiah 3'); const i=[...R.acts||[]]; R.meta.bp={nav:false}; R.sIdx=null; o.inBookShown=n('jeremiah 2 jeremiah 3'); delete R.meta.bp; R.sIdx=null; return o; });
    ok('11 printed chapter lists aren’t found, unless they show', s.hidden===0 && s.shown===1 && s.inBook===0 && s.inBookShown===1, s);
    const r=await ev(p,()=>['john 3:16-18','john 3:16–4:2','First John 4:8','I John 4:8','1st john 4:8','jn 3:16','john 3-4','john 3:16,18','psalm 2','ii john 1'].map(q=>{ const r=refTarget(q); return r?r.t:null; }));
    ok('14 ranges and spelled-out numbers', JSON.stringify(r)===JSON.stringify(['John 3:16','John 3:16','1 John 4:8','1 John 4:8','1 John 4:8','John 3:16','John 3','John 3:16','Psalm 2',null]), r);
    const h=await ev(p,async()=>{ const o=[refTarget('psalm 2').i, chapStart(bookChapters(R.meta.chapters.findIndex(c=>c.t==='Psalms'))[1].i)].map(i=>textOf(i,i+4)); R.tocGrid={id:B,k:R.meta.chapters.findIndex(c=>c.t==='Psalms'),x:2}; openToc(null); $('#sheet [data-act=gv]').click(); await new Promise(r=>setTimeout(r,900)); o.push(textOf(R.pos,R.pos+4)); return o; });
    ok('16 a psalm opens at its title', h[0]==='Title of Psalm 2 A'&&h[1]===h[0]&&h[2]==='Title of Psalm 3 A', h);
    const a=await ev(p,async()=>{ const J=q=>refTarget(q).i, m=R.meta; const a=J('jer 3:12')+2; m.highlights=[{id:'1',s:a,e:a+3,c:1,at:1},{id:'2',s:J('jn 3:16')+1,e:J('jn 3:18')+2,c:1,at:2,note:'x'}]; m.bookmarks=[{i:J('ps 2'),name:'Psalms',at:3}]; touch(m); await closeReader(); R.meta=null; SNIPS.clear(); REFS.clear(); NOTESEG='hl'; showView('words'); await renderNotes(); await new Promise(r=>setTimeout(r,200));
      const o=[...document.querySelectorAll('#notesHl .where')].map(x=>x.textContent); NOTESEG='bm'; await renderNotes(); o.push(document.querySelector('#notesBm .where').textContent.split(' · ')[0]); const d=await exportData(m); o.push(d.items.map(x=>x.ref).join()); o.push(R.meta===null); return o; });
    ok('A verse references in Notes and export', JSON.stringify(a)===JSON.stringify(['Jeremiah 3:12','John 3:16–18','Psalm 2:1','Psalm 2:1,Jeremiah 3:12,John 3:16–18',true]), a); });

  await T('12 encodings', async p=>{
    const s=await ev(p,async()=>{ const T='“Café” – naïve', f=async(b,n)=>{ const d=await parseFile(new File([b],n)); return d.words.join(' '); }; const c=[0x93,0x43,0x61,0x66,0xE9,0x94,0x20,0x96,0x20,0x6E,0x61,0xEF,0x76,0x65];
      const u16=(be,bom)=>{ const a=bom?(be?[0xFE,0xFF]:[0xFF,0xFE]):[]; for(const ch of T+' plain words follow it'){ const x=ch.charCodeAt(0); be? a.push(x>>8,x&255) : a.push(x&255,x>>8); } return new Uint8Array(a); };
      return [await f(new Uint8Array(c),'a.txt'), await f(new Uint8Array([...new TextEncoder().encode('<html><head><meta charset="iso-8859-1"></head><body><p>'),...c]),'a.html'), await f(u16(0,1),'b.txt'), await f(u16(1,1),'c.txt'), await f(u16(0,0),'d.txt'), await f(new TextEncoder().encode(T),'e.txt')]; });
    ok('12 old and UTF-16 text files read right', s.every(x=>x.startsWith('“Café” – naïve')), s); });

  await T('13 storage delete', async p=>{ await p.book('n','Novel'); await p.book('o','Other');
    const del=x=>ev(p,async x=>{ await storageSheet(); stgDelete($('#stgList [data-k="book:'+x+'"]')); },x);
    await ev(p,()=>{ const m=LIB.find(x=>x.id==='n'); m.finished=true; m.finishedAt=Date.now(); touch(m); }); await sleep(100); await del('n'); await del('o'); await ev(p,()=>$('#toastAct').click()); await sleep(200); await boot(p); await sleep(300);
    const s=await ev(p,async()=>[LIB.map(m=>m.id).filter(x=>x.length===1), !!(await Store.get('texts','n')), LS.get('stgDel',[]), finishedCount()]);
    ok('13 closed right after deleting: gone; undone: kept', JSON.stringify(s)==='[["o"],false,[],1]', s); });

  await T('15 bookmark', async p=>{ await p.book('n','Novel');
    const s=await ev(p,async()=>{ const m=LIB.find(x=>x.id==='n'); m.bookmarks=[{i:56,name:'One',at:1},{i:900,name:'Two',at:2}]; NOTESEG='bm'; showView('words'); await renderNotes(); const n=()=>document.querySelectorAll('#notesBm .swrow').length, w=()=>new Promise(r=>setTimeout(r,150)); const o=[n()]; $('#notesBm [data-bmedit]').click(); $('#sheet [data-act=bmrm]').click(); await w(); o.push(n()); $('#toastAct').click(); await w(); o.push(n()); return o; });
    ok('15 the row goes at once, and comes back with Undo', JSON.stringify(s)==='[2,1,2]', s); });

  await T('17 night', async p=>{
    const s=await ev(p,()=>{ const D=new Date(), h=x=>String((D.getHours()+x+24)%24).padStart(2,'0')+':00'; S.theme='white'; S.nightAuto=true; S.nightFrom=h(-1); S.nightTo=h(2); S.nightTheme='dark'; saveSettings(); const o=[effectiveTheme()]; openPanel(); const pr=()=>$('#sheet .themes [aria-pressed=true]').dataset.v; o.push(pr()); $('#sheet .themes [data-v=sepia]').click(); o.push(effectiveTheme(),pr(),S.theme); closeSheet(); openPanel(); o.push(pr()); S.nightNow.until=Date.now()-1; o.push(effectiveTheme()); S.nightAuto=false; o.push(effectiveTheme()); return o; });
    ok('17 a theme tapped at night is used that night only', JSON.stringify(s)===JSON.stringify(['dark','dark','sepia','sepia','white','sepia','dark','white']), s); });

  await T('B start over', async p=>{ await p.book('n','Novel');
    const s=await ev(p,async()=>{ await openDoc('n'); await goTo(3000); await closeReader(); const m=LIB.find(x=>x.id==='n'), a=m.pos; docOptions('n'); $('#sheet [data-act=restart]').click(); await new Promise(r=>setTimeout(r,300)); const o=[m.pos]; $('#toastAct').click(); return [...o, m.pos===a, LS.get('pos.n',{}).pos===a, m.lastRead>0]; });
    ok('B Undo brings the place back', JSON.stringify(s)==='[0,true,true,true]', s); });
  await b.close();
})();
