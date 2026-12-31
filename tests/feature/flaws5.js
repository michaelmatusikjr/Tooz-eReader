// The 10 flaws and improvements A and B from the review of 2026.12.31.3. Numbers in the test names are the review's; run one with
// `node tests/feature/flaws5.js 4`. Tests run at the same time, each in its own phone.
const E=require('../env');
const { chromium } = require('playwright');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ok=(n,c,x)=>console.log((c?'PASS ':'FAIL ')+n+(!c&&x!==undefined?' '+JSON.stringify(x):''));
(async()=>{
  const b=await chromium.launch(), only=process.argv[2], jobs=[];
  const lib={'pdf.worker':'pdfjs-dist/build/pdf.worker.min.js','pdf.min':'pdfjs-dist/build/pdf.min.js',jszip:'jszip/dist/jszip.min.js'};
  const T=(name,f,o={})=>{ if(only && !name.split(' ').includes(only)) return; jobs.push(async()=>{
    const ctx=await b.newContext({viewport:{width:393,height:852}, serviceWorkers:'block', hasTouch:true, isMobile:true, acceptDownloads:true});
    if(o.now) await ctx.clock.install({time:new Date(o.now)});
    await ctx.addInitScript(()=>{ window.__toozKeepSample=true; window.__toozWelcome=true; });
    await ctx.route(/^https?:\/\/(?!localhost)/, r=>{ const u=r.request().url(), k=Object.keys(lib).find(k=>u.includes(k)); if(k) return r.fulfill({path:E.NM+lib[k],contentType:'text/javascript'}); const x=o.web&&o.web[u]; return x? r.fulfill({...x,headers:{'access-control-allow-origin':'*'}}) : r.abort(); });
    const p=await ctx.newPage(); p.errs=[]; p.on('pageerror',e=>p.errs.push(e.message));
    try{ await p.goto('http://localhost:'+(process.env.TOOZ_PORT||8750)+'/'); await sleep(1300);
      await p.evaluate(()=>{ const w=document.querySelector('#welcome .wlx'); if(w) w.click(); const o=openSheet; openSheet=(...a)=>{ o(...a); sheetAt=-1e4; }; closeSheet(); window.nap=ms=>new Promise(r=>setTimeout(r,ms));
        window.mk=(words,title,o={})=>{ const N=words.length, ends=[], blocks=[]; let s=0; for(let k=0;k<N;k++) if(k%56===55||k===N-1){ ends.push(k); blocks.push({t:'p',s,e:k+1}); s=k+1; } return addDoc({title,kind:'text',words,ends,blocks,chapters:[],...o}); }; window.go1=t=>{ const w=t.split(' '); return addDoc({title:'A',kind:'text',words:w,ends:[w.length-1],blocks:[{t:'p',s:0,e:w.length}],chapters:[]}); };
        window.show=d=>d.blocks.map(b=>b.t+(b.d||'')+(b.q?'q':'')+(b.v?'v':'')+': '+d.words.slice(b.s,b.e).join(' ')); window.sheetUp=async()=>{ for(let k=0;k<60&&$('#sheet').hidden;k++) await nap(50); }; window.pick=async a=>{ await sheetUp(); $('#sheet [data-act='+a+']').click(); }; });
      await sleep(200); await f(p,ctx); }catch(e){ ok(name+' ran',false,e.message.split('\n')[0]); }
    ok(name+': no page errors',!p.errs.length,p.errs); await ctx.close(); }); };
  const ev=(p,f,a)=>p.evaluate(f,a);
  const river='The river ran on past the mill and the children played there all day long. '.repeat(3).trim();
  const vary=(n,s=1)=>Array.from({length:n},(_,k)=>['stone','lantern','harbour','miller','quietly','winter','bridge','sparrow','garden','letter','thunder','meadow','candle'][(s=(s*48271+1)%2147483647)%13]).join(' ');

  T('1 archive', async p=>{
    const r=await ev(p,async text=>{ const o={}, W=text.split(' ');
      const at=(t,h)=>joinWords(t,h.s,h.e), back=async(words,how)=>{ const m=await mk(W.slice(),'Letters home'); m.highlights=[{id:'a',s:100,e:112,c:1,at:1,note:'mine'},{id:'b',s:300,e:300,c:2,at:2},{id:'c',s:500,e:520,c:1,at:3}]; m.bookmarks=[{i:400,name:'B',at:1}]; m.pos=450; touch(m); const want=[at(await Store.get('texts',m.id),m.highlights[0]),W[300],W.slice(500,521).join(' '),W[400],W[450]];
        await archiveBook(m,false,{keep:{progress:true,bookmarks:true,highlights:true,notes:true},rating:0,review:''}); const a=ARCH.list()[0]; if(how==='old'){ for(const x of [...a.kept.highlights,...a.kept.bookmarks,a.kept.progress]){ delete x.a; delete x.b; } delete a.kept.progress.q; }
        ARCH_RESTORE=a.id; const n=await mk(words,'Letters home'), t=await Store.get('texts',n.id); return {want, got:[...n.highlights.map(h=>at(t,h)), t.words[n.bookmarks[0].i], t.words[n.pos]], notes:n.highlights.map(h=>h.note||''), left:ARCH.list().length, x:await removeBook(n.id,true)}; };
      const x=Array.from({length:90},(_,k)=>'new'+k);
      o.same=await back(W.slice()); o.ins=await back([...x,...W]); o.mid=await back([...W.slice(0,200),...x,...W.slice(200)]); o.old=await back([...W.slice(0,200),...x,...W.slice(200)],'old');
      o.dash=await back([...W.slice(0,50),'one—two','three—four',...W.slice(50)]); const e=W.slice(); e[106]='changed'; e.splice(510,1); o.edit=await back(e); o.gone=await back([...W.slice(0,95),...x,...W.slice(116)]); return o; }, vary(900));
    for(const k of ['same','ins','mid','dash']) ok('1 '+k+': every place is on its words', JSON.stringify(r[k].got)===JSON.stringify(r[k].want) && !r[k].left, r[k]);
    ok('1 archived by an older version', JSON.stringify(r.old.got.slice(0,4))===JSON.stringify(r.old.want.slice(0,4)), r.old);
    ok('1 a highlight edited inside is still there', r.edit.got[0]===r.edit.want[0].replace(/^((?:\S+ ){6})\S+/,'$1changed') && r.edit.got[2].split(' ').length===20 && r.edit.got[3]===r.edit.want[3], r.edit);
    ok('1 words that are gone are kept in the note', r.gone.notes[0].startsWith('mine\n\nThese words aren’t in the new copy: “'+r.gone.want[0]) && r.gone.got[2]===r.gone.want[2], r.gone);
  });
  T('2 pages load', async p=>{
    const r=await ev(p,river=>{ const P=`<p>${river}</p>`, g=h=>show(extractArticle('<title>T</title>'+h,'https://x.y')).join('|'), o={};
      o.cookie=g(`<body class="tag-cookies"><article class="post category-cookies"><h1>T</h1><div class="cookie-steps">${P}</div>${P}${P}</article><div class="cookie-banner"><p>We use cookies. Accept all?</p></div></body>`);
      o.promo=g(`<body><div class="related-rights newsletter"><h1>T</h1>${P}${P}${P}</div><div class="related-posts"><p>Another story you may like to read next.</p></div></body>`);
      o.form=g(`<body><form id="aspnet">${P}${P}${P}<form></form></form></body>`); o.parts=g(`<body>${`<div class="newsletter-block">${P}</div>`.repeat(4)}</body>`);
      o.junk=g(`<body><article>${P}${P}${P}<div class="newsletter-signup"><p>Get our letter every day.</p></div><section class="post-related"><p>Read this too.</p></section><form><p>Sign up here.</p></form></article><div class="comments"><h1>Comments</h1>${'<p>I liked it.</p>'}</div></body>`);
      o.word=g(`<body><article>${P}${P}<p class="correlated">The two are related.</p></article></body>`); return o; }, river);
    const n=s=>s.split('The river ran on').length-1;
    ok('2 cookie page', n(r.cookie)===9 && !/Accept/.test(r.cookie), r.cookie); ok('2 article in a box with such a name', n(r.promo)===9 && !/may like/.test(r.promo), r.promo);
    ok('2 page in a form', n(r.form)===9, r.form); ok('2 page made of such boxes', n(r.parts)===12, r.parts); ok('2 the small ones still go', n(r.junk)===9 && r.junk.split('|').length===3, r.junk); ok('2 part of another word', /are related/.test(r.word), r.word);
  });
  T('3 page text', async p=>{
    const r=await ev(p,river=>{ const P=`<p>${river}</p>`.repeat(3), g=x=>show(extractArticle('<title>T</title><body><article>'+P+x+'</article></body>','https://x.y')).slice(3);
      return { heads:g('<h5>Small</h5><h6>Smaller</h6>'), box:g('<div>Plain <b>box</b> text.</div><div>Before<p>Inside.</p>after</div><div><a href=/x>Another story</a></div><div>Share</div>'), cap:g('<figure><img src=a.png><figcaption>The mill in 1914.</figcaption></figure><address>4 Mill Lane</address>'),
        cell:g('<table><tr><td>Warning: hot.</td></tr></table>'), poem:g('<p>Tyger Tyger,<br>burning bright<br><br>In the\nforests</p>'), quote:g('<blockquote><p>One.</p><p>Two.</p></blockquote><blockquote>Three.</blockquote>'), pre:g('<pre>a = 1\nb = 2</pre>'), li:g('<ul><li>One<br>line</li></ul>'), hid:g('<p style="display:none">Hidden.</p><!-- c --><span class="sr-only">Hidden too.</span>'), dl:g('<dl><dt>Term</dt><dd>Meaning<p>More.</p></dd></dl>') }; }, river);
    ok('3 small headings', r.heads.join('|')==='h6: Small|h6: Smaller', r.heads); ok('3 text in a plain box, without links and buttons', r.box.join('|')==='p: Plain box text.|p: Before|p: Inside.|p: after', r.box);
    ok('3 captions and addresses', r.cap.join('|')==='p: The mill in 1914.|p: 4 Mill Lane', r.cap); ok('3 a boxed text in a table', r.cell.join('|')==='p: Warning: hot.', r.cell);
    ok('3 lines of a poem', r.poem.join('|')==='pv: Tyger Tyger,|pv: burning bright|p: In the forests', r.poem); ok('3 paragraphs of a quote', r.quote.join('|')==='pq: One.|pq: Two.|pq: Three.', r.quote);
    ok('3 lines of code', r.pre.join('|')==='pre: a = 1|pre: b = 2', r.pre); ok('3 a list line stays one', r.li.join('|')==='li: One line', r.li); ok('3 hidden text stays out', !r.hid.length, r.hid); ok('3 definitions', r.dl.join('|')==='p: Term|p: Meaning|p: More.', r.dl);
  });
  const txt='CHAPTER I\n\nIt began in the rain that day.\n\nCHAPTER II\n\nIt went on after that.\n';
  T('3b txt link', async p=>{
    const r=await ev(p,async()=>{ const m=await loadLink('https://books.test/My%20Tale.txt'), n=await loadLink('https://books.test/notes.md'); return [m&&m.title,m&&m.chapters.map(c=>c.t),n&&n.chapters.length]; });
    ok('3b a .txt or .md link is read like the file', r[0]==='My Tale' && r[1].join()==='CHAPTER I,CHAPTER II' && r[2]===1, r);
  },{web:{'https://books.test/My%20Tale.txt':{contentType:'text/plain',body:txt},'https://books.test/notes.md':{contentType:'text/plain',body:'# Notes\n\nSome *text* here.'}}});
  /* PDFs are printed by the test's own browser: a running title, page numbers, three chapters */
  const mkPdf=async o=>{ const q=await (await b.newContext()).newPage(), S=['The river ran on past the old stone mill and the children played there all day long.','Nobody in the village could say how long the well-known mill had stood beside the water.','Every evening the miller counted his sacks and wrote the number in a small brown book.'];
    let h='<style>body{font:16px/1.5 Georgia}h1{break-before:page}p{text-align:justify}</style>'; for(let c=1;c<=(o.ch||3);c++){ h+=`<h1>Chapter ${c}: The Mill</h1>`; for(let k=0;k<(o.n||22);k++) h+='<p>'+Array.from({length:4+k%3},(_,i)=>S[(k+i)%3]).join(' ')+'</p>'; }
    await q.setContent(h+(o.end||'')); const f=await q.pdf({format:'Letter', outline:!!o.outline, tagged:!!o.outline, displayHeaderFooter:true, headerTemplate:'<div style="font-size:10px;margin-left:80px">The Miller of Dee</div>', footerTemplate:'<div style="font-size:10px;margin-left:300px"><span class="pageNumber"></span></div>', margin:{top:'90px',bottom:'90px',left:'80px',right:'80px'}}); return {b64:f.toString('base64'), S}; };
  const readPdf=(p,a)=>ev(p,async({b64,S})=>{ const d=await parseFile(new File([Uint8Array.from(atob(b64),c=>c.charCodeAt(0))],'t.pdf')), t=d.words.join(' '), par=[]; let s=0; for(const e of d.ends){ par.push(d.words.slice(s,e+1).join(' ')); s=e+1; }
    d.title='P'+Math.random(); const m=await addDoc(d); return {ch:d.chapters, at:d.chapters.map(c=>d.words.slice(c.i,c.i+4).join(' ')), head:t.split('Miller of Dee').length-1, bad:par.filter(x=>!/^Chapter/.test(x) && !S.some(y=>x.startsWith(y))||!/[.!]$|Mill$/.test(x)).map(x=>x.slice(0,60)+'…'+x.slice(-30)), wk:[t.split('well-known').length-1,t.split('wellknown').length-1], nums:(t.match(/ \d+ /g)||[]).length, par:par.length, id:m.id, n:d.words.length}; }, a).catch(e=>({err:e.message}));
  T('4 pdf', async p=>{
    await ev(p,()=>{ });
    const r=await readPdf(p, await mkPdf({end:'<p style="break-before:page">He is self-</p>'}));
    ok('4 running titles and page numbers are out', r.head===0 && r.nums===0, r); ok('4 sentences run on over the page', r.bad && r.bad.length<=1, r.bad); ok('4 well-known keeps its hyphen', r.wk && r.wk[0]>10 && r.wk[1]===0, r.wk); ok('4 without an outline, pages stay in Contents', r.ch && r.ch[1].t==='Page 2', r.ch);
    const s=await ev(p,async id=>{ await openDoc(id); await nap(400); return R.SEC.length; }, r.id); ok('4 a PDF page doesn’t start a new page', s<4, s);
    const two=await readPdf(p, await mkPdf({ch:2,n:3})); ok('4 a two-page PDF: numbers go', two.nums===0 && two.n>200, two);
  });
  T('4b page edges', async p=>{
    const r=await ev(p,()=>{ const L=(t,y,h=12)=>({t,y,x:80,r:300,n:t.length,h}), body=(p,n=36)=>Array.from({length:n},(_,k)=>L('Body '+p+' '+k,700-k*17)), left=(n,f)=>{ const P=Array.from({length:n},(_,p)=>({view:[0,0,612,792],lines:f(p+1)})); pdfFurniture(P,12); return P.map(q=>q.lines.filter(l=>!l.drop).length); };
      return { cont:left(6,p=>p%2?[L('(CONTINUED)',717),...body(p)]:[L('Prose '+p,717),...body(p)]), day:left(5,p=>[L('Day '+p,740),...body(p)]), heads:left(6,p=>[L(p%2?'THE MILLER '+p:p<4?'Rain':'Sun',750),...body(p),L(String(p+10),40)]), plain:left(4,p=>body(p,38)) }; });
    ok('4b the first line of the text stays', r.cont.filter((x,k)=>k%2).every(x=>x===37), r); ok('4b "Day 1", "Day 2" at the top of pages stay', r.day.every(x=>x===37), r); ok('4b running titles and numbers still go', r.heads.every(x=>x===36) && r.plain.every(x=>x===38), r);
  });
  T('A outline', async p=>{
    await ev(p,()=>{ });
    const r=await readPdf(p, await mkPdf({outline:true})); ok('A the PDF’s own chapters', r.ch && r.ch.map(c=>c.t).join('|')==='Chapter 1: The Mill|Chapter 2: The Mill|Chapter 3: The Mill' && r.at.every((x,k)=>x==='Chapter '+(k+1)+': The Mill'), r);
    const o=await ev(p,async id=>{ S.mode='pages'; await openDoc(id); await nap(500); return R.blocks.filter(b=>b.t==='h2').length; }, r.id); ok('A chapter titles look like titles', o===3, o);
  });
  T('5 abbreviations', async p=>{
    const r=await ev(p,async()=>{ const t='Mr. Holmes met Dr. Watson on St. James Street. The U.S. Senate sat on Jan. 5 at 3 p.m. It was cold. He held a Ph.D. in law, i.e. a paper. C. S. Lewis went in. Then he left the U.S. The end. So do I. Nobody moved, etc. Gov. Lane spoke. The room is 9 ft. wide. See No. 7 now. I said no. We left. "Is it Mr.?" she asked.', W=t.split(' '), m=await go1(t); await openDoc(m.id);
      const e=[]; for(let k=0;k<R.n;k++) if(isSentEnd(k)) e.push(W[k]+' '+(W[k+1]||'')); const base=60000/S.wpm; S.ramp=false; const d=[]; for(let i=0;i<3;i++) d.push(Math.round(delayFor(i,i+1)/base*10)/10);
      const sp=[]; for(let i=0;i<R.n;){ const c=speechChunk(i,40,1); if(c.j<=c.i) break; sp.push(W[c.j-1]); i=c.j; } return {e, d, sent:sentenceAt(1).text, sp}; });
    ok('5 sentences end where they end', r.e.join('|')==='Street. The|p.m. It|cold. He|paper. C.|in. Then|U.S. The|end. So|I. Nobody|etc. Gov.|spoke. The|wide. See|now. I|no. We|left. "Is|Mr.?" she|asked. ', r.e);
    ok('5 Speed doesn’t stop at Mr.', r.d[0]<1.5, r.d); ok('5 a saved word keeps its sentence', r.sent==='Mr. Holmes met Dr. Watson on St. James Street.', r.sent); ok('5 read aloud doesn’t stop at U.S.', !r.sp.some(x=>/^(Jan\.|Gov\.|Ph\.D\.|ft\.|Mr\.)$/.test(x)) && r.sp.filter(x=>x==='U.S.').length===1, r.sp);
  });
  T('6 overnight', async p=>{
    await ev(p,()=>{ S.goalMins=10; LS.set('stats',{[dayKey()]:{ms:12*60000,words:3000,goal:10}}); showView('stats'); }); const a=await p.locator('#statsBody').innerText(); await p.clock.fastForward(10*3600e3); await sleep(300);
    const c=await p.locator('#statsBody').innerText(); ok('6 a new day starts at 0', /12 of 10 minutes today/.test(a) && /0 of 10 minutes today/.test(c) && !/12 of 10/.test(c), c.slice(0,120));
  },{now:'2026-12-20T20:00:00'});
  T('7 finished date', async p=>{
    const r=await ev(p,async()=>{ const m=await mk(Array(60).fill('word'),'F'), o=[]; m.finished=true; m.finishedAt=+new Date(2026,10,3,12); touch(m); archiveSheet(m.id,true); o.push($('#sheet .note').textContent); m.finishedAt=Date.now(); archiveSheet(m.id,true); o.push($('#sheet .note').textContent); return o; });
    ok('7 the real day', /finished on Nov 3, 2026\./.test(r[0]) && /finished today\./.test(r[1]), r);
  });
  T('8 page numbers', async p=>{
    const r=await ev(p,async()=>{ const W=[], blocks=[], ends=[]; let s=0; for(let k=0;k<260;k++){ const n=k%5===0?3:20+(k*37)%90; for(let q=0;q<n;q++) W.push(q%7? 'river' : 'extraordinarily'); blocks.push({t:k%5===0?'h2':'p',s,e:W.length}); ends.push(W.length-1); s=W.length; }
      const m=await addDoc({title:'P',kind:'text',words:W,ends,blocks,chapters:[]}); S.mode='pages'; await openDoc(m.id); for(let k=0;k<80&&!R.SEC.every((x,q)=>PC.starts[q]);k++) await nap(100); const bad=[]; let same=0;
      const at=Array.from({length:40},(_,k)=>Math.floor(k*R.n/40)+3), before=at.map(placeLabel); for(let k=0;k<at.length;k++){ await goTo(at[k]); await nap(30); const b='Page '+bookPages().page; if(before[k]!==b||placeLabel(at[k])!==b) bad.push([at[k],before[k],placeLabel(at[k]),b]); } return {bad, secs:R.SEC.length, total:bookPages().total}; });
    ok('8 the list and the page agree', !r.bad.length && r.total>30 && r.secs>1, r);
  });
  T('9 cards', async p=>{ const r=await ev(p,async()=>{ await mk(Array(60).fill('w'),'Emma'); for(const m of LIB) if(m.title!=='Emma') m.title='Zz'; LIB=LIB.filter(m=>m.title==='Emma'); showView('library'); renderLibrary(); await nap(100); return $('#docList').getBoundingClientRect().width; }); ok('9 full width', r===361, r); });
  T('10 names', async p=>{ const r=await ev(p,()=>['Les Misérables','Война и мир','What? A/B: “C”','???','...x'].map(t=>fileName(t,'Book',50)));
    ok('10 letters stay', r.join('|')==='Les Misérables|Война и мир|What A B “C”|Book|x', r); });
  T('B2 next issue', async p=>{
    const r=await ev(p,async([a,b])=>{ const o={}; await mk(a.split(' '),'Weekly Letter'); const q=mk(b.split(' '),'Weekly Letter'); await sheetUp(); o.swap=!!$('#sheet [data-act=swap]'); $('#sheet [data-act=add]').click(); await q; o.n=LIB.filter(m=>m.title==='Weekly Letter').length; o.url=[linkedText('<p>x</p>','https://x.y/caf%E9.html'),linkedText('Hello there.','https://x.y/100%_sure.txt').title]; return o; },[vary(300,5),vary(300,77)]);
    ok('B2 a different text with the same title isn’t offered as a replacement', !r.swap && r.n===2, r); ok('3 a link with an odd character still loads', r.url[0]===null && r.url[1]==='100%_sure', r.url);
  });
  T('B replace', async p=>{
    const r=await ev(p,async text=>{ const o={}, W=text.split(' '), m=await mk(W,'Letters',{source:'https://x.y/a'}); m.highlights=[{id:'a',s:100,e:112,c:1,at:1,note:'mine'}]; m.pos=450; m.tags=['Mine']; touch(m); WORDS.unshift({id:'w',word:W[200],docId:m.id,pos:200,sentence:'',docTitle:'Letters',at:1});
      const N=[...Array.from({length:300},(_,k)=>'new'+k),...W], n0=LIB.length, go=(title,words,act)=>{ const q=mk(words,title,{source:'https://x.y/a'}).catch(e=>e.message); return pick(act).then(()=>q); };
      const n=await go('Letters, revised',N,'swap'), t=await Store.get('texts',m.id); o.one=n===m && LIB.length===n0; o.hl=t.words.slice(m.highlights[0].s,m.highlights[0].e+1).join(' ')===W.slice(100,113).join(' ')&&m.highlights[0].note; o.pos=t.words[m.pos]===W[450]; o.word=t.words[WORDS[0].pos]===W[200]; o.meta=[m.title,m.tags.join(),m.count===N.length]; await nap(200); o.toast=$('#toastMsg').textContent;
      await openDoc(m.id); o.opens=R.n===N.length && R.pos===m.pos; await closeReader(true);
      const q=mk(N.slice(),'Letters',{source:'https://x.y/a'}).catch(e=>e.message); await sheetUp(); o.sameAsk=!$('#sheet [data-act=swap]'); $('#sheet [data-act=add]').click(); await q; o.second=LIB.length===n0+1;
      const u=await Promise.race([mk(Array.from({length:500},(_,k)=>'other'+k),'Letters'),nap(1500)]); o.other=!!u; return o; }, vary(900,4));
    ok('B the new copy takes the old one’s place', r.one && r.hl==='mine' && r.pos && r.word && r.meta.join()==='Letters,Mine,true' && r.opens, r); ok('B it says so', /is replaced/.test(r.toast), r.toast); ok('B the very same copy isn’t offered', r.sameAsk && r.second, r); ok('B another text with the same title isn’t asked about', r.other, r);
  });
  while(jobs.length) await Promise.all(jobs.splice(0,4).map(j=>j()));
  await b.close();
})();
