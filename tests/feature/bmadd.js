/* Dec 2: add a bookmark = sheet first (look), then Place; a new bookmark stays on its word's line; a bigger grab area
   that grows with the font; dragging lifts it above the thumb and it lands under the float; no backup reminders; name. */
const { chromium } = require('playwright');
const PORT=process.env.TOOZ_PORT||8750;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ok=(n,c,x)=>console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?' '+JSON.stringify(x):''));
(async()=>{
  const b=await chromium.launch({});
  const ctx=await b.newContext({viewport:{width:393,height:852},serviceWorkers:'block'});
  await ctx.addInitScript(()=>{window.__toozKeepSample=true});
  const pg=await ctx.newPage();
  const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('http://localhost:'+PORT+'/'); await sleep(1500);
  ok('app is called eReader', await pg.evaluate(()=>document.title==='eReader' && !/Tooz/.test(document.querySelector('#v-library h1').textContent)));
  ok('no backup reminder code or setting', await pg.evaluate(()=>typeof remindBackup==='undefined' && !document.querySelector('#bkRemind')));
  for(const mode of ['scroll','pages']){
    await pg.evaluate(async(mode)=>{ closeSheet(); const d=LIB.find(x=>x.kind==='sample'); d.bookmarks=[]; touch(d); await openDoc(d.id); await switchMode(mode); await goTo(300,true); },mode);
    await sleep(1200);
    await pg.evaluate(()=>$('#rMark').click()); await sleep(500);
    ok(mode+': add opens the sheet, nothing added yet', await pg.evaluate(()=>!$('#sheet').hidden && !!document.querySelector('[data-act="bmplace"]') && R.meta.bookmarks.length===0 && document.activeElement.id!=='bmCh'));
    await pg.evaluate(()=>document.querySelector('#bmDots .swatch[data-c="#E0303F"]').click()); await sleep(150);
    await pg.evaluate(()=>document.querySelector('#sheet [data-act="__close"]').click()); await sleep(300);
    ok(mode+': closing the sheet adds nothing', await pg.evaluate(()=>R.meta.bookmarks.length===0));
    await pg.evaluate(()=>$('#rMark').click()); await sleep(500);
    await pg.evaluate(()=>document.querySelector('#bmDots .swatch[data-c="#E0303F"]').click()); await sleep(150);
    await pg.evaluate(()=>document.querySelector('[data-act="bmplace"]').click()); await sleep(900);
    const st=await pg.evaluate(()=>{ const b=R.meta.bookmarks[0], m=document.querySelector('#v-reader .ibm'), w=b&&wordEl(b.i);
      if(!b||!m||!w) return null; const r=m.getBoundingClientRect(), q=w.getClientRects()[0];
      const host=R.mode==='pages'?pgView:scView, hr=host.getBoundingClientRect();
      return {c:b.c, sameLine:Math.abs((r.top+r.bottom)/2-(q.top+q.bottom)/2)<q.height, onScreen:r.top>=Math.max(0,hr.top)-1&&r.bottom<=Math.min(innerHeight,hr.bottom)+1, wrap:getComputedStyle(m.parentNode).whiteSpace, toast:$('#toastMsg').textContent, fresh:m.classList.contains('fresh')}; });
    ok(mode+': Place adds it with the chosen colour', st&&st.c==='#E0303F', st);
    ok(mode+': it sits on its word\'s line, on screen', st&&st.sameLine&&st.onScreen&&st.wrap==='nowrap', st);
    ok(mode+': help says to drag it, and it pulses', st&&/Drag the bookmark/.test(st.toast)&&st.fresh, st);
  }
  /* grab area: bigger than the icon, grows with the font */
  const hitAt=async fs=>{ await pg.evaluate(fs=>{ S.size=fs; saveSettings(); applyLook(); bmChanged(); },fs); await sleep(900);
    return pg.evaluate(()=>{ const m=document.querySelector('#v-reader .ibm'), r=m.getBoundingClientRect(), cs=getComputedStyle(m,'::before');
      return {icon:r.width, hitW:r.width-2*parseFloat(cs.left), hitH:r.height-2*parseFloat(cs.top)}; }); };
  const fsKey=await pg.evaluate(()=>typeof S.size);
  if(fsKey==='number'){
    const small=await hitAt(14), big=await hitAt(30);
    ok('grab area is bigger than the bookmark', small.hitW>small.icon+6 && small.hitH>small.icon+6, small);
    ok('grab area grows with the font', big.hitW>small.hitW*1.4, {small,big});
    await hitAt(20);
  } else ok('font size setting found', false, fsKey);
  /* move it to a word in the middle of the page, clear of the controls */
  await pg.evaluate(()=>{ const host=R.mode==='pages'?pgView:scView, hr=host.getBoundingClientRect(); const el=document.elementFromPoint(innerWidth/2, hr.top+hr.height*0.35); const i=idxOf(el); R.meta.bookmarks[0].i=tokStart(i); bmChanged(); }); await sleep(900);
  /* drag: hold, the float rises above the finger, the bookmark lands under the float (not under the finger) */
  const geo=await pg.evaluate(()=>{ const m=document.querySelector('#v-reader .ibm'), r=m.getBoundingClientRect(); return {x:r.left+r.width/2, y:r.top+r.height/2}; });
  await pg.mouse.move(geo.x,geo.y); await pg.mouse.down(); await sleep(550);
  const lifted=await pg.evaluate(()=>{ const f=document.querySelector('.bmfloat'); return f? {fy:f.getBoundingClientRect().bottom, landing:!!document.querySelector('.ibm.landing')} : null; });
  ok('hold lifts the bookmark above the finger', !!lifted && lifted.landing && lifted.fy < geo.y-30, {lifted,geo});
  /* aim at a word further down: the finger goes 52px below it */
  const tgt=await pg.evaluate(()=>{ const b=R.meta.bookmarks[0]; const w=wordEl(b.i+40), r=w.getBoundingClientRect(); return {x:r.left+2, y:(r.top+r.bottom)/2, i:tokStart(b.i+40)}; });
  for(let k=1;k<=8;k++){ await pg.mouse.move(geo.x+(tgt.x-geo.x)*k/8, geo.y+(tgt.y+52-geo.y)*k/8); await sleep(30); }
  await sleep(100); await pg.mouse.up(); await sleep(700);
  const after=await pg.evaluate(()=>({i:R.meta.bookmarks[0].i, float:!!document.querySelector('.bmfloat')}));
  ok('it lands under the float, where the line showed', after.i===tgt.i && !after.float, {after,tgt});
  ok('no page errors', !errs.length, errs); await b.close();
})();
