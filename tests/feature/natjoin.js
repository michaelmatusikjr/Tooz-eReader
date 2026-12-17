// Read aloud with the natural voice: joined clips (Dec 17). Uses the tiny fake voice in feature/fake-piper/.
const __E=require('../env');
const { chromium } = require('playwright');
const S=__E.SCRATCH;
const P=S+'pip/';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ok=(n,c,x)=>console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?' '+JSON.stringify(x):''));
const fs=require('fs');
(async()=>{
  const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
  const ctx=await b.newContext({viewport:{width:393,height:852}, serviceWorkers:'block', hasTouch:true, isMobile:true});
  await ctx.addInitScript(()=>{ window.__toozKeepSample=true; });
  const hf=[]; const cors={'access-control-allow-origin':'*'};
  await ctx.route(/cdnjs\.cloudflare\.com\/ajax\/libs\/onnxruntime-web\/1\.18\.0\/(.*)/, r=>{ const f=r.request().url().split('/').pop(); r.fulfill({path:__E.NM+'onnxruntime-web/dist/'+f, headers:Object.assign({'content-type':f.endsWith('.wasm')?'application/wasm':'application/javascript'},cors)}); });
  await ctx.route(/cdn\.jsdelivr\.net\/npm\/@diffusionstudio\/piper-wasm@1\.0\.0\/build\/(.*)/, r=>{ const f=r.request().url().split('/').pop(); r.fulfill({path:__E.NM+'@diffusionstudio/piper-wasm/build/'+f, headers:Object.assign({'content-type':f.endsWith('.wasm')?'application/wasm':'application/octet-stream'},cors)}); });
  await ctx.route(/huggingface\.co/, r=>{ const u=r.request().url(); hf.push(u.replace(/^.*resolve\/main\//,'')); const big=u.endsWith('.onnx'); const body=fs.readFileSync(__E.FEAT+'fake-piper/'+(big?'model.onnx':'model.json'));
    r.fulfill({body, headers:Object.assign({'content-length':String(body.length)},cors)}); });
  await ctx.route(/cdnjs\.cloudflare\.com\/ajax\/libs\/jszip/, r=>r.fulfill({path:__E.NM+'jszip/dist/jszip.min.js',headers:cors}));
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{ if(m.type()==='error' && !/ERR_TUNNEL|ERR_FAILED|ERR_CONNECTION/.test(m.text())) errs.push('console '+m.text()); });
  await pg.goto('http://localhost:'+(process.env.TOOZ_PORT||8750)+'/'); await sleep(1500);
  await pg.evaluate(async()=>{ closeSheet(); S.mode='pages'; saveSettings(); await openDoc(LIB.find(x=>x.kind==='sample').id); }); await sleep(800);
  /* Mick, Dec 17: "too long of a pause between one audio file and the next". Sentences already made are joined into
     one clip with their exact pauses, so the phone switches clips far less often. */
  await pg.evaluate(()=>{ window.__joins=[]; const orig=wavJoin; wavJoin=(parts,pads)=>{ const r=orig(parts,pads); __joins.push({n:parts.length, pads:pads.map(x=>Math.round(x)), dur:r.dur, sent:parts.map(p=>p.ends)}); return r; }; window.__marks=new Set(); const om=ttsMark; ttsMark=k=>{ if(k>=0) __marks.add(k); return om(k); }; });
  await pg.evaluate(()=>{ $('#rTts').click(); $('#ttsPlay').click(); }); await sleep(12000);
  const r=await pg.evaluate(()=>({on:TTS.on, joins:__joins, marks:__marks.size}));
  ok('read aloud is playing', r.on, r.joins.length);
  ok('later clips hold several sentences', r.joins.slice(1).some(j=>j.n>=3), r.joins.map(j=>j.n));
  const inner=r.joins.flatMap(j=>j.pads.slice(0,-1).map((p,q)=>[p,j.sent[q]]));
  ok('a pause between joined sentences is the sentence pause (180 ms), not a clip switch', inner.some(([p,e])=>e==='sent' && p===180), inner.slice(0,6));
  ok('the highlight still walks word by word', r.marks>=15, r.marks);
  await pg.evaluate(()=>$('#rTts').click()); await sleep(300);
  ok('stops cleanly', await pg.evaluate(()=>!TTS.on && NAT.audio.paused));
  ok('no page errors', !errs.length, errs);
  await b.close();
})();
