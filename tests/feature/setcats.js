// Settings: a list of category rows; each opens a page. Suggested books live under "Library and books".
const __E=require('../env');
const { chromium } = require('playwright');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let bad=0; const ok=(n,c,x)=>{ console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?' '+JSON.stringify(x):'')); if(!c) bad++; };
(async()=>{
  const b=await chromium.launch({});
  const ctx=await b.newContext({viewport:{width:390,height:844}, serviceWorkers:'block'}); await ctx.addInitScript(()=>{window.__toozKeepSample=true});
  await ctx.route(/cdnjs/,r=>r.fulfill({path:__E.NM+'jszip/dist/jszip.min.js',contentType:'application/javascript'}));
  await ctx.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('http://localhost:'+(process.env.TOOZ_PORT||8750)+'/'); await sleep(1200);
  await pg.click('#tabs [data-tab=settings]'); await sleep(300);
  ok('6 category rows', await pg.locator('.catrow').count()===6);
  ok('no controls on the list', !(await pg.locator('#idleSeg').isVisible()));
  ok('summary shown', /Idle 5 min/.test(await pg.locator('.catrow[data-cat=reading]').textContent()));
  await pg.screenshot({path:__E.SCRATCH+'setcats_list.png'});
  await pg.click('.catrow[data-cat=look]'); await sleep(450);
  ok('Look page shows themes', await pg.locator('#themeSet').isVisible());
  await pg.screenshot({path:__E.SCRATCH+'setcats_look.png'});
  await pg.evaluate(()=>renderSettings()); await sleep(100);
  ok('re-render keeps page open', await pg.locator('#themeSet').isVisible());
  await pg.click('.catpage[data-cat=look] .catback'); await sleep(450);
  ok('back shows the list', !(await pg.locator('#themeSet').isVisible()) && await pg.locator('.catrow[data-cat=look]').isVisible());
  await pg.evaluate(()=>openSettingsCat('reading')); await sleep(450);
  ok('openSettingsCat works', await pg.locator('#idleSeg').isVisible());
  await pg.click('#tabs [data-tab=library]'); await pg.click('#tabs [data-tab=settings]'); await sleep(300);
  ok('leaving Settings resets to the list', await pg.locator('.catrow[data-cat=reading]').isVisible() && !(await pg.locator('#idleSeg').isVisible()));
  // Suggested books
  await pg.click('.catrow[data-cat=books]'); await sleep(450);
  ok('Suggested books heading', await pg.locator('#sugSet').isVisible());
  ok('Suggested groups', await pg.evaluate(()=>[...document.querySelectorAll('#sugSet .hd b')].map(x=>x.textContent)).then(g=>g.join()==='Bible,Christian Classics,Literary Classics'), 0);
  ok('book in library shows a tick', await pg.evaluate(()=>{ const r=[...document.querySelectorAll('#sugSet .sugrow')].find(x=>x.textContent.includes('Pride and Prejudice')); return !!r.querySelector('.sugin'); }));
  await pg.screenshot({path:__E.SCRATCH+'setcats_books.png'});
  // delete a shelf book, then Add it again from Suggested books
  await pg.evaluate(async()=>{ await Store.del('meta','shelf-gatsby'); LIB=LIB.filter(x=>x.id!=='shelf-gatsby'); renderLibrary(); sugRefresh(); });
  ok('removed book offers Add', await pg.locator('[data-sug=shelf-gatsby]').count()===1);
  await pg.click('[data-sug=shelf-gatsby]'); await sleep(100);
  ok('book is back at once', await pg.evaluate(()=>LIB.some(m=>m.id==='shelf-gatsby')));
  await pg.waitForFunction(()=>{ const m=LIB.find(x=>x.id==='shelf-gatsby'); return m&&!m.pending; },null,{timeout:15000}).catch(()=>{});
  ok('and it downloaded', await pg.evaluate(()=>{ const m=LIB.find(x=>x.id==='shelf-gatsby'); return !!m&&!m.pending&&m.count>1&&!m.dl; }));
  ok('row shows the tick', await pg.locator('[data-sug=shelf-gatsby]').count()===0);
  // Free books sheet: link to Suggested books
  await pg.click('#tabs [data-tab=library]'); await sleep(200); await pg.click('#addBtn'); await sleep(400); await pg.click('#sheet [data-act=free]'); await sleep(600);
  ok('no removed-starter block', !(await pg.locator('#sheet').textContent()).includes('Starter shelf books you removed'));
  await pg.click('#sheet [data-act=sug]'); await sleep(500);
  ok('link opens Suggested books', await pg.locator('#sugSet').isVisible() && await pg.evaluate(()=>$('#sheet').hidden));
  ok('no page errors', errs.length===0, errs);
  await b.close(); process.exit(bad?1:0);
})();
