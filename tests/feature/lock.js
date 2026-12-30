// Read aloud with the phone locked (Dec 30): live reading is one stream that never ends or changes clips, and downloaded parts play as
// one file. Chromium's MediaSource stands in for the iPhone's ManagedMediaSource. The lock itself can only be checked on a phone.
const __E=require('../env');
const { chromium } = require('playwright');
const fs=require('fs');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ok=(n,c,x)=>console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''));
(async()=>{
  const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
  const cors={'access-control-allow-origin':'*'};
  const mk=async(broken)=>{
    const ctx=await b.newContext({viewport:{width:393,height:852}, serviceWorkers:'block', hasTouch:true, isMobile:true});
    await ctx.addInitScript(broken=>{ window.__toozKeepSample=true; window.__toozWelcome=true; window.__toozStream=true;
      window.ManagedMediaSource= broken? class extends EventTarget{ static isTypeSupported(){ return true; } } : MediaSource;
      if(broken){ const o=URL.createObjectURL; URL.createObjectURL=x=>x instanceof ManagedMediaSource? 'blob:nothing' : o.call(URL,x); }
      /* every change of what the player plays, and every stop */
      window.__src=[]; window.__stops=[]; const d=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,'src');
      Object.defineProperty(HTMLMediaElement.prototype,'src',{configurable:true,get:d.get,set(v){ __src.push(String(v).slice(0,20)); d.set.call(this,v); for(const e of ['pause','ended','waiting']) if(!this.__w) this.addEventListener(e,()=>__stops.push(e)); this.__w=1; }}); },broken);
    await ctx.route(/fonts\.(googleapis|gstatic)/, r=>r.abort());
    await ctx.route(/cdnjs.*onnxruntime-web\/1\.18\.0\//, r=>{ const f=r.request().url().split('/').pop(); r.fulfill({path:__E.NM+'onnxruntime-web/dist/'+f, headers:Object.assign({'content-type':f.endsWith('.wasm')?'application/wasm':'application/javascript'},cors)}); });
    await ctx.route(/piper-wasm@1\.0\.0\/build\//, r=>{ const f=r.request().url().split('/').pop(); r.fulfill({path:__E.NM+'@diffusionstudio/piper-wasm/build/'+f, headers:Object.assign({'content-type':f.endsWith('.wasm')?'application/wasm':'application/octet-stream'},cors)}); });
    await ctx.route(/huggingface\.co/, r=>{ const body=fs.readFileSync(__E.FEAT+'fake-piper/'+(r.request().url().endsWith('.onnx')?'model.onnx':'model.json')); r.fulfill({body, headers:Object.assign({'content-length':String(body.length)},cors)}); });
    const pg=await ctx.newPage(); pg.errs=[]; pg.on('pageerror',e=>pg.errs.push(e.message));
    await pg.goto('http://localhost:'+(process.env.TOOZ_PORT||8750)+'/'); await sleep(1300);
    pg.book=(n,chap)=>pg.evaluate(async([n,chap])=>{ const w=$('#welcome'); if(w) w.querySelector('.wlx').click(); closeSheet(); S.mode='pages'; S.focus=false; saveSettings();
      const words=[],ends=[],blocks=[],chapters=[]; let s=0; const base='The quiet river ran past the old mill while children played along its banks.'.split(' ');
      for(let k=0;k<n;k++){ words.push(base[k%14]); if(k%14===13) ends.push(k); if(k%56===55||k===n-1){ blocks.push({t:'p',s,e:k+1}); s=k+1; } }
      for(let k=0;k<n;k+=chap) chapters.push({i:k,t:'Chapter '+(chapters.length+1),d:0});
      await Store.put('texts',{id:'d1',words,ends,blocks,wf:null,notes:[],breaks:[]}); const m={id:'d1',title:'Mill',author:'A',tags:[],kind:'text',count:n,pos:0,added:Date.now(),lastRead:0,mod:Date.now(),chapters,bookmarks:[],highlights:[],finished:false,imageCount:0}; LIB.push(m); touch(m); await openDoc('d1'); },[n,chap]);
    pg.hide=h=>pg.evaluate(h=>{ for(const [k,v] of [['hidden',h],['visibilityState',h?'hidden':'visible']]) Object.defineProperty(document,k,{configurable:true,get:()=>v}); document.dispatchEvent(new Event('visibilitychange')); },h);
    pg.play=()=>pg.evaluate(()=>{ if(!TTS.mode) $('#rTts').click(); $('#ttsPlay').click(); });
    return pg; };
  const ev=(p,f,a)=>p.evaluate(f,a);
  const T=async(name,f,broken)=>{ const p=await mk(broken); try{ await f(p); }catch(e){ ok(name+' ran',false,e.message.split('\n')[0]); } ok(name+': no page errors',!p.errs.length,p.errs.length?p.errs:undefined); await p.context().close(); };
  const playing=p=>p.waitForFunction(()=>TTS.clip&&TTS.clip.segs.length&&NAT.audio.currentTime>0.5,null,{timeout:30000});

  await Promise.all([
  T('stream', async p=>{
    await p.book(6000,1000);
    /* the sound that goes in comes out sample for sample */
    const same=await ev(p,async()=>{ const x=new Int16Array(5000).map((_,k)=>Math.round(9000*Math.sin(k/9))), parts=[stInit(22050)]; let at=0; for(let q=0;q<200;q++){ parts.push(stFrag(flacFrames(x,10,at/576),at,q+1)); at+=5760; }
      const buf=await new Blob(parts).arrayBuffer(), d=(await new OfflineAudioContext(1,1,22050).decodeAudioData(buf)).getChannelData(0); let bad=0; for(let q=0;q<200;q++) for(let k=0;k<5760;k++) if(Math.abs(d[q*5760+k]*32768-(x[k]||0))>1) bad++; return [d.length,bad]; });
    ok('FLAC in MP4 is exact, past frame 1,999', same[0]===1152000 && same[1]===0, same);
    await p.play(); await playing(p); await ev(p,()=>{ __stops.length=0; __src.length=0; }); await p.hide(true); const a=await ev(p,()=>[TTS.cur,NAT.audio.currentTime]); await sleep(14000);
    const r=await ev(p,()=>({cur:TTS.cur, t:NAT.audio.currentTime, src:__src, stops:__stops, segs:TTS.clip.q, ahead:stAheadS(NAT.st), page:!!document.querySelector('.tts'), pos:R.pos}));
    ok('locked: reads on over several sentences with no new clip and no stop', r.t-a[1]>13 && r.segs>=3 && r.cur>a[0]+20 && !r.src.length && !r.stops.length, [a,r]);
    ok('locked: up to a minute is ready ahead', r.ahead>40 && r.ahead<75, r.ahead);
    await ev(p,()=>ttsSkip(1)); await sleep(2500); ok('locked: skip carries on in the same stream', await ev(p,()=>TTS.on&&!NAT.audio.paused&&!__src.length&&TTS.clip.segs.length>0&&!__stops.includes('pause')), await ev(p,()=>[TTS.cur,__stops,NAT.audio.currentTime]));
    await ev(p,()=>ttsPlayPause()); await sleep(300); const s1=await ev(p,()=>[NAT.audio.paused,navigator.mediaSession.playbackState,TTS.pick]); await ev(p,()=>ttsPlayPause()); await sleep(3000);
    ok('locked: pause, then play goes on from the same word', s1[0] && s1[1]==='paused' && await ev(p,k=>TTS.on&&!NAT.audio.paused&&TTS.cur>=k&&TTS.cur<k+20&&!__src.length,s1[2]), [s1,await ev(p,()=>TTS.cur)]);
    /* the voice falls behind: silence keeps the sound going */
    await ev(p,()=>{ const o=natGen; window.__slow=o; natGen=(t,q)=>new Promise(r=>setTimeout(r,9000)).then(()=>o(t,q)); __stops.length=0; ttsSkip(1); }); await sleep(7000);
    const g=await ev(p,()=>[NAT.audio.currentTime,TTS.clip.segs.length]); await sleep(1000); const g2=await ev(p,()=>[NAT.audio.currentTime,NAT.audio.paused]); ok('locked: a slow voice leaves silence, not a stop', g[1]===0 && g2[0]>g[0]+0.7 && !g2[1], [g,g2]);
    await ev(p,()=>{ natGen=__slow; }); await sleep(5000); ok('and it reads on once ready', await ev(p,()=>TTS.clip.segs.length>0 && TTS.clip.segs[0].t0<=NAT.audio.currentTime));
    await p.hide(false); await sleep(1800); ok('unlocked: the page shows the word being read', await ev(p,()=>{ const w=document.querySelectorAll('.tts'); return TTS.on && w.length===1 && w[0]===wordEl(TTS.cur) && pgPageOfEl(w[0])===P.page; }));
  }),
  T('speed and jump', async p=>{
    await p.book(6000,1000); await p.play(); await playing(p); await sleep(3000);
    const a=await ev(p,()=>{ const K=TTS.clip, g=K.segs[K.q]; window.__rates=[]; const o=natGen; natGen=(t,q)=>{ __rates.push(natRate()); return o(t,q); }; ttsSetRate(1.5); return [g.end,g.c.i,g.sdur]; }); await sleep(1200);
    const b0=await ev(p,()=>TTS.clip.segs.slice(0,TTS.clip.q+4).map(g=>[g.c.i,+g.t0.toFixed(2),+g.end.toFixed(2),+g.sdur.toFixed(2)])); await sleep(6000);
    const w=b0.map(x=>x[0]); ok('a new speed replaces what was made ahead, with no word skipped or repeated', w.every((x,k)=>!k||x>w[k-1]) && new Set(w).size===w.length && await ev(p,()=>TTS.on&&TTS.clip.segs.length>5&&TTS.clip.segs.every((g,k,A)=>!k||g.c.i===A[k-1].c.j)), [a,b0]);
    ok('and is made at that speed', await ev(p,()=>__rates.length>0&&__rates.every(r=>r===1.5)), await ev(p,()=>__rates));
    await ev(p,()=>{ R.pos=3000; ttsRestart(); }); await sleep(2500); ok('a jump reads from there', await ev(p,()=>TTS.cur>=2990&&TTS.cur<3030), await ev(p,()=>TTS.cur));
    const st=await ev(p,()=>todayMs()); await ev(p,()=>ttsPlayPause()); ok('pausing counts the time heard', await ev(p,()=>todayMs())>=st);
    await ev(p,()=>{ if(TTS.on) ttsStop(); natPreview(); }); await sleep(1500); await p.play();
    ok('it plays again after a sample', await p.waitForFunction(()=>TTS.on&&!!NAT.st&&!NAT.audio.paused&&TTS.clip&&TTS.clip.segs.length>0&&NAT.audio.currentTime>1,null,{timeout:15000}).then(()=>true,()=>false));
  }),
  T('end', async p=>{ await p.book(40,1000); await p.play(); await playing(p); const st=await ev(p,()=>LS.get('stats',{})); await p.waitForFunction(()=>!TTS.on,null,{timeout:40000}); ok('the end of the book stops it, with every word counted', await ev(p,()=>NAT.audio.paused&&(LS.get('stats',{})[dayKey()]||{}).words>=38), await ev(p,()=>(LS.get('stats',{})[dayKey()]||{}))); }),
  T('fallback', async p=>{ await p.book(3000,1000); await p.play(); await p.waitForFunction(()=>TTS.on&&TTS.clip&&!TTS.clip.stream&&NAT.audio.currentTime>1,null,{timeout:30000}); ok('a phone that refuses the stream gets clips as before', await ev(p,()=>NAT.noStream===true)); },true),
  T('saved', async p=>{
    await p.book(168,56); await ev(p,async()=>{ await natLoad(); await abStart(); });
    const n=await ev(p,()=>[AB.mf.done,AB.mf.parts.length]); await p.play(); await p.waitForFunction(()=>TTS.ab&&NAT.audio.currentTime>0.5,null,{timeout:20000});
    const C=await ev(p,()=>{ __src.length=0; __stops.length=0; const C=NAT.abC; return [C.dur,NAT.audio.duration,C.i,C.j]; });
    ok('three downloaded chapters play as one file', n[0] && n[1]===3 && Math.abs(C[0]-C[1])<0.3 && C[2]===0 && C[3]===168, [n,C]);
    await p.hide(true); await ev(p,()=>{ const s=NAT.abC.segs.find(g=>g[0]===56); NAT.audio.currentTime=s[2]-1.5; }); await sleep(4000);
    ok('locked: the next chapter follows with no new file', await ev(p,()=>TTS.on&&TTS.cur>=56&&TTS.cur<90&&!__src.length&&!__stops.includes('ended')), await ev(p,()=>[TTS.cur,__src,__stops]));
    await ev(p,()=>ttsPlayPause()); await sleep(200); await ev(p,()=>ttsPlayPause()); await sleep(1500); ok('locked: pause and play keep the same file', await ev(p,()=>TTS.on&&TTS.ab&&!NAT.audio.paused&&!__src.length));
    await ev(p,()=>{ const g=NAT.abC.segs; NAT.audio.currentTime=g[g.length-1][2]; }); await p.waitForFunction(()=>!TTS.on,null,{timeout:15000}); ok('and it finishes at the end', true);
  })]);
  await b.close();
})();
