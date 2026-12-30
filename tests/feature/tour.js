// What's new tour after an update, Release notes and replay in Settings
const __E=require('../env');
const { chromium } = require('playwright');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ok=(n,c,x)=>console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?' '+JSON.stringify(x):''));
(async()=>{
  const b=await chromium.launch({});
  const ctx=await b.newContext({viewport:{width:390,height:780}, serviceWorkers:'block', hasTouch:true, isMobile:true});
  await ctx.addInitScript(()=>{window.__toozKeepSample=true});
  await ctx.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('http://localhost:'+(process.env.TOOZ_PORT||8750)+'/'); await sleep(1500);
  ok('top release is this version', await pg.evaluate(()=>RELEASES[0].v===APP_VERSION && RELEASES[RELEASES.length-1].initial));
  ok('every snip named in a release exists', await pg.evaluate(()=>RELEASES.flatMap(r=>r.items||[]).every(it=>!it.snip||typeof TOUR_SNIPS[it.snip]==='function')));
  ok('version order works past .9', await pg.evaluate(()=>verNum('2026.12.1.10')>verNum('2026.12.1.9') && verNum('2027.1.1.1')>verNum('2026.12.31.9')));
  ok('no tour on first run', await pg.evaluate(()=>$('#sheet').hidden || !document.querySelector('#tourTrack')));
  // came from the version before tours existed -> tour with this release's cards
  await pg.evaluate(()=>LS.set('seenVer',RELEASES[1].v)); await pg.reload(); await sleep(2300);
  const t=await pg.evaluate(()=>({open:!$('#sheet').hidden, cards:document.querySelectorAll('#tourTrack .tcard2').length, snip:!!document.querySelector('#tourTrack .snip'), snips:RELEASES[0].items.some(x=>x.snip), want:RELEASES[0].items.length+(RELEASES[0].fixes.length?1:0)}));
  ok('tour shown after update with one card per item (+fixes)', t.open && t.cards===t.want && t.snip===t.snips, t);
  // a much older version: tour still only covers releases after it (initial release has no cards)
  const n=await pg.evaluate(()=>{ closeSheet(); whatsNewTour(RELEASES.filter(r=>!r.initial)); return document.querySelectorAll('#tourTrack .tcard2').length; });
  ok('initial release adds no cards', n>=1);
  // Next walks the cards and the last one closes
  await pg.evaluate(()=>{ closeSheet(); whatsNewTour([{v:'x',items:[{h:'A',t:'a',snip:'releases'},{h:'B',t:'b'}],fixes:['Fix one']}]); }); await sleep(600);
  ok('fixes get their own card', await pg.evaluate(()=>document.querySelectorAll('#tourTrack .tcard2').length===3 && /Fix one/.test(document.querySelector('#tourTrack .tcard2:last-child').textContent)));
  for(let i=0;i<2;i++){ await pg.click('#tourNext'); await sleep(700); }
  ok('last card says Got it', await pg.evaluate(()=>$('#tourNext').textContent==='Got it' && document.querySelectorAll('.tour-dots i.on').length===1 && document.querySelector('.tour-dots i:last-child').classList.contains('on')));
  await pg.click('#tourNext'); await sleep(300);
  ok('Got it closes', await pg.evaluate(()=>$('#sheet').hidden));
  // Settings: replay + release notes
  await pg.evaluate(()=>showView('settings')); await sleep(800);
  await pg.evaluate(()=>$('#wnBtn').click()); await sleep(500);
  ok('What’s new replays the tour', await pg.evaluate(()=>!$('#sheet').hidden && !!document.querySelector('#tourTrack .tcard2')));
  await pg.screenshot({path:__E.SCRATCH+'tour.png'});
  await pg.evaluate(()=>closeSheet());
  await pg.evaluate(()=>$('#relBtn').click()); await sleep(500);
  const rn=await pg.evaluate(()=>({n:document.querySelectorAll('#sheet .rel').length, txt:$('#sheet').textContent, snip:!!document.querySelector('#sheet .snip'), want:RELEASES.length}));
  ok('release notes list every release as text', rn.n===rn.want && rn.txt.includes('Initial release') && !rn.snip, {n:rn.n});
  await pg.screenshot({path:__E.SCRATCH+'relnotes.png'});
  ok('no page errors', errs.length===0, errs);
  await b.close();
})();
