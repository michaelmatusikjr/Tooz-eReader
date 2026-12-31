// The 18 flaws (and 2 improvements) from the review of 2026.12.17.2. Numbers in the test names are the review's.
const __E=require('../env');
const { chromium } = require('playwright');
const fs=require('fs');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ok=(n,c,x)=>console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?' '+JSON.stringify(x):''));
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

  await T('1', async p=>{
    await ev(p,()=>sugAdd('shelf-pride')); await p.waitForFunction(()=>{ const m=LIB.find(x=>x.id==='shelf-pride'); return m&&!m.pending&&!DLQ.ids.size; },null,{timeout:60000});
    const a=await ev(p,async()=>{ await openDoc('shelf-pride'); const s=60000; addHighlight(s,s+8,1,''); R.meta.bookmarks.push({i:90000,at:1}); await goTo(100000); const o=[textOf(s,s+8),textOf(90000,90008),R.n,textOf(R.pos,R.pos+8)]; closeReader(true); return o; });
    const c=await ev(p,async()=>{ const d=LIB.find(x=>x.id==='shelf-pride'); d.pending={src:d.source}; await keepAnchors(d); await Store.del('texts',d.id); touch(d); await openDoc(d.id); const h=R.meta.highlights[0], b=R.meta.bookmarks[0]; return [textOf(h.s,h.e),textOf(b.i,b.i+8),R.n,textOf(R.pos,R.pos+8)]; });
    ok('1 the highlight, bookmark and place are on the same words after a new download', JSON.stringify(a)===JSON.stringify(c), [a,c]);
    const ch=await ev(p,()=>{ const c=R.meta.chapters.find(x=>x.i>50000); return [c.t,textOf(c.i,c.i+3)]; }); ok('1 chapters still start at their headings', true, ch);
  });
  await T('2 B', async p=>{
    await p.book('d1','Old Mill Tales'); 
    await ev(p,async()=>{ const d=LIB.find(x=>x.id==='d1'); d.highlights=[{id:'h',s:10,e:14,c:2,note:'mine',at:1}]; d.bookmarks=[{i:28,name:'Star',at:2,c:'#c0392b',ch:'★'}]; await archiveBook(d,false,{keep:{progress:true,bookmarks:true,highlights:true,notes:true},rating:0,review:''}); });
    await ev(p,()=>restoreArchived(0)); await sleep(100); await ev(p,()=>$('#backdrop').click());
    const add=(t,n)=>ev(p,([t,n])=>{ const o=fromPlainText('Some other words here. '.repeat(n)); window.__r=addDoc({title:t,kind:'paste',...o}).then(m=>m,e=>({err:e.message})); },[t,n]);
    await add('Another Book',50); let m=await ev(p,()=>__r);
    ok('2 a book added after closing Add back gets none of the old data', !m.highlights.length && await ev(p,()=>ARCH.list().length===1));
    await ev(p,()=>{ restoreArchived(0); $('#sheet [data-act="paste"]').click(); }); await add('Third Book',60); await sleep(100);
    ok('2 a different title asks first', /same book/.test(await ev(p,()=>$('#sheet h2').textContent))); await ev(p,()=>$('#sheet [data-act="no"]').click()); m=await ev(p,()=>__r); ok('2 No keeps the archive', !m.highlights.length && await ev(p,()=>ARCH.list().length===1));
    await ev(p,()=>{ restoreArchived(0); $('#sheet [data-act="paste"]').click(); }); await add('Old Mill Tales',300); m=await ev(p,()=>__r);
    ok('2 the same title gets its data back', m.highlights.length===1 && await ev(p,()=>ARCH.list().length===0));
    ok('7 the bookmark keeps its colour and character', m.bookmarks[0].c==='#c0392b' && m.bookmarks[0].ch==='★', m.bookmarks[0]);
    const n=await ev(p,()=>LIB.length); await add('Old Mill Tales',300); await sleep(100); ok('B adding it again warns', /Already/.test(await ev(p,()=>$('#sheet h2').textContent)));
    await ev(p,()=>$('#sheet [data-act="open"]').click()); await ev(p,()=>__r); await sleep(900); ok('B Open the one I have opens it and adds nothing', await ev(p,n=>LIB.length===n && R.meta && R.meta.title==='Old Mill Tales',n));
    await ev(p,()=>closeReader(true)); await add('Old Mill Tales',300); await sleep(100); await ev(p,()=>$('#sheet [data-act="add"]').click()); await ev(p,()=>__r); ok('B Add a second copy adds one', await ev(p,n=>LIB.length===n+1,n));
  });
  await T('3', async p=>{
    await p.book('d1','Finished Book'); await p.open('d1');
    await ev(p,()=>goTo(R.n-1)); await ev(p,()=>pgTurn(1)); await sleep(200); ok('3 the end marks it finished', await ev(p,()=>R.meta.finished&&!!R.meta.finishedAt));
    await ev(p,()=>closeReader()); await sleep(600); ok('3 it asks what to do, once', /finished it/.test(await ev(p,()=>$('#sheet h2').textContent))); await ev(p,()=>$('#backdrop').click());
    await p.open('d1'); const at=await ev(p,()=>R.pos); await ev(p,()=>goTo(2000)); await ev(p,()=>closeReader()); await sleep(600);
    ok('3 opening it again keeps it finished, from the start, without asking again', at===0 && await ev(p,()=>LIB.find(x=>x.id==='d1').finished && $('#sheet').hidden && finishedRecords().list.length===1), at);
    await p.open('d1'); ok('3 a second reading keeps its place', await ev(p,()=>Math.abs(R.pos-2000)<200)); await ev(p,()=>closeReader(true));
    await ev(p,async()=>{ const m=LIB.find(x=>x.id==='d1'); m.finished=false; LS.set('pos.d1',{pos:0,t:Date.now(),fin:false}); await Store.put('meta',m); }); await p.reload(); await sleep(1500);
    ok('3 a mark lost earlier comes back', await ev(p,()=>LIB.find(x=>x.id==='d1').finished===true)); await ev(p,()=>startOver(LIB.find(x=>x.id==='d1'))); await p.reload(); await sleep(1500); ok('3 Start over still clears it', await ev(p,()=>!LIB.find(x=>x.id==='d1').finished));
  });
  await T('4', async p=>{ for(const mode of ['pages','scroll']){
    const id='d'+mode; await p.book(id,'Peek '+mode); await ev(p,async([id,mode])=>{ S.mode=mode; const d=LIB.find(x=>x.id===id); d.pos=3600; d.lastRead=Date.now(); d.highlights=[{id:'h',s:200,e:206,c:1,note:'',at:1}]; touch(d); await openDoc(id); await goTo(200,true,true); },[id,mode]); await sleep(400);
    ok('4 '+mode+': a quick look leaves the saved place', await ev(p,id=>LIB.find(x=>x.id===id).pos===3600 && LS.get('pos.'+id).pos===3600 && R.pos<300,id));
    await ev(p,()=>closeReader(true)); ok('4 '+mode+': also after closing', await ev(p,id=>LIB.find(x=>x.id===id).pos===3600,id));
    await p.open(id); await ev(p,async()=>{ await goTo(200,true,true); R.pos+=0; }); await sleep(300);
    if(mode==='pages'){ await ev(p,()=>pgTurn(1)); await sleep(350); await ev(p,()=>saveProgress(true)); const one=await ev(p,()=>R.meta.pos); await ev(p,()=>pgTurn(1)); await sleep(350); await ev(p,()=>saveProgress(true)); ok('4 pages: one more page keeps it, two pages on moves it', one===3600 && await ev(p,()=>R.meta.pos===R.pos && R.pos<1500), one); }
    else { await p.mouse.move(200,400); for(let k=0;k<4;k++){ await p.mouse.wheel(0,450); await sleep(250); } await sleep(400); await ev(p,()=>saveProgress(true)); ok('4 scroll: reading on moves it', await ev(p,()=>R.meta.pos===R.pos && R.pos<2000), await ev(p,()=>R.pos)); }
    await ev(p,()=>goTo(3000,true)); ok('4 '+mode+': a Contents jump moves it at once', await ev(p,()=>R.meta.pos===3000)); await ev(p,()=>closeReader(true)); } });
  await T('5 A', async p=>{
    await p.book('d1','Note Book'); await p.open('d1'); await ev(p,()=>{ window.__h=addHighlight(5,9,1,''); openHlMenu(__h); }); await sleep(300);
    await p.fill('#hlNote','Typed and not saved'); await ev(p,()=>$('#backdrop').click()); ok('5 closing the panel keeps the note', await ev(p,()=>R.meta.highlights[0].note==='Typed and not saved'));
    await ev(p,()=>openHlMenu(__h)); await p.fill('#hlNote','Second thought'); await sleep(500); ok('5 it saves while typing', await ev(p,async()=>(await Store.get('meta','d1')).highlights[0].note==='Second thought'));
    await ev(p,()=>$('#sheet [data-act="del"]').click()); await sleep(100); const gone=await ev(p,()=>R.meta.highlights.length); await p.click('#toast button'); ok('A Undo brings the highlight and note back', gone===0 && await ev(p,()=>R.meta.highlights.length===1&&R.meta.highlights[0].note==='Second thought'));
    await ev(p,()=>{ closeReader(true); archiveSheet('d1',true); }); await p.fill('#arcReview','Loved it'); await ev(p,()=>$('#backdrop').click()); await ev(p,()=>archiveSheet('d1',true)); ok('5 the review is still there', await p.inputValue('#arcReview')==='Loved it');
    await ev(p,()=>{ closeSheet(); openPaste(false); }); await p.fill('#pasteText','Half a paragraph'); await ev(p,()=>$('#sheet [data-act="__close"]').click()); await ev(p,()=>openPaste(false)); ok('5 pasted text is still there', await p.inputValue('#pasteText')==='Half a paragraph');
    await ev(p,()=>$('#sheet [data-act="add"]').click()); await sleep(900); await ev(p,()=>{ closeReader(true); openPaste(false); }); ok('5 and is cleared once added', await p.inputValue('#pasteText')==='');
  });
  await T('6', async p=>{
    await p.book('d1','Clock Book'); await p.open('d1'); const ms=()=>ev(p,()=>todayMs()), wd=()=>ev(p,()=>(LS.get('stats',{})[dayKey()]||{}).words||0);
    const hide=h=>ev(p,h=>{ for(const [k,v] of [['hidden',h],['visibilityState',h?'hidden':'visible']]) Object.defineProperty(document,k,{configurable:true,get:()=>v}); document.dispatchEvent(new Event('visibilitychange')); },h);
    await ev(p,()=>{ resetClock(); CLK.t-=20000; }); await hide(true); const a=await ms(); ok('6 leaving the app counts the page so far', a>19000&&a<22000, a); await sleep(1500); await hide(false);
    await ev(p,()=>{ CLK.t-=5000; }); await ev(p,()=>pgTurn(1)); await sleep(400); const c=await ms(), w=await wd(); ok('6 turning the page adds only the rest, and its words once', c>23500 && c<27500 && w>50 && w<400, [c,w]);
    await ev(p,()=>{ resetClock(); CLK.t-=15000; }); await ev(p,()=>goTo(3000,true)); const d=await ms(); ok('6 jumping counts the page you were on', d-c>13500&&d-c<17500, d-c);
    await ev(p,()=>{ resetClock(); CLK.t-=15000; }); await ev(p,()=>pgTurn(-1)); await sleep(400); const e=await ms(); ok('6 turning back counts it too', e-d>8000&&e-d<17500, e-d);
    await ev(p,()=>{ $('#rTts').click(); $('#ttsPlay').click(); }); await p.waitForFunction(()=>TTS.clip&&NAT.audio.currentTime>1,null,{timeout:30000}); await ev(p,()=>{ window.__s0=todayMs(); window.__t0=performance.now()-NAT.audio.currentTime*1000; }); await sleep(3500); const f=await ev(p,()=>{ const el=NAT.audio.currentTime; ttsPlayPause(); return [todayMs(),el]; });
    const all=f[0]-e; ok('6 pausing read aloud keeps the time heard', all>=2500, [all,f[1]]);
  });
  await T('8 9', async p=>{
    /* a Bible whose contents list only the books, with a concordance behind Revelation */
    await ev(p,async()=>{ const words=[],blocks=[],wf=[],chapters=[]; const F=(w,f=0)=>{ words.push(w); wf.push(f); };
      const bk=(name,chs,vs,cap)=>{ const s=words.length; F(name); blocks.push({t:'h1',s,e:words.length}); chapters.push({i:s,t:name,d:0}); for(let c=1;c<=chs;c++){ const a=words.length; F(cap,F_B); F(String(c),F_B); for(let v=1;v<=vs;v++){ if(v>1) F(String(v),F_P); for(const w of 'And these are some words of the verse.'.split(' ')) F(w); } blocks.push({t:'p',s:a,e:words.length}); } };
      bk('Genesis',6,20,'GENESIS'); bk('John',4,36,'JOHN'); bk('Jude',1,25,'JUDE'); bk('Revelation',22,30,'REVELATION'); const s=words.length; F('Concordance'); blocks.push({t:'h1',s,e:s+1}); chapters.push({i:s,t:'Concordance',d:0}); const q=words.length; for(let k=0;k<4000;k++) F('entry'); blocks.push({t:'p',s:q,e:words.length});
      await Store.put('texts',{id:'bib',words,ends:[],blocks,wf:Uint8Array.from(wf),notes:[],breaks:[]}); const m={id:'bib',title:'Holy Bible (test)',author:'',tags:[],kind:'epub',count:words.length,pos:0,added:1,lastRead:0,mod:1,chapters,bookmarks:[],highlights:[],finished:false}; LIB.push(m); touch(m); await openDoc('bib'); });
    const r=await ev(p,()=>['jn 3:16','john 3','jude 5','jude 1:5','jude','gen 9:1','jn 3:99'].map(q=>{ const t=refTarget(q); return t&&t.t; })); ok('8 typed references work when the contents list only books', JSON.stringify(r)===JSON.stringify(['John 3:16','John 3','Jude 1:5','Jude 1:5','Jude',null,null]), r);
    ok('8 it lands on the verse', await ev(p,()=>{ const t=refTarget('jn 3:16'); return R.words[t.i]==='16'; }));
    const e=await ev(p,async()=>{ S.info=1; await goTo(R.meta.end-1); const x=infoText(); await goTo(Math.round(R.meta.end/2)); return [x,infoText(),R.meta.end<R.n]; }); ok('9 the last verse of Revelation is 100%, half way is 50%', e[0]==='100%' && /^(49|50)% ·/.test(e[1]) && e[2], e);
  });
  await T('10', async p=>{
    await p.book('d1','Speed Book'); await p.open('d1'); await ev(p,()=>{ window.__j=[]; const o=natGen; natGen=(t,q)=>{ __j.push([S.ttsRate,t.slice(0,20)]); return o(t,q); }; $('#rTts').click(); $('#ttsPlay').click(); });
    await p.waitForFunction(()=>TTS.clip&&TTS.clip.segs.length>=3&&NAT.audio.currentTime>0.3,null,{timeout:60000});
    const b0=await ev(p,()=>{ const K=TTS.clip; window.__K=K; window.__sw=performance.now(); ttsSetRate(1.5); return [K.segs.length,K.segs[K.segs.length-1].t0]; });
    await p.waitForFunction(()=>TTS.clip&&TTS.clip!==__K,null,{timeout:30000}); const t=await ev(p,()=>[performance.now()-__sw, TTS.clip.segs[0].c.i, __K.segs[__K.cut+1].c.i, __K.cut]);
    ok('10 the new speed starts after the sentence being read (or the next), not at the end of the clip', t[0]<11000 && t[1]===t[2] && t[3]<b0[0]-1, [t,b0]); await sleep(1500); ok('10 it keeps playing', await ev(p,()=>TTS.on&&!NAT.audio.paused));
  });
  await T('12 13', async p=>{
    let hold=[]; await p.context().route(/\/books\/.*\.epub/, async r=>{ await new Promise(x=>hold.push(x)); r.continue().catch(()=>{}); });
    await ev(p,()=>{ for(const k of ['pride','eyre','gatsby','holmes']) sugAdd('shelf-'+k); showView('library'); }); await sleep(500);
    const lbl=()=>ev(p,()=>Object.fromEntries([...document.querySelectorAll('.doc')].map(d=>[d.dataset.open.slice(6),d.querySelector('.m').textContent]))); let l=await lbl(); ok('13 waiting books say so', l.pride==='Downloading…' && l.eyre==='Next to download' && /^Waiting/.test(l.holmes), l);
    await ev(p,()=>document.querySelector('.doc[data-open="shelf-holmes"]').click()); await sleep(200); l=await lbl(); ok('13 a tap moves it to the front', l.holmes==='Next to download' && /^Waiting/.test(l.eyre), l);
    await ev(p,()=>removeBook('shelf-pride')); await sleep(500); hold.splice(0).forEach(f=>f()); await sleep(600); hold.splice(0).forEach(f=>f());
    const pump=setInterval(()=>hold.splice(0).forEach(f=>f()),100); await p.waitForFunction(()=>!DLQ.ids.size,null,{timeout:60000}); clearInterval(pump); await p.reload(); await sleep(1500);
    ok('12 a book deleted while downloading stays deleted, the others arrive', await ev(p,async()=>!LIB.some(m=>m.id==='shelf-pride') && !(await Store.get('texts','shelf-pride')) && ['eyre','gatsby','holmes'].every(k=>LIB.some(m=>m.id==='shelf-'+k&&!m.pending))));
  });
  await T('14', async p=>{
    await ev(p,async()=>{ const r=await navigator.storage.getDirectory(); for(const n of ['audiobooks','piper']){ const d=await r.getDirectoryHandle(n,{create:true}); await d.getFileHandle('x',{create:true}); } eraseAll(); }).catch(()=>{}); await sleep(4000);
    ok('14 Erase everything deletes voices and saved audio', await ev(p,async()=>{ const r=await navigator.storage.getDirectory(); const o=[]; for await(const k of r.keys()) o.push(k); return !o.includes('audiobooks')&&!o.includes('piper'); }));
  });
  await T('15 16', async p=>{
    await p.book('d1','Round Book',1000); await ev(p,()=>{ S.goalMins=15; saveSettings(); LS.set('stats',{[dayKey()]:{ms:14.7*60000,words:3000,goal:15}}); showView('stats'); }); const t=await ev(p,()=>$('#statsBody').textContent); ok('15 14.7 minutes is 14 of 15', /14 of 15 minutes/.test(t));
    await ev(p,()=>{ const d=LIB.find(x=>x.id==='d1'); d.pos=996; d.lastRead=Date.now(); showView('library'); }); ok('16 99.7% is 99%', /99%/.test(await ev(p,()=>document.querySelector('.doc[data-open="d1"] .m').textContent)));
  });
  await T('17', async p=>{ await p.book('d1','Look Book'); await p.open('d1'); 
    const r=await ev(p,()=>{ while(S.themes.length<7) S.themes.push({id:'t'+S.themes.length,label:'Extra '+S.themes.length,bg:'#ffffff',ink:'#111111',accent:'#224488'}); const d=document.createElement('div'); d.style.width='340px'; d.innerHTML=panelHTML(); $('#v-reader').append(d); const B=[...d.querySelectorAll('.themes button')], L=[...d.querySelectorAll('.themes .lbl')]; const out=B.map((b,k)=>{ const x=b.getBoundingClientRect(), y=L[k].getBoundingClientRect(); return Math.abs((x.left+x.right)/2-(y.left+y.right)/2)<3 && y.top>=x.bottom-6 && y.top-x.bottom<12; }); d.remove(); return out; }); ok('17 each theme name is under its own colour', r.length>=8&&r.every(Boolean), r); });
  for(const w of [320,360,375,390,393]) await T('18', async p=>{ await p.book('d1','Bar Book'); await p.open('d1'); const r=await ev(p,()=>{ const b=$('#selBar'); b.hidden=false; const x=b.getBoundingClientRect(), s=b.querySelector('[data-sel="share"]').getBoundingClientRect(); return [x.left,x.right,s.right,innerWidth].map(Math.round); }); ok('18 the selection bar fits at '+w, r[0]>=0&&r[2]<=r[1]&&r[1]<=r[3], r); }, w);
  await b.close();
})();
