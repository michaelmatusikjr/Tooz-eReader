<script>
'use strict';
/* ---------- icons ---------- */
/*@@OLD:313-334@@*/
  pencil: I('<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>'),
  trash: I('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  search: I('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
  toc: I('<path d="M4 6h16M4 12h10M4 18h13"/>'),
  speaker: I('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'),
  voice: I('<circle cx="9" cy="8" r="3.5"/><path d="M3 20c.6-3.6 3-5.5 6-5.5s5.4 1.9 6 5.5"/><path d="M17 6.5a4 4 0 0 1 0 5M19.5 4.5a7 7 0 0 1 0 9"/>'),
  autoscroll: I('<path d="M12 4v13"/><path d="M7 12l5 5 5-5"/><path d="M6 20h12"/>'),
  stop: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect fill="currentColor" x="6.5" y="6.5" width="11" height="11" rx="2"/></svg>`,
  note: I('<path d="M5 4h14v12l-5 4H5z"/><path d="M14 20v-4h5"/>'),
  hl: I('<path d="M4 20h7"/><path d="M14.5 4.5l5 5L10 19l-5 1 1-5z"/>'),
  archive: I('<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10h14V9M10 13h4"/>'),
  sort: I('<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>'),
  filter: I('<path d="M3 5h18l-7 8v6l-4 2v-8z"/>'),
  link: I('<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>')
};

/* ---------- utilities ---------- */
/*@@OLD:338-364@@*/

/* reading themes. The shipped ones keep their exact page colours until edited; the user's list is S.themes
   (up to 5 of {id,label,bg,ink,accent}); everything else (dark, muted, line, link, app chrome) is derived from those. */
const SHIPPED = {
  white:{label:'White', bg:'#FFFFFF', ink:'#1B1B1B', muted:'#6E6E73', line:'#E3E3E6', link:'#2456C7', accent:'#2244B5'},
  paper:{label:'Paper', bg:'#F8F5EE', ink:'#262320', muted:'#77716A', line:'#E6E0D3', link:'#2F5BB8', accent:'#2244B5'},
  sepia:{label:'Sepia', bg:'#F1E4C9', ink:'#3D2E1E', muted:'#7C6851', line:'#DECDAA', link:'#8A4B12', accent:'#2244B5'},
  gray:{label:'Gray', bg:'#4B4C50', ink:'#EDEDED', muted:'#B9B9BE', line:'#606166', link:'#A8C2FF', accent:'#8AA4FF'},
  dark:{label:'Dark', bg:'#16181C', ink:'#D8DBE0', muted:'#8C929C', line:'#2A2E35', link:'#8AA4FF', accent:'#8AA4FF'},
  black:{label:'Black', bg:'#000000', ink:'#C8C8C8', muted:'#7D7D7D', line:'#1E1E1E', link:'#7C97F2', accent:'#8AA4FF'},
  wild:{label:'Wild and crazy', bg:'#2B0A3D', ink:'#FFE94D', muted:'#C9A6E8', line:'#4D1A6B', link:'#FF4FD8', accent:'#00E5C7'}
};
const MAX_THEMES=6, HEX6=/^#[0-9a-f]{6}$/i;
function defaultThemes(gray){ return ['white',gray?'gray':'paper','sepia','dark','black','wild'].map(id=>{ const t=SHIPPED[id]; return {id, label:t.label, bg:t.bg, ink:t.ink, accent:t.accent}; }); }
function normThemes(){
  let a=Array.isArray(S.themes)?S.themes.filter(t=>t&&typeof t.id==='string'&&t.id&&typeof t.label==='string'&&HEX6.test(t.bg)&&HEX6.test(t.ink)&&HEX6.test(t.accent)).map(t=>({id:t.id,label:t.label,bg:t.bg,ink:t.ink,accent:t.accent})):[];
  a=a.filter((t,i)=>a.findIndex(u=>u.id===t.id)===i).slice(0,MAX_THEMES);
  if(a.length && !S.wildAdded && a.length<MAX_THEMES && !a.some(t=>t.id==='wild')){ const w=SHIPPED.wild; a.push({id:'wild',label:w.label,bg:w.bg,ink:w.ink,accent:w.accent}); }   /* existing installs get the sixth theme once */
  S.wildAdded=true;
  S.themes=a.length?a:defaultThemes(false);
  const has=id=>S.themes.some(t=>t.id===id);
  if(S.theme!=='auto' && !has(S.theme)) S.theme=S.themes[0].id;
  if(!has(S.nightTheme)) S.nightTheme=S.themes[0].id;
  if(!has(S.themeLight)) S.themeLight=(S.themes.find(t=>!isDarkHex(t.bg))||S.themes[0]).id;
  if(!has(S.themeDark)) S.themeDark=(S.themes.find(t=>isDarkHex(t.bg))||S.themes[0]).id;
}
const hexRGB=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const rgbHex=c=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('').toUpperCase();
const mixHex=(a,b,p)=>{ const x=hexRGB(a), y=hexRGB(b); return rgbHex(x.map((v,i)=>v+(y[i]-v)*p)); };
function lumHex(h){ const c=hexRGB(h).map(v=>{ v/=255; return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4); }); return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]; }
const contrastHex=(a,b)=>{ const x=lumHex(a), y=lumHex(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); };
const isDarkHex=h=>lumHex(h)<0.18;
/* a theme item → everything the app paints with */
function resolveTheme(t){
  const sh=SHIPPED[t.id], same=!!sh && sh.bg.toLowerCase()===t.bg.toLowerCase() && sh.ink.toLowerCase()===t.ink.toLowerCase();
  const dark=isDarkHex(t.bg);
  return {id:t.id, label:t.label, bg:t.bg, ink:t.ink, accent:t.accent, dark,
    muted: same?sh.muted:mixHex(t.ink,t.bg,.42), line: same?sh.line:mixHex(t.bg,t.ink,.14),
    link: same&&sh.accent.toLowerCase()===t.accent.toLowerCase()?sh.link:t.accent};
}
function themeById(id){ const t=S.themes.find(x=>x.id===id); return t?resolveTheme(t):null; }
/* app chrome tokens from a resolved theme */
function chromeTokens(T){
  const surface=T.bg, paper=T.dark?mixHex(T.bg,'#000000',.3):mixHex(T.bg,T.ink,.07), raise=T.dark?mixHex(T.bg,T.ink,.06):mixHex(T.bg,T.ink,.035);
  return {'--surface':surface,'--paper':paper,'--raise':raise,'--ink':T.ink,'--muted':T.muted,'--line':mixHex(T.bg,T.ink,T.dark?.18:.15),
    '--accent':T.accent,'--accent-soft':mixHex(surface,T.accent,T.dark?.26:.14),
    '--accent-ink':contrastHex(T.accent,'#FFFFFF')>=contrastHex(T.accent,'#0E1217')?'#FFFFFF':'#0E1217'};
}

/* ---------- settings (one set, used everywhere) ---------- */
const DEFAULTS = {
  v:2, mode:'pages',
  theme:'auto', themes:null, nightAuto:false, nightFrom:'21:00', nightTo:'07:00', nightTheme:'dark', themeLight:'', themeDark:'', wildAdded:false, dim:0, warmth:0,
  font:'original', size:19, lineH:1.55, margin:'normal', para:'indent', justify:true, hyphen:true, boldText:false, wordStart:false,
  turn:'slide', tapZones:'edges', twoCol:true, focus:true,
  autoScroll:false, scrollWpm:220, asRamp:true, asPauses:true,
  wpm:350, multi:false, charBudget:14, ramp:true, rampSecs:6, commaPause:1.6, sentPause:2.3, paraPause:3.0, longWord:true, autoRewind:3, speedSize:44, focusColor:'#E0303F', context:true,
  speedFont:'same', adaptive:false, ttsRate:1, ttsVoice:'', ttsEngine:'natural', pipVoice:'en_US-lessac-medium', ttsWpm:0, info:0, measuredWpm:0, goalLegacy:-1, goalMins:0, linkService:'', idleMins:5, yearGoal:0, nightNow:null
};
const S = (()=>{
  const saved=LS.get('settings',{})||{};
  if(!saved.v){ /* settings from the speed-reader version */
    if(saved.fontSize) saved.speedSize=saved.fontSize;
    if(saved.font) saved.speedFont=saved.font; /* keep the font chosen for speed reading */
    delete saved.fontSize; delete saved.font;
    saved.theme = saved.theme==='light'?'white' : saved.theme==='dark'?'dark' : 'auto';
    saved.v=2;
  }
  /* the user's theme list (first run: the five shipped ones; a saved Gray or night-Gray keeps Gray in Paper's place) */
  if(!Array.isArray(saved.themes)){ const g=(saved.theme==='gray'||saved.nightTheme==='gray') && saved.theme!=='paper' && saved.nightTheme!=='paper'; saved.themes=defaultThemes(g); if(!g && (saved.theme==='gray'||saved.nightTheme==='gray')) saved.themes[4]=defaultThemes(true)[1];   /* Paper in use too: Gray takes Black's place */ }
  return Object.assign({}, DEFAULTS, saved);
})();
normThemes();
if(!(S.goalLegacy>=0)) S.goalLegacy=S.goalMins||0;   /* days from before each day kept its own goal were judged by the goal in force then */
const saveSettings=()=>LS.set('settings',S);
const FONTS = {
  original:{label:'Original', css:null, note:'Book’s own'},
  literata:{label:'Literata', css:'"Literata",Georgia,serif', note:'Book serif'},
  newyork:{label:'New York', css:'ui-serif,"New York","Iowan Old Style",Georgia,serif', note:'Apple serif'},
  iowan:{label:'Iowan', css:'"Iowan Old Style","Iowan",Palatino,Georgia,serif', note:'Classic'},
  charter:{label:'Charter', css:'Charter,"Bitstream Charter","Charis SIL",Georgia,serif', note:'Crisp serif'},
  palatino:{label:'Palatino', css:'Palatino,"Palatino Linotype","Book Antiqua",Georgia,serif', note:'Elegant'},
  georgia:{label:'Georgia', css:'Georgia,serif', note:'Screen serif'},
  system:{label:'San Francisco', css:'-apple-system,BlinkMacSystemFont,system-ui,sans-serif', note:'iPhone sans'},
  atkinson:{label:'Atkinson', css:'"Atkinson Hyperlegible",-apple-system,system-ui,sans-serif', note:'High legibility'},
  lexend:{label:'Lexend', css:'"Lexend",-apple-system,system-ui,sans-serif', note:'Dyslexia-friendly'},
  opendyslexic:{label:'OpenDyslexic', css:'"OpenDyslexic","Lexend",-apple-system,system-ui,sans-serif', note:'Dyslexia font'}
};
const COLORS = [['Red','#E0303F'],['Amber','#E39B12'],['Teal','#139E9A'],['Blue','#3478F6'],['Violet','#8E5BE8'],['Pink','#E0479E']];
const HL_LIGHT=['#FFE58A','#C4EDB5','#C5E1FF','#FFC9DF'], HL_DARK=['rgba(255,214,64,.42)','rgba(110,200,90,.38)','rgba(90,160,255,.40)','rgba(255,110,170,.40)'];
/* margins grow with the screen: [smallest in px, share of the reading width] */
const MARGINS={narrow:[12,0.03], normal:[22,0.065], wide:[44,0.13]};
function marginPx(W){ const m=MARGINS[S.margin]||MARGINS.normal; if(!W){ const rb=document.getElementById('rBody'); W=(rb&&rb.clientWidth)||window.innerWidth||390; } return Math.round(Math.max(m[0], W*m[1])); }
function isNightNow(){
  const m=(s)=>{ const [h,mm]=String(s||'0:0').split(':').map(Number); return (h||0)*60+(mm||0); };
  const d=new Date(), c=d.getHours()*60+d.getMinutes(), a=m(S.nightFrom), b=m(S.nightTo);
  return a===b ? false : a<b ? (c>=a && c<b) : (c>=a || c<b);
}
/* the theme in force: at night the night theme, unless another was tapped tonight (S.nightNow, until the night is over) */
function pickedTheme(){ const n=S.nightNow; return !(S.nightAuto && isNightNow())? S.theme : n && Date.now()<n.until && (n.id==='auto' || S.themes.some(t=>t.id===n.id))? n.id : S.nightTheme; }
function pickTheme(id){
  if(!(S.nightAuto && isNightNow())){ S.theme=id; S.nightNow=null; return; }
  const [h,m]=String(S.nightTo).split(':').map(Number), e=new Date(); e.setHours(h||0,m||0,0,0); if(e<=Date.now()) e.setDate(e.getDate()+1);
  S.nightNow= id===S.nightTheme? null : {id, until:+e};
}
function effectiveTheme(){
  let t=pickedTheme();
  if(t==='auto'){ let dark=false; try{ dark=matchMedia('(prefers-color-scheme: dark)').matches; }catch(e){} t=dark?S.themeDark:S.themeLight; }
  return S.themes.some(x=>x.id===t)?t:S.themes[0].id;
}
function fontCSS(){
  const f=FONTS[S.font]||FONTS.original;
  if(f.css) return f.css;
  return (typeof R!=='undefined' && R.bookFamily ? `"${R.bookFamily}",` : '')+'"Literata",Georgia,serif';
}
function applyLook(){
  const r=document.documentElement, st=r.style, T=themeById(effectiveTheme());
  r.setAttribute('data-theme', T.dark?'dark':'light');
  const ch=chromeTokens(T); for(const k in ch) st.setProperty(k,ch[k]);
  st.setProperty('--page-bg',T.bg); st.setProperty('--page-ink',T.ink); st.setProperty('--page-muted',T.muted); st.setProperty('--page-line',T.line); st.setProperty('--page-link',T.link);
  (T.dark?HL_DARK:HL_LIGHT).forEach((c,k)=>st.setProperty('--hl'+(k+1),c));
  st.setProperty('--hl-ink', T.dark?'#F4F4F4':'#1B1B1B');
  st.setProperty('--tts', T.dark?'rgba(255,200,40,.55)':'#FFD54A');
  st.setProperty('--focus', S.focusColor);
  const fc=fontCSS(); st.setProperty('--bfont', fc);
  const sf=FONTS[S.speedFont]; st.setProperty('--rfont', S.speedFont==='same'||!sf ? fc : (sf.css||fc)); st.setProperty('--rsize', S.speedSize+'px');
  st.setProperty('--bsize', S.size+'px'); st.setProperty('--blh', S.lineH);
  st.setProperty('--mx', marginPx()+'px');
  st.setProperty('--pind', S.para!=='spaced'?'1.4em':'0'); st.setProperty('--pgap', S.para==='indent'?'0':'.8em');
  st.setProperty('--balign', S.justify?'justify':'left'); st.setProperty('--hyph', S.hyphen?'auto':'manual');
  st.setProperty('--bw', S.boldText?'600':'400'); st.setProperty('--bwb', S.boldText?'800':'700');
  const sh=$('#shade'); const d=S.dim/100*0.65, w=S.warmth/100*0.32;
  if(sh){ sh.style.display=(d>0||w>0)?'block':'none'; sh.style.background=`linear-gradient(rgba(0,0,0,${d}),rgba(0,0,0,${d})),rgba(255,140,40,${w})`; sh.style.mixBlendMode='multiply'; }
  const tc=$('#themeColor'); if(tc) tc.setAttribute('content', (typeof R!=='undefined'&&R.meta&&!$('#v-reader').hidden)?T.bg:ch['--paper']);
}

/* ---------- text model ----------
   A book is a list of words. Formatting rides alongside, indexed by word:
   blocks [{s,e,t,q}] (paragraph types), wf[] per-word flags, notes [[refWord,targetWord]],
   breaks [word] (scene breaks), secs [word] (chapter file starts). */
const F_I=1, F_B=2, F_C=4, F_P=8, F_S=16, F_U=32, F_N=64, F_GLUE=128;
/*@@OLD:382-385@@*/
function fromParagraphs(paras){
  const words=[], ends=[], chapters=[], blocks=[];
  for(const p of paras){
    const ws=splitWords(p.text); if(!ws.length) continue;
    const s=words.length;
    if(p.heading) chapters.push({t:p.text.trim().slice(0,100), i:s, d:p.level||0});
    pushAll(words,ws); ends.push(words.length-1);
    const b={s, e:words.length, t: p.heading?'h'+Math.min(6,(p.level||0)+2) : (p.type||'p')}; if(p.quote) b.q=1;
    blocks.push(b);
  }
  return {words, ends, chapters, blocks};
}
/* chapter lines in plain text ("CHAPTER I", "Part Two: The Sea", "Chapter 3" with its title on the next line). A line only
   counts if it says nothing else, and only when the text has two or more. A printed contents list (chapter lines with no
   text between them) is left as text. */
const CH_NUM='(?:[IVXLCDM]+|\\d{1,3}|(?:the )?(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|(?:thir|four|fif|six|seven|eigh|nine)teen|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|last))';
const CH_RANK={volume:0,book:1,part:1,act:1,chapter:2,canto:2,letter:2,scene:3};
const CH_LINE=new RegExp('^(volume|book|part|act|chapter|canto|letter|scene) ('+CH_NUM+')(?:([.:]|\\s*[—–-])(?:\\s+(\\S.*))?|\\s+(\\S.*))?$','i');
const CH_SOLO=/^(?:prologue|epilogue|preface|introduction|foreword|afterword|conclusion)[.:]?$/i;
function chapterLine(l){
  l=l.replace(/\s+/g,' ').trim(); if(!l || l.length>90 || !/^\p{Lu}/u.test(l)) return null;
  if(CH_SOLO.test(l)) return {rank:2, key:l.toLowerCase().replace(/\W/g,''), solo:true};
  const m=CH_LINE.exec(l); if(!m || (/^[ivxlcdm]+$/i.test(m[2]) && m[2]!==m[2].toUpperCase())) return null;
  const t=m[4]||m[5]; if(m[5] && (!/^[\p{Lu}\p{N}“"‘']/u.test(t) || /[.,;:]$/.test(t))) return null;   /* "Part one of the plan", "Book I Read last year." */
  return {rank:CH_RANK[m[1].toLowerCase()], key:(m[1]+' '+m[2]).toLowerCase(), bare:!t};
}
/* paras: [{text, lines}] → the same, with the chapter lines made headings; null when there are none */
function findChapters(paras){
  const out=[];
  for(const p of paras){
    const ls=(p.lines||[p.text]).map(x=>x.trim()).filter(Boolean), c=ls.length? chapterLine(ls[0]) : null;
    if(!c || ls.slice(1).some(chapterLine)){ out.push(p); continue; }
    if(ls.length===1){ out.push({...p, ch:c}); continue; }
    /* the title on the line below, or the text starting right below */
    const rest=ls.slice(1), title=c.bare && rest.length<=2 && rest.join(' ').length<=80 && !/[,;.]$/.test(rest[rest.length-1]) && /^[\p{Lu}\p{N}“"‘']/u.test(rest[0]);
    if(title) out.push({text:ls.join(' '), ch:c}); else { out.push({text:ls[0], ch:c}); out.push({text:rest.join(' ')}); }
  }
  for(let a=0;a<out.length;a++){ if(!out[a].ch) continue; let b=a; while(b+1<out.length && out[b+1].ch) b++;
    const run=out.slice(a,b+1), up=(L)=>L.every((x,k)=>!k || x.ch.rank>L[k-1].ch.rank || L[k-1].ch.solo);
    if(run.length>1 && !up(run)){ let from=run.length; while(from>0 && run.findIndex(x=>x.ch.key===run[from-1].ch.key)<from-1) from--;   /* the real first chapter right after the list */
      const tail=run.slice(from); run.forEach((x,k)=>{ if(k<from || !up(tail)) delete x.ch; }); }
    a=b; }
  const hs=out.filter(x=>x.ch); if(hs.filter(x=>!x.ch.solo).length<2) return null;
  const ranks=[...new Set(hs.map(x=>x.ch.rank))].sort();
  return out.map(x=>x.ch? {text:x.text, heading:true, level:ranks.indexOf(x.ch.rank)} : x);
}
function fromPlainText(text){
  text=text.replace(/\r\n?/g,'\n').replace(/\u00a0/g,' ');
  const blocks = /\n[ \t]*\n/.test(text) ? text.split(/\n[ \t]*\n+/) : text.split(/\n/);
  const paras=[]; let marked=false;
  for(const b of blocks){
    let acc=[]; const put=()=>{ if(acc.length) paras.push({text:acc.join(' '), lines:acc}); acc=[]; };
    for(const line of b.split('\n')){
      const m=line.match(/^\s{0,3}(#{1,6})\s+(.*)$/);
      if(m){ put(); marked=true; paras.push({text:m[2].replace(/#+\s*$/,''), heading:true, level:m[1].length-1}); }
      else acc.push(line);
    }
    put();
  }
  const found=marked? null : findChapters(paras);
  return Object.assign(fromParagraphs(found||paras), found?{auto:true}:{});
}
/* pasted text: when it carries Markdown marks (copied from a chat or a notes app) they're read like a .md file's; anything else stays as typed */
function fromPasted(text){
  text=text.replace(/\r\n?/g,'\n').replace(/\u00a0/g,' ');
  const n=re=>(text.match(re)||[]).length;
  const md=n(/\*\*[^\s*](?:[^*\n]*[^\s*])?\*\*/g) || n(/(?:^|[\s(“"])\*[^\s*](?:[^*\n]*[^\s*])?\*(?=$|[\s).,;:!?”"])/gm) || n(/^\s*[-*+] +\S/gm)>1 || n(/^ {0,3}> ?\S/gm) || n(/^ {0,3}(?:```|~~~)/gm) || n(/\[[^\[\]\n]+\]\(https?:[^\s)]+\)/g) || n(/^\s*\|?[ :]*-{3,}[ :]*\|[ :|-]*$/gm);
  if(!md) return fromPlainText(text);
  const ITEM=/^\s*(?:[-*+]|\d{1,9}[.)])\s+\S/, L=text.split('\n'), spaced=/\n[ \t]*\n\s*\S/.test(text), out=[]; let list=false, code=false;
  for(const l of L){
    if(/^ {0,3}(?:```|~~~)/.test(l)){ code=!code; out.push(l); continue; }
    if(code || !l.trim()){ out.push(l); continue; }
    const item=ITEM.test(l); if(item) list=true; else if(/^\S/.test(l)) list=false;
    if(!spaced && !item && !/^\s*[|>]/.test(l) && !(list && /^\s/.test(l))) out.push('');   /* no empty lines anywhere: each line is its own paragraph */
    out.push(!list && /^\s/.test(l)? l.trimStart() : l);   /* an indented first line isn't code */
  }
  return fromMarkdown(out.join('\n'));
}
const BLOCK=new Set(['p','div','h1','h2','h3','h4','h5','h6','li','blockquote','section','article','tr','dd','dt','figcaption','pre','header','footer','aside','table','ul','ol','hr','br','td','th','caption','nav','figure','main','body']);
const SKIP=new Set(['script','style','head','title','svg','noscript','rt','rp','template','annotation','annotation-xml']);   /* math is read as text: its tokens are spaced out in walkHTML */
const MATH_TOK=new Set(['mi','mo','mn','mtext','ms']);
function toRoman(n){ const m=[[1000,'m'],[900,'cm'],[500,'d'],[400,'cd'],[100,'c'],[90,'xc'],[50,'l'],[40,'xl'],[10,'x'],[9,'ix'],[5,'v'],[4,'iv'],[1,'i']]; let r=''; for(const [v,c] of m) while(n>=v){ r+=c; n-=v; } return r; }
function toAlpha(n){ let r=''; while(n>0){ n--; r=String.fromCharCode(97+n%26)+r; n=Math.floor(n/26); } return r; }
/* how far in a line is pushed, from the book's own inline style or an indent class (0 = not at all) */
function indentLevel(n, tag){
  const st=(n.getAttribute('style')||'').toLowerCase(); let lv=0;
  const m=/(?:margin-left|padding-left)\s*:\s*([\d.]+)\s*(em|rem|%|px|pt)?/.exec(st);
  if(m){ const v=parseFloat(m[1]), u=m[2]||'px'; if(v>0) lv=Math.min(3, Math.max(1, Math.ceil(u==='em'||u==='rem'? v/1.5 : u==='%'? v/5 : v/24))); }
  for(const c of (n.getAttribute('class')||'').split(/\s+/)){
    const k=/^i(\d)$/i.exec(c) || ((tag==='span') && /(?:^|[-_])(?:indent|ind)(\d+)?$/i.exec(c));
    if(k) lv=Math.max(lv, Math.min(3, +(k[1]||1)||1));
  }
  return lv;
}
const INLINE_FLAG={em:F_I,i:F_I,cite:F_I,dfn:F_I,var:F_I,strong:F_B,b:F_B,code:F_C,kbd:F_C,samp:F_C,tt:F_C,sup:F_P,sub:F_S,u:F_U,ins:F_U};
function newCtx(withAnchors){ return {words:[], ends:[], blocks:[], wf:[], notes:[], breaks:[], marks:{}, acts:[], links:[], anchors:withAnchors?{}:null, firstHeading:withAnchors?{}:null, images:withAnchors?[]:null}; }
/* Some books mark section titles as ordinary paragraphs and make them look like headings with their stylesheet.
   Read the stylesheet for classes that look like headings (bold, larger, centred, or named head/title), and classes that are bold. */
function cssClasses(css){
  const head=new Map(), bold=new Set(), sup=new Set(), hide=new Set(); css=String(css||'').replace(/\/\*[\s\S]*?\*\//g,'');
  /* classes the book always hides (display:none, outside @media): pop-up copies of notes, script-only menus (Crossway ESV) */
  { const flat=css.replace(/@[^{;]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g,''); const rh=/([^{}]+)\{([^{}]*)\}/g; let h;
    while((h=rh.exec(flat))){ if(!/(^|;)\s*display\s*:\s*none\b/i.test(h[2])) continue;
      for(const sel of h[1].split(',')){ const mm=/^\s*(?:[a-z][\w-]*)?\.([\w-]+)\s*$/i.exec(sel); if(mm) hide.add(mm[1]); } } }
  const re=/([^{}@]+)\{([^{}]*)\}/g; let m;
  while((m=re.exec(css))){
    const d=m[2].toLowerCase();
    const isBold=/font-weight\s*:\s*(bold|bolder|[6-9]00)\b/.test(d);
    /* raised by the stylesheet (verse numbers, cross-reference letters in many Bibles) */
    const isSup=/vertical-align\s*:\s*(super|top|text-top|0?\.\d+em|[1-9]\d*(?:\.\d+)?(?:em|ex|%|px))\b/.test(d) && !/vertical-align\s*:\s*-/.test(d);
    let big=false; const fs=d.match(/font-size\s*:\s*(?:([\d.]+)\s*(em|rem|%|pt|px)?|(larger|large|x-large|xx-large))/);
    if(fs){ if(fs[3]) big=true; else { const v=parseFloat(fs[1]), u=fs[2]||''; big= u==='%'? v>=112 : (u==='em'||u==='rem')? v>=1.12 : u==='pt'? v>=14 : u==='px'? v>=19 : false; } }
    const center=/text-align\s*:\s*center/.test(d), caps=/font-variant\s*:\s*small-caps|text-transform\s*:\s*uppercase/.test(d);
    for(const sel of m[1].split(',')){
      const last=(sel.trim().split(/[\s>+~]+/).pop()||'').replace(/::?[\w-]+(\(.*?\))?/g,'');
      const tg=(last.match(/^[a-z][\w-]*/i)||[''])[0].toLowerCase();
      if(isSup && (!tg || /^(span|a|b|strong|small|em|i|sup)$/.test(tg))) for(const c of (last.match(/\.[\w-]+/g)||[]).map(x=>x.slice(1))) sup.add(c);
      if(tg && !/^(p|div|span|section)$/.test(tg)) continue;
      for(const c of (last.match(/\.[\w-]+/g)||[]).map(x=>x.slice(1))){
        if(isBold) bold.add(c);
        if(tg==='span') continue;
        const hint=/(^|[-_])(h[1-6]|head|header|heading|title|subtitle|subhead|chaptertitle|sectiontitle|chapter-title|section-title)($|[-_\d])/i.test(c);
        const score=(isBold?1:0)+(big?1:0)+(center?1:0)+(caps?.5:0)+(hint?1.5:0);
        if(score>=2){ const prev=head.get(c); head.set(c,{big:big||(prev&&prev.big), center:center||(prev&&prev.center)}); }
      }
    }
  }
  return {head, bold, sup, hide};
}
function headingOf(n, ctx){
  const tx=(n.textContent||'').replace(/\s+/g,' ').trim(); if(!tx || tx.length>160) return null;
  if(n.querySelector && n.querySelector('p,div,li,table,img,blockquote')) return null;
  if(ctx.headCls && ctx.headCls.size){ for(const c of (n.getAttribute('class')||'').split(/\s+/)){ const h=ctx.headCls.get(c); if(h) return {tag:h.big?'h3':'h4', center:!!h.center}; } }
  /* a short paragraph that is entirely bold, with no closing punctuation, reads as a sub-heading */
  if((n.localName||'').toLowerCase()==='p' && tx.length<=100 && !/[.,;:!?…”"']$/.test(tx) && tx.split(' ').length<=14){
    const kids=[...n.childNodes].filter(c=>c.nodeType===1||(c.nodeType===3&&c.nodeValue.trim()));
    if(kids.length===1 && kids[0].nodeType===1){ const k=kids[0], kt=(k.localName||'').toLowerCase(); const kc=(k.getAttribute('class')||'').split(/\s+/);
      if(kt==='b'||kt==='strong'||(ctx.boldCls&&kc.some(c=>ctx.boldCls.has(c)))) return {tag:'h4', center:false}; }
  }
  return null;
}
/* walks an HTML tree into words, keeping paragraph types and inline styles */
/* a list the book shows without numbers: its own contents page (inside <nav>), or list-style none */
function listNoNum(el){ const none=e=>!!e&&e.nodeType===1&&/list-style(-type)?\s*:\s*none/i.test(e.getAttribute('style')||'');
  if(none(el) || (el.localName==='li' && none(el.parentNode))) return true;
  for(let e=el;e&&e.nodeType===1;e=e.parentNode) if(e.localName==='nav') return true; return false; }
function walkHTML(root, ctx, path){
  const rich=!!ctx.blocks;
  let buf='', segs=[], flags=0, quote=0, hLeft=0, pend=[];
  const lists=[]; let ind=0, lineInd=0, vsplit=false, pendLabel=null;   /* open lists (for numbers and nesting), indent of the line being read, verse lines (split by line breaks), a list number waiting for its item's text */
  const closeMarks=()=>{ pend=pend.filter(pm=>pm.b==null).map(pm=>Object.assign(pm,{a:0})); };   /* an open run carries on into the next paragraph */
  const stack=[];
  const curType=()=>{ for(let k=stack.length-1;k>=0;k--){ const t=stack[k]; if(/^h[1-6]$/.test(t)) return t; if(t==='li'||t==='dt') return 'li'; if(t==='pre') return 'pre'; if(t==='figcaption'||t==='caption') return 'cap'; } return 'p'; };
  const flush=()=>{
    if(!/\S/.test(buf)){ buf=''; segs=[]; closeMarks(); return; }
    const s=ctx.words.length; const pieces=[];
    if(!rich){ pushAll(ctx.words, splitWords(buf)); }
    else{
      const re=/\S+/g; let m;
      while((m=re.exec(buf))){
        const tokS=m.index, tokE=m.index+m[0].length;
        /* style runs that touch this token */
        const runs=[]; for(let q=0;q<segs.length;q++){ const a=segs[q][0], b=q+1<segs.length?segs[q+1][0]:buf.length; if(b>tokS && a<tokE) runs.push([Math.max(a,tokS), Math.min(b,tokE), segs[q][1]]); }
        if(!runs.length) runs.push([tokS,tokE,0]);
        /* split a token where superscripts, subscripts or note links begin or end, so they render properly */
        let pieceS=tokS, pieceF=runs[0][2], first=true;
        const emit=(a,b,f)=>{ const t=buf.slice(a,b); if(!t) return; if(pend.length) pieces.push([a,b,ctx.words.length]); ctx.words.push(t); ctx.wf.push((f&~F_GLUE)|(first?0:F_GLUE)); first=false; };
        for(let q=1;q<runs.length;q++){
          const f=runs[q][2];
          if(((f^pieceF)&(F_P|F_S|F_N))){ emit(pieceS, runs[q][0], pieceF); pieceS=runs[q][0]; pieceF=f; }
          else if(runs[q][1]-runs[q][0] > (runs[q][0]-pieceS)) pieceF=(pieceF&(F_P|F_S|F_N))|(f&~(F_P|F_S|F_N));
        }
        emit(pieceS, tokE, pieceF);
      }
    }
    /* marked runs (words of Christ, cross-reference letters, verse numbers, preference links) → word ranges */
    for(const pm of pend){ const mb=pm.b==null? buf.length : pm.b; let lo=-1, hi=-1;
      for(const [a,b,w] of pieces) if(a<mb && b>pm.a){ if(lo<0) lo=w; hi=w+1; }
      if(lo>=0){ if(pm.lk) ctx.links.push([lo,hi,pm.lk]); else if(pm.act) ctx.acts.push([lo,hi,pm.act]); else { const L=ctx.marks[pm.k]||(ctx.marks[pm.k]=[]); const z=L[L.length-1]; if(z && z[1]===lo) z[1]=hi; else L.push([lo,hi]); } } }
    closeMarks();
    buf=''; segs=[];
    if(ctx.words.length>s){ ctx.ends.push(ctx.words.length-1); if(rich){ const b={s, e:ctx.words.length, t:curType()}; if(quote) b.q=1; if(hLeft && /^h/.test(b.t)) b.l=1; if(ctx.gap){ b.g=1; ctx.gap=false; }
      const dd=Math.max(b.t==='li'&&lists.length? lists.length-1 : 0, lineInd); if(dd && b.t!=='pre' && !/^h/.test(b.t)) b.d=Math.min(3,dd);   /* nesting / indent level */
      if(b.t==='li' && lists.length && lists[lists.length-1].ol) b.o=1; if(vsplit && b.t==='p') b.v=1; ctx.blocks.push(b); } }
    lineInd=0; vsplit=false;
  };
  const addText=(t)=>{
    if(rich && /\S/.test(t)){ if(ind>lineInd) lineInd=ind; if(pendLabel){ const lab=pendLabel; pendLabel=null; const f0=flags; flags=0; addText(lab+' '); flags=f0; } }
    if(rich && (!segs.length || segs[segs.length-1][1]!==flags)) segs.push([buf.length, flags]); buf+=t; };
  const visit=(n)=>{
    if(n.nodeType===3){
      const nv=n.nodeValue.replace(/\u00ad/g,'');   /* soft hyphens would end up inside words (search, read aloud) */
      if(rich && stack.includes('pre') && nv.includes('\n')){ const parts=nv.split('\n'); parts.forEach((p,k)=>{ if(k){ if(!/\S/.test(buf)) ctx.gap=true; flush(); } addText(p); }); }
      else addText(nv);
      return;
    }
    if(n.nodeType!==1) return;
    const tag=(n.localName||'').toLowerCase();
    if(ctx.images && (tag==='img'||tag==='image'||tag==='svg')){
      let src=null, alt='';
      const href=(x)=>x.getAttribute('href')||x.getAttributeNS('http://www.w3.org/1999/xlink','href')||x.getAttribute('xlink:href');
      if(tag==='svg'){ const im=n.getElementsByTagNameNS('*','image')[0]; if(im) src=href(im); }
      else { src=n.getAttribute('src')||href(n); alt=n.getAttribute('alt')||''; }
      if(src && !/^(https?:|data:)/i.test(src)){ flush(); ctx.images.push({i:ctx.words.length, path:resolvePath(dirOf(path), src), alt}); }
      return;
    }
    if(SKIP.has(tag)) return;
    if(ctx.hideCls && ctx.hideCls.size && n.getAttribute){ const cl=n.getAttribute('class'); if(cl && cl.split(/\s+/).some(c=>ctx.hideCls.has(c))) return; }   /* hidden by the book's stylesheet */
    if(tag==='br' && stack.some(x=>/^h[1-6]$/.test(x))){ addText(' '); return; }   /* a line break inside a title is one title, not two */
    if(tag==='br'){ if(rich && /\S/.test(buf)){ vsplit=true; flush(); vsplit=true; } else flush(); return; }   /* lines split by a break are verse lines: no first-line indent */
    const isB=BLOCK.has(tag);
    if(isB){ flush(); vsplit=false; }
    const id=n.getAttribute&&(n.getAttribute('id')||(tag==='a'&&n.getAttribute('name')));
    if(id && ctx.anchors) ctx.anchors[path+'#'+id]=ctx.words.length+splitWords(buf).length;
    { /* printed page numbers and "back to the text" arrows are navigation aids, not words (the id above still works as a link target) */
      const et0=(n.getAttribute('epub:type')||n.getAttribute('role')||''), t0=(n.textContent||'').trim();
      if(/pagebreak/.test(et0) && t0.length<=10) return;
      if(tag==='a' && (/backlink/.test(et0) || /^[\u21a9\u2191\u21b5\u23ce\u2934][\ufe0e\ufe0f]?$/.test(t0))) return; }
    if(tag==='hr'){ flush(); if(rich) ctx.breaks.push(ctx.words.length); return; }
    if(/^h[1-3]$/.test(tag) && ctx.firstHeading && !ctx.firstHeading[path]){ const t=(n.textContent||'').trim(); if(t) ctx.firstHeading[path]=t.slice(0,100); }
    let myList=false, myInd=0, myMath=false;
    if(rich){
      if(tag==='ol'||tag==='ul'){ const L={ol:tag==='ol'&&!listNoNum(n), n:0, type:'1'}; if(L.ol){ const st=parseInt(n.getAttribute('start'),10); L.n=(isNaN(st)?1:st)-1; if(n.getAttribute('reversed')!=null) L.rev=1; L.type=n.getAttribute('type')||'1'; } lists.push(L); myList=true; }
      else if(tag==='li' && lists.length){ const L=lists[lists.length-1]; if(L.ol && !listNoNum(n)){ const v=parseInt(n.getAttribute('value'),10); if(!isNaN(v)) L.n=v-1; L.n++; const k=L.n, ty=L.type; pendLabel=(ty==='a'?toAlpha(k):ty==='A'?toAlpha(k).toUpperCase():ty==='i'?toRoman(k):ty==='I'?toRoman(k).toUpperCase():String(k))+'.'; } }
      const il=indentLevel(n, tag); if(il){ myInd=il; ind=Math.min(3,ind+il); }
      if(MATH_TOK.has(tag)){ myMath=true; addText(' '); }
    }
    const saveFlags=flags; let isNote=false, ptag=tag, left=false, myMark=null, myLink=null;
    if(rich && (tag==='p'||tag==='div') && !stack.some(x=>/^h[1-6]$/.test(x))){
      const hd=headingOf(n, ctx); if(hd){ ptag=hd.tag; left=!hd.center; }
    }
    if(rich){
      if(INLINE_FLAG[tag]) flags|=INLINE_FLAG[tag];
      if(ctx.boldCls && ctx.boldCls.size){ const cl=(n.getAttribute('class')||'').split(/\s+/); if(cl.some(c=>ctx.boldCls.has(c))) flags|=F_B; }
      if(ctx.supCls && ctx.supCls.size && !BLOCK.has(tag)){ const cl=(n.getAttribute('class')||'').split(/\s+/); if(cl.some(c=>ctx.supCls.has(c))){ flags|=F_P; ptag='sup'; } }
      { const cl=' '+(n.getAttribute('class')||'')+' ', k=/ woc /.test(cl)?'woc' : / crossref /.test(cl)?'xr' : / footnote /.test(cl)&&!BLOCK.has(tag)?'fn' : / verse-num /.test(cl)?'vn' : null;
        const oc=/^\s*(redletter|crossrefs|footnotes|versenums|usenavigation)\.(show|hide|use|skip)\(/.exec(n.getAttribute('onclick')||'');
        if((k||oc) && !BLOCK.has(tag)){ myMark={k, act:oc? oc[1]+'.'+oc[2] : null, a:buf.length, b:null}; pend.push(myMark); } }
      if(tag==='a' && ctx.anchors && !/^\s*(redletter|crossrefs|footnotes|versenums|usenavigation)\./.test(n.getAttribute('onclick')||'')){   /* a book's preference switches aren't notes */
        const href=n.getAttribute('href')||'';
        const et=(n.getAttribute('epub:type')||n.getAttributeNS('http://www.idpf.org/2007/ops','type')||n.getAttribute('role')||'');
        const txt=(n.textContent||'').trim();
        const hint=/note|fn|ftn|sup|super|ref/i.test((n.getAttribute('class')||'')+' '+(n.getAttribute('id')||'')+' '+href.split('#')[1]);
        const inSup=stack.includes('sup') || !!(flags&F_P) || !!(n.querySelector&&n.querySelector('sup'));   /* raised itself, by <sup> or the stylesheet */
        const sym=/^[\[(]?[*†‡§¶]{1,3}[\])]?$/.test(txt), bracket=/^[\[(]\d{1,3}[\])]$/.test(txt), digit=/^\d{1,3}$/.test(txt), letter=/^[a-z]{1,2}$/i.test(txt);
        if(href.includes('#') && (/noteref/.test(et) || sym || bracket || ((digit||letter) && (inSup||hint)))){
          isNote=true; flags|=F_N;
          const full=href.startsWith('#')? path+href : resolvePath(dirOf(path), href);
          ctx.notes.push({at:ctx.words.length, buf:buf, full});
        }
        /* any other link to a place in this book (its contents page, a list of chapters, "see chapter 4"). Not in titles,
           which often link back to the contents, and not a Bible's script-only pop-ups (.pop-link) */
        else if(href && !/^[a-z][a-z0-9+.-]*:/i.test(href) && !/ pop-link /.test(' '+(n.getAttribute('class')||'')+' ') && !stack.some(x=>/^h[1-6]$/.test(x))){
          const full=href.startsWith('#')? path+href : resolvePath(dirOf(path), href);
          if(full!==path){ myLink={lk:full, a:buf.length, b:null}; pend.push(myLink); }
        }
      }
      if(tag==='blockquote') quote++;
      stack.push(ptag); if(left) hLeft++;
    }
    for(let c=n.firstChild;c;c=c.nextSibling) visit(c);
    if(rich){ if(myList){ lists.pop(); pendLabel=null; } if(myInd) ind=Math.max(0,ind-myInd); if(myMath) addText(' '); }
    if(isB) flush(); /* before leaving the element, so the paragraph keeps its type */
    if(rich){ stack.pop(); if(left) hLeft--; if(tag==='blockquote') quote--; flags=saveFlags; if(myMark) myMark.b=buf.length; if(myLink) myLink.b=buf.length; }
  };
  visit(root); flush();
}
/* note references were recorded with the text buffered at the time; turn them into word indexes */
function resolveNotes(ctx, lookup){
  const out=[];
  for(const nt of ctx.notes){
    const before=splitWords(nt.buf).length; const glued=nt.buf && !/\s$/.test(nt.buf);
    let i=nt.at+before; if(glued){ /* the reference was split off as its own glued word */ }
    while(i<ctx.words.length && !(ctx.wf[i]&F_N)) i++;
    const t=lookup(nt.full);
    if(i<ctx.words.length && t!==undefined && t!==i) out.push([i,t]);
  }
  return out;
}
/* links to other places in the book: [first word, after the last word, where it goes] */
function resolveLinks(ctx, lookup){
  const out=[]; for(const [a,b,full] of ctx.links){ const t=lookup(full); if(t!==undefined && t<ctx.words.length && !(t>=a && t<b)) out.push([a,b,t]); } return out;
}
/* books imported before formatting was kept: rebuild simple paragraphs (and headings from the chapter list) */
function deriveBlocks(text, chapters){
  if(text.blocks && text.blocks.length) return text.blocks;
  const out=[]; let s=0; const heads=new Map((chapters||[]).map(c=>[c.i,c]));
  const ends=(text.ends||[]).slice().sort((a,b)=>a-b);
  const norm=(x)=>String(x).toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  for(const e of ends){ if(e<s) continue; const b={s, e:e+1, t:'p'}; const c=heads.get(s);
    if(c && b.e-b.s<=16 && !/^Page \d+$/.test(c.t)){ const bt=norm(text.words.slice(b.s,b.e).join(' ')), ct=norm(c.t); if(ct && (bt===ct || bt.startsWith(ct.slice(0,24)) || ct.startsWith(bt))) b.t='h2'; }
    out.push(b); s=e+1; }
  if(s<text.words.length) out.push({s, e:text.words.length, t:'p'});
  return out;
}

/* ---------- progress ---------- */
let toastT;
/*@@OLD:442-469@@*/
async function parseEpub(buf, fname, onP){
  const P=onP||(()=>{});
  P('Loading the EPUB reader…', 6);
  await loadScript(CDN.jszip);
  P('Unzipping…', 10);
  let zip;
  try{ zip=await JSZip.loadAsync(buf); }
  catch(e){ throw new Error('This file isn’t a complete EPUB. If it’s stored in iCloud, download it in the Files app first, then try again.'); }
  const files={}; zip.forEach((p,f)=>{ if(f.dir) return; files[p]=f; files[p.toLowerCase()]=files[p.toLowerCase()]||f; });
  /* decode each file in the character set it declares (most are UTF-8; some older books use Latin-1 or Windows-1252) */
  const read=async(p)=>{ const f=files[p]||files[p.toLowerCase()]; if(!f) return null;
    const u8=await f.async('uint8array');
    if(u8[0]===0xFE&&u8[1]===0xFF) return new TextDecoder('utf-16be').decode(u8);
    if(u8[0]===0xFF&&u8[1]===0xFE) return new TextDecoder('utf-16le').decode(u8);
    try{ return new TextDecoder('utf-8',{fatal:true}).decode(u8); }catch(e){}
    const head=new TextDecoder('windows-1252').decode(u8.subarray(0,1024));
    const cs=(head.match(/<\?xml[^>]*encoding\s*=\s*["']([\w.:-]+)/i)||[])[1]||'windows-1252';
    try{ return new TextDecoder(cs).decode(u8); }catch(e){ return new TextDecoder('windows-1252').decode(u8); } };
  const cont=await read('META-INF/container.xml'); if(!cont) throw new Error('This EPUB is missing its table of contents file.');
  const rf=byTag(parseXML(cont),'rootfile')[0]; if(!rf||!rf.getAttribute('full-path')) throw new Error('This EPUB could not be read.');
  const opfPath=rf.getAttribute('full-path'); const base=dirOf(opfPath);
  const opfText=await read(opfPath); if(!opfText) throw new Error('This EPUB could not be read.');
  const opf=parseXML(opfText);
  const title=(byTag(opf,'title')[0]?.textContent||'').trim() || fname.replace(/\.[^.]+$/,'');
  const lang=(byTag(opf,'language')[0]?.textContent||'').trim().slice(0,12);
  const author=[...new Set(byTag(opf,'creator').map(c=>c.textContent.replace(/\s+/g,' ').trim()).filter(Boolean))].slice(0,3).join(', ');
  const seSub=[...opf.getElementsByTagName('meta')].find(m=>m.getAttribute('property')==='se:subject');
  const dcSub=byTag(opf,'subject').map(x=>x.textContent.replace(/\s+/g,' ').trim()).find(x=>x && !x.includes('--') && x.length<=40);
  const category=((seSub&&seSub.textContent)||dcSub||'').replace(/\s+/g,' ').trim().slice(0,60);
  const subjects=[...new Set([...[...opf.getElementsByTagName('meta')].filter(m=>m.getAttribute('property')==='se:subject').map(m=>m.textContent), ...byTag(opf,'subject').map(x=>x.textContent)].map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean))].slice(0,20);
  const items={}; let navHref=null;
  for(const it of byTag(opf,'item')){ const href=resolvePath(base,it.getAttribute('href')||''); items[it.getAttribute('id')]={href, type:it.getAttribute('media-type')||'', props:it.getAttribute('properties')||''}; if(/\bnav\b/.test(it.getAttribute('properties')||'')) navHref=href; }
  const spineEl=byTag(opf,'spine')[0]; if(!spineEl) throw new Error('This EPUB has no readable chapters.');
  const tocId=spineEl.getAttribute('toc');
  /* copy protection: refuse up front instead of importing scrambled text */
  const DRM_MSG='This book is copy-protected (DRM), so its text can’t be read.';
  if(files['META-INF/rights.xml']||files['META-INF/sinf.xml']) throw new Error(DRM_MSG);
  const encXml=await read('META-INF/encryption.xml'); const encSet=new Set();
  if(encXml){
    const enc=parseXML(encXml); const spinePaths=new Set(byTag(spineEl,'itemref').map(r=>items[r.getAttribute('idref')]?.href.toLowerCase()).filter(Boolean));
    for(const ed of byTag(enc,'EncryptedData')){
      const alg=byTag(ed,'EncryptionMethod')[0]?.getAttribute('Algorithm')||'';
      const uri=byTag(ed,'CipherReference')[0]?.getAttribute('URI')||'';
      encSet.add(resolvePath('',uri).toLowerCase());
      if(/idpf\.org\/2008\/embedding|ns\.adobe\.com\/pdf\/enc#RC/.test(alg)) continue; /* font obfuscation only */
      if(spinePaths.has(resolvePath('',uri).toLowerCase())) throw new Error(DRM_MSG);
    }
  }
  const refs=byTag(spineEl,'itemref');
  const ctx=newCtx(true); const fileStarts=[];
  try{ ctx.headCls=new Map(); ctx.boldCls=new Set(); ctx.supCls=new Set(); ctx.hideCls=new Set(); for(const it of Object.values(items)){ if(!/css/.test(it.type)) continue; const css=await read(it.href); if(!css) continue; const r=cssClasses(css); for(const [k,v] of r.head) ctx.headCls.set(k,v); for(const b of r.bold) ctx.boldCls.add(b); for(const x of r.sup) ctx.supCls.add(x); for(const x of r.hide) ctx.hideCls.add(x); } }catch(e){}
  let done=0;
  for(const ref of refs){
    done++;
    if(done%8===0){ P('Reading chapter '+done+' of '+refs.length+'…', 20+50*done/refs.length); await yieldUI(); }
    const it=items[ref.getAttribute('idref')]; if(!it) continue;
    if(it.type && !/html|xml/.test(it.type)) continue;
    const html=await read(it.href); if(html==null) continue;
    const d=parseXHTML(html); const body=d.body||d.getElementsByTagNameNS('*','body')[0]||d.documentElement;
    try{ for(const st of d.getElementsByTagName('style')){ const r=cssClasses(st.textContent); for(const [k,v] of r.head) if(!ctx.headCls.has(k)) ctx.headCls.set(k,v); for(const b of r.bold) ctx.boldCls.add(b); for(const x of r.sup) ctx.supCls.add(x); } }catch(e){}
    ctx.anchors[it.href]=ctx.words.length; fileStarts.push({path:it.href, i:ctx.words.length});
    walkHTML(body, ctx, it.href);
  }
  if(!ctx.words.length) throw new Error(encXml ? DRM_MSG : 'No readable text was found in this EPUB.');
  P('Building the chapter list…', 70);
  const lookup=(full)=>{ if(full in ctx.anchors) return ctx.anchors[full]; const h=full.indexOf('#');
    if(h>=0 && /%/.test(full)){ let d=null; try{ d=full.slice(0,h)+'#'+decodeURIComponent(full.slice(h+1)); }catch(e){} if(d && d in ctx.anchors) return ctx.anchors[d]; }   /* ids written percent-encoded in a link */
    const p=full.split('#')[0]; return p in ctx.anchors? ctx.anchors[p] : undefined; };
  let chapters=[];
  try{
    if(navHref){
      const nd=parseXHTML(await read(navHref)||''); const nbase=dirOf(navHref);
      const navs=byTag(nd,'nav'); const nav=navs.find(n=>(n.getAttribute('epub:type')||n.getAttributeNS('http://www.idpf.org/2007/ops','type')||'').includes('toc')) || navs[0];
      const kids=(el,name)=>[...el.children].filter(c=>c.localName===name);
      const walkOl=(ol,depth)=>{ for(const li of kids(ol,'li')){ const a=[...li.children].find(c=>c.localName==='a'||c.localName==='span'); let grp=null; if(a&&a.getAttribute('href')){ const i=lookup(resolvePath(nbase,a.getAttribute('href'))); const t=(a.textContent||'').replace(/\s+/g,' ').trim(); if(i!==undefined&&t) chapters.push({t:t.slice(0,100),i,d:depth}); }
        else if(a){ const t=(a.textContent||'').replace(/\s+/g,' ').trim(); if(t){ grp={t:t.slice(0,100),i:null,d:depth}; chapters.push(grp); } }   /* a group heading with no link of its own: it starts where its first entry does */
        const sub=kids(li,'ol')[0]; if(sub) walkOl(sub,depth+1);
        if(grp){ const k=chapters.indexOf(grp); if(k+1<chapters.length && chapters[k+1].d>depth) grp.i=chapters[k+1].i; else chapters.splice(k,1); } } };
      const ol=nav&&byTag(nav,'ol')[0]; if(ol) walkOl(ol,0);
    }
    if(!chapters.length && tocId && items[tocId]){
      const np=items[tocId].href; const nx=parseXML(await read(np)||''); const nbase=dirOf(np);
      const walkNp=(el,depth)=>{ for(const pt of [...el.children].filter(c=>c.localName==='navPoint')){ const t=(byTag(pt,'text')[0]?.textContent||'').replace(/\s+/g,' ').trim(); const src=byTag(pt,'content')[0]?.getAttribute('src'); if(src&&t){ const i=lookup(resolvePath(nbase,src)); if(i!==undefined) chapters.push({t:t.slice(0,100),i,d:depth}); } walkNp(pt,depth+1); } };
      const nm=byTag(nx,'navMap')[0]; if(nm) walkNp(nm,0);
    }
  }catch(e){ chapters=[]; }
  if(!chapters.length){ fileStarts.forEach((f,k)=>{ if(k===0||f.i!==fileStarts[k-1].i) chapters.push({t:ctx.firstHeading[f.path]||('Section '+(chapters.length+1)), i:f.i, d:0}); }); }
  { const n=ctx.words.length; if(ctx.images.some(im=>im.i>=n)) for(const c of chapters) if(c.i===n) c.i=n-1; }   /* a last chapter that is only a picture still gets its entry */
  chapters=chapters.filter(c=>c.i<ctx.words.length).sort((a,b)=>a.i-b.i);
  const notes=resolveNotes(ctx, lookup), links=resolveLinks(ctx, lookup);
  /* images: each picture file once (kept as a Blob, not text), plus every place it appears */
  const typeByHref={}; for(const k in items) typeByHref[items[k].href]=items[k].type;
  const imgFiles=[], fidx={}, at=[]; let missing=0, n=0;
  const uniq=new Set(ctx.images.map(im=>im.path.split('#')[0])).size;
  for(const im of ctx.images){
    const p=im.path.split('#')[0];
    if(!(p in fidx)){
      n++; P('Loading picture '+n+' of '+uniq+'…', 72+18*n/Math.max(1,uniq)); if(n%4===0) await yieldUI();
      const f=files[p]||files[p.toLowerCase()];
      if(!f){ fidx[p]=-1; }
      else { try{ const raw=await f.async('blob'); fidx[p]=imgFiles.length; imgFiles.push({path:p, blob:new Blob([raw],{type:typeByHref[p]||guessImgType(p)})}); }catch(e){ fidx[p]=-1; } }
    }
    if(fidx[p]>=0) at.push({i:Math.min(im.i,ctx.words.length), f:fidx[p], alt:im.alt}); else missing++;
  }
  P('Looking for the book’s font…', 92);
  let font=null; try{ font=await epubFont(items, read, files, encSet); }catch(e){ font=null; }
  const secs=[...new Set(fileStarts.map(f=>f.i))].filter(i=>i>0&&i<ctx.words.length);
  return {title, author, category, subjects, lang, kind:'epub', words:ctx.words, ends:ctx.ends, chapters, blocks:ctx.blocks, wf:ctx.wf, notes, links, breaks:ctx.breaks, secs, font, marks:Object.keys(ctx.marks).length?ctx.marks:null, acts:ctx.acts.length?ctx.acts:null, images: at.length?{files:imgFiles, at}:null, imagesMissing:missing};
}
/* the font the book's own stylesheet uses for body text, if it ships one */
async function epubFont(items, read, files, encSet){
  const faces=[], use={};
  for(const k in items){
    const it=items[k]; if(!/css/.test(it.type) && !/\.css$/i.test(it.href)) continue;
    const txt=await read(it.href); if(!txt) continue; const cb=dirOf(it.href);
    const clean=txt.replace(/\/\*[\s\S]*?\*\//g,'');
    clean.replace(/@font-face\s*\{([^}]*)\}/gi,(m,body)=>{
      const fam=(body.match(/font-family\s*:\s*["']?([^;"']+)["']?/i)||[])[1];
      const srcs=[...body.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)].map(m=>m[1]).filter(u=>!/^data:/i.test(u));
      if(fam&&srcs.length) faces.push({fam:fam.trim(), paths:srcs.map(u=>resolvePath(cb,u)), w:((body.match(/font-weight\s*:\s*([\w]+)/i)||[])[1]||'normal'), st:((body.match(/font-style\s*:\s*(\w+)/i)||[])[1]||'normal')});
      return '';
    });
    clean.replace(/([^{}@]+)\{([^}]*)\}/g,(m,sel,body)=>{
      const ff=(body.match(/font-family\s*:\s*([^;]+)/i)||[])[1]; if(!ff) return '';
      const first=ff.split(',')[0].trim().replace(/["']/g,'');
      const weight=/(^|[\s,])(html|body|p|div|\.calibre\d*|\.text|\.body\w*)(?=[\s,.:#>{]|$)/i.test(sel.trim())?5:1;
      use[first]=(use[first]||0)+weight; return '';
    });
  }
  if(!faces.length) return null;
  const fams=[...new Set(faces.map(f=>f.fam))].filter(f=>!/mono|code|courier/i.test(f));
  if(!fams.length) return null;
  fams.sort((a,b)=>(use[b]||0)-(use[a]||0));
  const fam=fams[0]; if(!use[fam]) return null;
  const out=[];
  for(const f of faces.filter(x=>x.fam===fam)){
    const path=f.paths.find(p=>(files[p]||files[p.toLowerCase()]) && !encSet.has(p.toLowerCase())); if(!path) continue;
    const file=files[path]||files[path.toLowerCase()];
    const raw=await file.async('blob'); if(raw.size>3*1048576) continue;
    out.push({w:f.w, st:f.st, blob:new Blob([raw])});
  }
  return out.length? {family:fam, faces:out} : null;
}

/* ---------- PDF ----------
   The lines of every page come first, then: lines that repeat at the edge of the pages (running titles, page numbers) are left out, a
   sentence carries on over the page, and a word split at the end of a line is joined. Contents are the PDF's own outline, else its pages. */
function pdfLines(items){
  const out=[]; let L=null, eol=true;
  for(const it of items){
    if(!('str' in it)) continue;
    const y=it.transform[5], x=it.transform[4], h=Math.abs(it.transform[3])||it.height||10, n=it.str.trim().length;
    const same=L && Math.abs(L.y-y)<2 && x>=L.r-2;
    if(!L || (eol && !same) || (n && L.n && Math.abs(L.y-y)>h*1.8)){ if(L && L.n) out.push(L); L={t:'', y, x, r:x, n:0, hs:{}}; } else if(eol) L.t+=' ';
    if(n && !L.n){ L.y=y; L.x=x; }
    L.t+=it.str; if(n){ L.n+=n; L.r=Math.max(L.r,x+(it.width||0)); const k=Math.round(h*2)/2; L.hs[k]=(L.hs[k]||0)+n; }
    eol=!!it.hasEOL;
  }
  if(L && L.n) out.push(L);
  for(const l of out){ l.h=+Object.entries(l.hs).sort((a,b)=>b[1]-a[1])[0][0]; l.t=l.t.replace(/\s+/g,' ').trim(); }
  return out;
}
function pdfFurniture(pages, bodyH){
  const C=[];
  /* a first line stands apart from the text when the space next to it is wider than between the page's other lines */
  const NAMED=/^(?:day|week|lesson|chapter|part|book|recipe|exercise|unit|section|step|question|psalm|letter|act|scene|lecture|session|module|problem|figure|table|no\.?)\s+\S+$/;
  pages.forEach((pg,p)=>{ const [,y0,,y1]=pg.view, H=y1-y0, by=[...pg.lines].sort((a,b)=>b.y-a.y);
    const gaps=by.slice(1).map((l,k)=>by[k].y-l.y).filter(g=>g>2).sort((a,b)=>a-b), lead=gaps.length>3? gaps[gaps.length>>1] : bodyH*1.5;
    const apart=(l,z)=>{ const k=by.indexOf(l), o=by[z==='t'?k+1:k-1]; return !o || Math.abs(o.y-l.y)>lead*1.35; };
    for(const [z,L] of [['t',by.filter(l=>l.y>y0+H*.85).slice(0,2)], ['b',by.filter(l=>l.y<y0+H*.15).slice(-2)]]) for(const l of L) if(l.h<=bodyH*1.15){
      const t=l.t.toLowerCase(), pure=/^\W*(?:page\s+)?(\d{1,4}|[ivxlc]{1,7})(?:\s*(?:of|\/)\s*\d+)?\W*$/.exec(t), m=pure || /^(\d{1,4})\W+\D/.exec(t) || /\D\W+(\d{1,4})$/.exec(t);
      const v=m? (/^\d/.test(m[1])? +m[1] : fromRoman(m[1])) : null;
      C.push({p, z, l, t, y:l.y, apart:apart(l,z), off:v==null? null : v-p, key:pure? '#' : m && apart(l,z) && !NAMED.test(t)? t.replace(m[1],'#') : null}); } });
  const near=(a,b)=>a!==b && a.z===b.z && a.p!==b.p && Math.abs(a.y-b.y)<=3;
  /* the same words in the same spot, or a number that goes up with the pages: at least three in a row (two for a number alone) */
  const group=(L,min)=>{ for(const a of L){ const N=L.filter(b=>b===a || near(a,b)); if(N.length>=min && N.some(b=>b!==a && Math.abs(b.p-a.p)<=2)) a.l.drop=true; } };
  const by=(f)=>{ const m=new Map(); for(const c of C){ const k=f(c); if(k!=null){ if(!m.has(k)) m.set(k,[]); m.get(k).push(c); } } return [...m.values()]; };
  by(c=>c.z+c.t).forEach(L=>group(L,3)); by(c=>c.key&&c.off!=null? c.z+c.key+c.off : null).forEach(L=>group(L, L[0].key==='#'?2:3));
  /* the spot where most pages have such a line: another title there (a short chapter's) is one too */
  const D=C.filter(c=>c.l.drop); if(D.length>=3) for(const c of C) if(!c.l.drop && c.apart && !NAMED.test(c.t) && new Set(D.filter(d=>d.z===c.z && Math.abs(d.y-c.y)<=1).map(d=>d.p)).size>=Math.max(3,pages.length*.4)) c.l.drop=true;
}
function fromRoman(s){ const V={i:1,v:5,x:10,l:50,c:100}; let n=0; for(let k=0;k<s.length;k++) n+= V[s[k]]<(V[s[k+1]]||0)? -V[s[k]] : V[s[k]]; return n; }
async function pdfOutline(pdf, pages){
  const out=[]; let ol=null; try{ ol=await pdf.getOutline(); }catch(e){}
  const key=t=>t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
  const walk=async(L,d)=>{ for(const it of L||[]){ if(out.length>3000) return;
    try{ const dest=typeof it.dest==='string'? await pdf.getDestination(it.dest) : it.dest, t=(it.title||'').replace(/\s+/g,' ').trim();
      if(dest && t){ const p=typeof dest[0]==='number'? dest[0] : await pdf.getPageIndex(dest[0]), kind=dest[1]&&dest[1].name, top=kind==='XYZ'? dest[3] : /^Fit(?:B?H)$/.test(kind||'')? dest[2] : null;
        const k=key(t), whole=pages[p]? pages[p].lines.filter(l=>key(l.t)===k) : []; if(whole.length===1) whole[0].drop=false;   /* a chapter's title is never a running title */
        const lines=pages[p]? pages[p].lines.filter(l=>!l.drop) : [];
        /* the title's own line on that page (nearest to where the entry points); else the first line from there down */
        const own=lines.filter(l=>{ const x=key(l.t); return x.length>1 && (x===k || k.startsWith(x) || x.startsWith(k)); }).sort((a,b)=>top==null? b.y-a.y : Math.abs(a.y-top)-Math.abs(b.y-top))[0];
        const at=own || (top==null? lines[0] : lines.find(l=>l.y<=top+2)) || lines[0];
        if(at) out.push({t:t.slice(0,100), d, at, own:!!own && (key(own.t).startsWith(k)?2:1)}); else if(p+1<pages.length && pages[p+1].lines[0]) out.push({t:t.slice(0,100), d, at:pages[p+1].lines.find(l=>!l.drop)||pages[p+1].lines[0]}); } }catch(e){}
    await walk(it.items,d+1); } };
  await walk(ol,0);
  return new Set(out.map(c=>c.at)).size>=2? out : null;
}
async function parsePdf(buf, fname, onP){
  const P=onP||(()=>{});
  P('Loading the PDF reader…', 6);
  await loadScript(CDN.pdf); await loadScript(CDN.pdfw);
  pdfjsLib.GlobalWorkerOptions.workerSrc=CDN.pdfw;
  let pdf;
  try{ pdf=await pdfjsLib.getDocument({data:new Uint8Array(buf), isEvalSupported:false, disableFontFace:true}).promise; }
  catch(e){ throw new Error(e&&e.name==='PasswordException' ? 'This PDF is password-protected, so its text can’t be read.' : 'This PDF couldn’t be read. It may be damaged or incomplete. If it’s stored in iCloud, download it in the Files app first.'); }
  let title=fname.replace(/\.[^.]+$/,''), author='';
  try{ const md=await pdf.getMetadata(); const t=md?.info?.Title; if(t&&t.trim().length>2) title=t.trim(); const au=md?.info?.Author; if(au&&au.trim()) author=au.trim().slice(0,80); }catch(e){}
  const pages=[]; let outline=null;
  try{
    for(let p=1;p<=pdf.numPages;p++){
      if(p===1||p%5===0) P('Reading page '+p+' of '+pdf.numPages+'…', 12+76*p/pdf.numPages);
      const page=await pdf.getPage(p), tc=await page.getTextContent();
      pages.push({lines:pdfLines(tc.items), view:page.view}); page.cleanup&&page.cleanup();
    }
    const hs={}; for(const pg of pages) for(const l of pg.lines) hs[l.h]=(hs[l.h]||0)+l.n;
    const bodyH=+(Object.entries(hs).sort((a,b)=>b[1]-a[1])[0]||[10])[0];
    pdfFurniture(pages, bodyH); outline=await pdfOutline(pdf, pages);
  }catch(e){ try{ pdf.destroy(); }catch(_){} throw e; }
  P('Putting the pages together…', 90);
  /* "well-" at the end of a line: the hyphen stays if the book writes the word with one elsewhere */
  const plain=new Set(), hyph=new Set(); for(const pg of pages) for(const l of pg.lines) for(const w of l.t.toLowerCase().match(/\p{L}+(?:-\p{L}+)*/gu)||[]) (w.includes('-')?hyph:plain).add(w);
  const joinLine=(a,b)=>{
    if(/\u00ad$/.test(a)) return a.slice(0,-1)+b;
    const m=/(\p{L}+(?:-\p{L}+)*)-$/u.exec(a), n=/^\p{L}+/u.exec(b); if(!m) return a+' '+b; if(!n) return a+b;
    if(/^(?:and|or|to)$/.test(n[0]) && !plain.has((m[1]+n[0]).toLowerCase()) && (/^(?:and|or|to) \p{L}+-/u.test(b) || /^(?:pre|post|over|under|in|out|short|long|mid|non|pro|anti|one|two|three|four|five|six|first|second|third)$/i.test(m[1]))) return a+' '+b;   /* "pre- and post-war" */
    const x=m[1].toLowerCase(), y=n[0].toLowerCase();
    return hyph.has(x+'-'+y) || (!plain.has(x+y) && (x.includes('-') || /^\p{Lu}/u.test(n[0]) || /^(?:self|well|half)$/.test(x)))? a+b : a.slice(0,-1)+b; };
  const words=[], ends=[], pageAt=[], starts=new Map(), heads=new Map((outline||[]).filter(c=>c.own).map(c=>[c.at,c.own]));   /* 2: the line has the whole title, so the text starts below it */
  let cur='', prev=null;
  const put=()=>{ const ws=splitWords(cur); if(ws.length){ pushAll(words,ws); ends.push(words.length-1); } cur=''; };
  const marks=new Set((outline||[]).map(c=>c.at));
  pages.forEach((pg,p)=>{ const right=Math.max(0,...pg.lines.map(l=>l.r)); let first=true;
    for(const l of pg.lines){ if(l.drop) continue;
      const big=prev && Math.abs(l.h-prev.h)>Math.min(l.h,prev.h)*.18;
      let nu= !prev || big || heads.has(l) || heads.get(prev)===2;
      if(!nu) nu= first || l.y>prev.y+l.h? SENT.test(prev.t) || !(/^\p{Ll}/u.test(l.t) || /[,;\u2014-]$/.test(prev.t) || prev.r>=prev.right*.85) : Math.abs(prev.y-l.y)>l.h*1.8;
      if(nu) put();
      const at=words.length+(cur? splitWords(cur).length : 0);
      if(first){ pageAt.push([p,at]); first=false; } if(marks.has(l)) starts.set(l,at);
      cur= cur? joinLine(cur,l.t) : l.t; l.right=right; prev=l; } });
  put();
  if(!words.length) throw new Error('This PDF has no selectable text. It may be scanned pages saved as images.');
  const last=words.length-1;
  const chapters= outline? outline.map(c=>({t:c.t, i:Math.min(last,starts.get(c.at)||0), d:c.d})).sort((a,b)=>a.i-b.i) : pageAt.map(([p,i])=>({t:'Page '+(p+1), i:Math.min(last,i), d:0, pg:1}));
  return {title, author, kind:'pdf', words, ends, chapters};
}
/* text files come in more than one encoding: UTF-8, UTF-16 (Windows Notepad's "Unicode") and, in older files and web pages, Windows-1252 */
function decodeText(buf, html){
  const u=new Uint8Array(buf), D=(enc,o)=>new TextDecoder(enc,o).decode(u);
  if(u[0]===0xFF && u[1]===0xFE) return D('utf-16le');
  if(u[0]===0xFE && u[1]===0xFF) return D('utf-16be');
  let z=[0,0]; const N=Math.min(u.length,4000); for(let k=0;k<N;k++) if(!u[k]) z[k%2]++;   /* UTF-16 without its mark: every other byte is 0 */
  if(N>7 && z[1]>N*0.3 && z[0]<N*0.05) return D('utf-16le');
  if(N>7 && z[0]>N*0.3 && z[1]<N*0.05) return D('utf-16be');
  try{ return D('utf-8',{fatal:true}); }catch(e){}
  const t=D('utf-8'), bad=(t.match(/\uFFFD/g)||[]).length, good=(t.match(/[^\x00-\x7F\uFFFD]/g)||[]).length;
  if(good>bad*10) return t;   /* UTF-8 with a few broken letters */
  const m=html && /<meta[^>]+charset\s*=\s*["']?\s*([\w-]+)/i.exec(D('windows-1252').slice(0,4000));
  if(m && !/^utf-?8$/i.test(m[1])) try{ return D(m[1]); }catch(e){}
  return D('windows-1252');
}
/* Markdown → HTML → the same import as a web page. Links and pictures keep their words; other markup shows as formatting */
/* a web page's own headings are its chapters */
function headChapters(ctx){ return ctx.blocks.filter(b=>/^h[1-3]$/.test(b.t)&&b.e-b.s<=20).map(b=>({t:ctx.words.slice(b.s,b.e).join(' ').slice(0,100), i:b.s, d:+b.t[1]-1})); }
/* ---------- the text of a web page ---------- */
const ART_LEAF='p,pre,h1,h2,h3,h4,h5,h6', ART_BLOCK=[...BLOCK].filter(t=>t!=='br').join(',')+',address,dl,form,fieldset,details,summary,center,tbody,thead';
const oneLine=s=>s.replace(/\s+/g,' ').trim();
/* an element's text with a space at the edges of the blocks in it; nl: what a line break becomes */
function flatText(el, skip, nl){ let s=''; for(const c of el.childNodes){ if(c.nodeType===3) s+= nl? c.nodeValue.replace(/\s+/g,' ') : c.nodeValue; else if(c.nodeType===1 && !(skip&&skip.has(c.localName))){ const b=BLOCK.has(c.localName); s+= nl&&c.localName==='br'? nl : (b?' ':'')+flatText(c,skip,nl)+(b?' ':''); } } return s; }
const mostlyLink=el=>{ const t=oneLine(flatText(el)); return !!t && oneLine([...el.querySelectorAll('a')].map(a=>flatText(a)).join(' ')).length>=t.length*.8; };
/* text that sits straight in a box, outside any paragraph, gets a paragraph of its own; page furniture (links, "Share", "Advertisement") doesn't */
const FURNITURE=/^(?:advertisement|sponsored|ad|share(?: this)?(?: article| story| post| page)?|print|save|email|tweet|pin(?: it)?|facebook|twitter|whatsapp|linkedin|copy link|(?:\d+ )?comments?|loading|read more|menu|search|close|skip to (?:main )?content|image|photo)?[\s.:…|·•]*$/i;
function wrapLoose(box){
  let run=[]; const put=()=>{ if(run.length){ const p=box.ownerDocument.createElement('p'); run[0].before(p); p.append(...run); if(FURNITURE.test(oneLine(flatText(p))) || mostlyLink(p)) p.replaceWith(...p.childNodes); } run=[]; };
  for(const c of [...box.childNodes]){
    if(c.nodeType!==1 && c.nodeType!==3) continue;
    const el=c.nodeType===1, inner=el && !!c.querySelector(ART_BLOCK);
    if(!el || (!inner && !c.matches(ART_BLOCK))){ run.push(c); continue; }
    put(); if(c.matches(ART_LEAF+',li') || (!inner && c.matches('blockquote,dt,dd,figcaption,address,caption'))) continue;
    wrapLoose(c); }
  put();
}
/* the text of an article, in order: headings, paragraphs, captions, list lines (numbered lists keep their numbers) and table rows; lines
   split by a break stay lines. Left out: lists and tables that are mostly links (menus, "read more"). */
function articleParas(root){
  const LISTS=new Set(['ul','ol']), paras=[], menus=new Map(), tables=new Map(), nums=new Map();
  const isMenu=l=>{ if(!menus.has(l)){ const it=[...l.children].filter(x=>x.localName==='li'); menus.set(l, it.filter(mostlyLink).length*2>it.length); } return menus.get(l); };
  const isData=t=>{ if(!tables.has(t)){ const cells=[...t.querySelectorAll('td,th')].map(c=>oneLine(flatText(c))); tables.set(t, !t.querySelector('table') && [...t.rows].some(r=>[...r.cells].filter(c=>oneLine(flatText(c))).length>1) && cells.every(c=>c.length<=300) && !mostlyLink(t)); } return tables.get(t); };
  const within=(el,sel)=>{ const x=el&&el.closest(sel); return x && root.contains(x)? x : null; };
  root.querySelectorAll(ART_LEAF+',li,blockquote,tr,dt,dd,caption,figcaption,address').forEach(el=>{
    const tag=el.localName, up=el.parentElement; if(!up || up.closest(ART_LEAF)) return;
    const table=within(el,'table'); if(table && isData(table)){ if(tag!=='tr' && tag!=='caption') return; } else if(tag==='tr') return;
    if(tag!=='li' && within(up,'li')) return;
    if(/^(?:blockquote|dt|dd|caption|figcaption|address)$/.test(tag) && el.querySelector(ART_BLOCK)) return;   /* its own paragraphs follow */
    if(tag==='tr'){ const t=[...el.cells].map(c=>oneLine(flatText(c))).filter(Boolean).join(' · '); if(t) paras.push({text:t}); return; }
    const t=oneLine(flatText(el, tag==='li'? LISTS : null)); if(!t) return;
    if(/^h[1-4]$/.test(tag)){ paras.push({text:t, heading:true, level:+tag[1]-1}); return; }
    if(/^h/.test(tag)){ paras.push({text:t, type:'h6'}); return; }   /* the smallest headings aren't chapters */
    if(tag==='li'){
      const l=up.closest('ul,ol'); if(l && isMenu(l) && (t.length<25 || mostlyLink(el))) return;
      const p={text:t, type:'li'}; let d=0; for(let x=l&&l.parentElement&&l.parentElement.closest('ul,ol'); x && root.contains(x); x=x.parentElement&&x.parentElement.closest('ul,ol')) d++; if(d) p.d=Math.min(3,d);
      if(l && l.localName==='ol' && !listNoNum(l)){ const v=parseInt(el.getAttribute('value'),10), st=parseInt(l.getAttribute('start'),10), n=!isNaN(v)? v : nums.has(l)? nums.get(l)+1 : isNaN(st)? 1 : st; nums.set(l,n); p.text=n+'. '+t; p.o=1; }
      paras.push(p); return; }
    const pre=tag==='pre', quote=!!within(el,'blockquote');
    const lines=(pre? [...el.querySelectorAll('br')].reduce((x,b)=>(b.replaceWith('\n'),x),el).textContent : flatText(el,null,'\n')).split('\n').map(oneLine);
    for(let k=0;k<lines.length;k++) if(lines[k]) paras.push({text:lines[k], type:pre?'pre':'p', quote, v:!pre && !!(lines[k-1]||lines[k+1]), g:pre && k>0 && !lines[k-1]});
  });
  return paras;
}
/* picks the container holding the most paragraph text and reads it. What only looks like page furniture by its name (a form, a class with
   "cookie", "promo", "related"…) stays when it holds the article itself */
function extractArticle(html, url){
  const doc=new DOMParser().parseFromString(html, 'text/html');
  const metaC=(sel)=>(doc.querySelector(sel)?.getAttribute('content')||'').trim();
  const title=oneLine(metaC('meta[property="og:title"]')||metaC('meta[name="twitter:title"]')||(doc.querySelector('head > title')?.textContent||''));
  const body=doc.body||doc.documentElement, MAIN='h1,main,[role="main"],[itemprop="articleBody"]';
  const size=el=>{ let n=oneLine(el.textContent).length; el.querySelectorAll('a').forEach(a=>{ n-=oneLine(a.textContent).length; }); return Math.max(0,n); };
  const holdsMain=(el,all)=>el.contains(body) || ((el.matches(MAIN)||!!el.querySelector(MAIN)) && size(el)>=all*.25);
  const outer=L=>L.filter(el=>!L.some(x=>x!==el && x.contains(el)));
  doc.querySelectorAll('script,style,noscript,template,svg,iframe,button,select,textarea,nav,footer,aside').forEach(el=>el.remove());
  let all=size(body);
  doc.querySelectorAll('.sidebar,.menu,.nav,.ads,.advert,.social,.share,.comments,#comments').forEach(el=>{ if(!holdsMain(el,all)) el.remove(); });
  all=size(body);
  const byClass=re=>[...body.querySelectorAll('[class]')].filter(el=>re.test(el.getAttribute('class')));
  const name=w=>new RegExp('(?:^|[\\s_-])'+w+'|[a-z]'+w[0].toUpperCase()+w.slice(1));
  for(const L of [[...doc.querySelectorAll('form')], [...doc.querySelectorAll('header')].filter(el=>!el.closest('article')),
    [...doc.querySelectorAll('[hidden],[aria-hidden="true"],[style*="display:none"],[style*="display: none"],.sr-only,.visually-hidden,.screen-reader-text')],
    byClass(/cookie/i).filter(el=>{ const t=el.textContent; return t.length<1500 && /\b(?:accept|consent|privacy|preferences|we use|uses cookies)\b/i.test(t); }),
    ...['related','subscribe','newsletter','promo(?!nt)'].map(w=>byClass(name(w)))]){
    const O=outer(L.filter(el=>el.isConnected && size(el)<all*.5 && !holdsMain(el,all))), sum=O.reduce((n,el)=>n+size(el),0);
    if(sum<all*.5) O.forEach(el=>el.remove()); }   /* half the page or more, alone or together: that is the article */
  wrapLoose(body);
  const pLen=(el)=>{ let n=0; el.querySelectorAll('p').forEach(p=>{ n+=p.textContent.trim().length; }); return n; };
  const cands=[...new Set(doc.querySelectorAll('[itemprop="articleBody"],.entry-content,.post-content,.post-body,.article-body,.article-content,.story-body,.c-entry-content,article,main,[role="main"],.post,.entry,.content,#content'))];
  let best=0; const scored=cands.map(c=>{ const sc=pLen(c); if(sc>best) best=sc; return [c,sc]; });
  let root=body;
  if(best>=200){ let tight=Infinity; for(const [c,sc] of scored){ if(sc>=best*0.85){ const len=c.textContent.length; if(len<tight){ tight=len; root=c; } } } }
  const h1=oneLine((root.querySelector('h1')||doc.querySelector('h1'))?.textContent||'');
  const paras=articleParas(root), textLen=paras.reduce((n,p)=>n+(p.heading?0:p.text.length),0);
  let out=fromParagraphs(paras);
  if(textLen<300){ const ctx=newCtx(false); walkHTML(root,ctx,''); if(ctx.words.length>out.words.length) out={words:ctx.words, ends:ctx.ends, blocks:ctx.blocks, wf:ctx.wf, chapters:headChapters(ctx)}; }   /* hardly any text: take all there is */
  const byline=[metaC('meta[name="author"]'),metaC('meta[property="article:author"]'),metaC('meta[name="byl"]').replace(/^by\s+/i,'')].find(x=>x&&!/^https?:/i.test(x))||'';
  const subjects=[...new Set([...doc.querySelectorAll('meta[property="article:tag"],meta[property="article:section"]')].map(m=>(m.getAttribute('content')||'').trim()).concat(metaC('meta[name="keywords"]').split(',').map(x=>x.trim())).filter(x=>x&&x.length<=40))].slice(0,12);
  return {title:title||h1.slice(0,120), author:byline.slice(0,80), subjects, ...out};
}
/* a link to a plain text or Markdown file is read like the file */
function linkedText(html, url){
  let name=new URL(url).pathname.split('/').pop()||''; try{ name=decodeURIComponent(name); }catch(e){}
  const ext=(/\.(txt|text|md|markdown)$/i.exec(name)||[])[1]; if(!ext || /<(?:!doctype|html|head|body)\b/i.test(html.slice(0,3000))) return null;
  return {title:name.replace(/\.[^.]+$/,''), kind:/^m/i.test(ext)?'md':'text', ...(/^m/i.test(ext)? fromMarkdown(html) : fromPlainText(html))};
}
function mdInline(t){
  const keep=[], hold=h=>'\u0001'+(keep.push(h)-1)+'\u0002';
  t=t.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g,(m,q,c)=>hold('<code>'+esc(c.trim())+'</code>')).replace(/\\([!-\/:-@\[-`{-~])/g,(m,c)=>hold(esc(c)))
    .replace(/<br\s*\/?>/gi,()=>hold('<br>')).replace(/<((?:https?:\/\/|mailto:)[^\s>]+)>/g,'$1');
  t=t.replace(/!\[([^\]]*)\]\((?:[^()\s]|\([^()]*\))*(?:\s+"[^"]*")?\)/g,'$1').replace(/\[([^\[\]]+)\]\((?:[^()\s]|\([^()]*\))*(?:\s+["'][^"']*["'])?\)/g,'$1').replace(/\[([^\[\]]+)\]\[[^\]]*\]/g,'$1');
  t=esc(t);
  const W='[\\p{L}\\p{N}]';
  t=t.replace(/\*\*\*(?=\S)([\s\S]*?\S)\*\*\*/g,'<strong><em>$1</em></strong>').replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g,'<strong>$1</strong>').replace(new RegExp('(?<!'+W+')__(?=\\S)([\\s\\S]*?\\S)__(?!'+W+')','gu'),'<strong>$1</strong>')
    .replace(/\*(?=[^\s*])([^*]*[^\s*])\*/g,'<em>$1</em>').replace(new RegExp('(?<!'+W+')_(?=[^\\s_])([^_]*[^\\s_]|[^\\s_])_(?!'+W+')','gu'),'<em>$1</em>').replace(/\*([^\s*])\*/g,'<em>$1</em>').replace(/~~(?=\S)([\s\S]*?\S)~~/g,'$1');
  for(let n=0;n<3 && /\u0001/.test(t);n++) t=t.replace(/\u0001(\d+)\u0002/g,(m,k)=>keep[k]);
  return t;
}
const MD_REF=['\u0003','\u0004'];   /* a footnote's number, until it's made a link */
function mdBlocks(L){
  let h='', para=[]; const ITEM=/^( {0,3})([-*+]|\d{1,9}[.)])( +|$)(.*)$/, HR=/^ {0,3}([-*_])[ ]*(?:\1[ ]*){2,}$/, FENCE=/^ {0,3}(`{3,}|~{3,})/, HEAD=/^ {0,3}(#{1,6})(?:\s+(.*?))?(?:\s+#+)?\s*$/;
  const text=ls=>mdInline(ls.map((x,k)=>k<ls.length-1? x.trimStart().replace(/ {2,}$|\\$/,'<br>') : x.trim()).join('\n'));
  const flush=()=>{ if(para.length){ h+='<p>'+text(para)+'</p>'; para=[]; } };
  for(let k=0;k<L.length;k++){
    const l=L[k]; let m;
    if(!l.trim()){ flush(); continue; }
    if((m=FENCE.exec(l))){ flush(); const c=[], f=m[1]; for(k++; k<L.length && !(new RegExp('^ {0,3}'+f[0]+'{'+f.length+',}\\s*$')).test(L[k]); k++) c.push(L[k]); h+='<pre><code>'+esc(c.join('\n'))+'</code></pre>'; continue; }
    if((m=HEAD.exec(l))){ flush(); const n=Math.min(6,m[1].length+1); if(m[2]) h+=`<h${n}>${mdInline(m[2])}</h${n}>`; continue; }
    if(para.length && /^ {0,3}(=+|-+)\s*$/.test(l)){ const n=l.includes('=')? 2 : 3, t=text(para); para=[]; h+=`<h${n}>${t}</h${n}>`; continue; }
    if(HR.test(l)){ flush(); h+='<hr>'; continue; }
    if(/^ {0,3}>/.test(l)){ flush(); const q=[]; for(; k<L.length && (/^ {0,3}>/.test(L[k]) || (L[k].trim() && !ITEM.test(L[k]) && !HEAD.test(L[k]) && !FENCE.test(L[k]))); k++) q.push(L[k].replace(/^ {0,3}> ?/,'')); k--; h+='<blockquote>'+mdBlocks(q)+'</blockquote>'; continue; }
    if((m=ITEM.exec(l)) && !(para.length && (!m[4].trim() || (/^\d/.test(m[2]) && parseInt(m[2])!==1)))){
      flush(); const ol=/^\d/.test(m[2]), same=x=>x && (ol? /^\d+/.test(x[2]) && x[2].slice(-1)===m[2].slice(-1) : x[2]===m[2]), items=[]; let cur=null, w=0;
      for(; k<L.length; k++){ const x=L[k], y=ITEM.exec(x), ind=/^ */.exec(x)[0].length;
        if(cur && x.trim() && ind>=w){ cur.push(x.slice(w)); continue; }
        if(y && !HR.test(x)){ if(items.length && !same(y)) break; w=y[1].length+y[2].length+Math.min(4,Math.max(1,y[3].length)); cur=[y[4].replace(/^\[ \]\s+/,'☐ ').replace(/^\[[xX]\]\s+/,'☑ ')]; items.push(cur); continue; }
        if(!x.trim()){ let q=k+1; while(q<L.length && !L[q].trim()) q++; const z=L[q]; if(z==null) break; const zi=/^ */.exec(z)[0].length; if(zi>=w || same(ITEM.exec(z))){ cur.push(''); continue; } break; }
        if(L[k-1].trim() && !HEAD.test(x) && !FENCE.test(x) && !HR.test(x) && !/^ {0,3}>/.test(x)){ cur.push(x.trim()); continue; }   /* a wrapped line of the same item */
        break; }
      k--; h+=(ol? `<ol start="${parseInt(m[2])}">` : '<ul>')+items.map(it=>'<li>'+mdBlocks(it).replace(/^<p>([\s\S]*?)<\/p>/,'$1 ')+'</li>').join('')+(ol?'</ol>':'</ul>'); continue; }
    if(!para.length && /\|/.test(l) && /^ {0,3}\|?[ :]*-+[ :|-]*$/.test(L[k+1]||'') && /\|/.test(L[k+1])){   /* a table: one line for each row */
      const row=x=>'<p>'+x.trim().replace(/^\||\|$/g,'').split('|').map(c=>mdInline(c.trim())).filter(Boolean).join(' · ')+'</p>'; h+=row(l); for(k+=2; k<L.length && /\|/.test(L[k]); k++) h+=row(L[k]); k--; continue; }
    if(!para.length && /^(?: {4}|\t)/.test(l)){ const c=[]; for(; k<L.length && (/^(?: {4}|\t)/.test(L[k])||!L[k].trim()); k++) c.push(L[k].replace(/^(?: {4}|\t)/,'')); k--; h+='<pre><code>'+esc(c.join('\n').trimEnd())+'</code></pre>'; continue; }
    if(!para.length && /^ {0,3}\[(?!\^)[^\]]+\]:\s*(?:<[^>]*>|(?:[a-z][\w+.-]*:|[.\/#]|[\w-]+(?:\.[\w-]+)*\/|[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}(?=[\s:?#]|$))\S*)(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*$/i.test(l)) continue;   /* where a link goes; any other line with a label is text */
    para.push(l);
  }
  flush(); return h;
}
function fromMarkdown(text){
  text=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').replace(/\u00a0/g,' ').replace(/[\u0001-\u0004]/g,'').replace(/^---\n[\s\S]*?\n(?:---|\.\.\.)\n/,m=>/^[\w-]+\s*:/m.test(m)? '' : m).replace(/<!--[\s\S]*?-->/g,'');
  /* footnotes: [^1] in the text, "[^1]: …" anywhere below; they become a list at the end, linked like a book's notes */
  const src=text.split('\n').map(l=>l.replace(/\t/g,'    ')), L=[], fn=new Map(); let fence='';
  for(let k=0;k<src.length;k++){ const f=/^ {0,3}(`{3,}|~{3,})/.exec(src[k]), m=!fence && !f && /^ {0,3}\[\^([^\]\s]+)\]:\s*(.*)$/.exec(src[k]);
    if(f) fence= !fence? f[1][0] : fence===f[1][0]? '' : fence;
    if(!m || fn.has(m[1])){ L.push(src[k]); continue; }
    const t=[m[2]]; while(k+1<src.length && ((src[k+1].trim() && !/^ {0,3}(?:\[[^\]]+\]:|#{1,6}\s|[-*+] |>|`{3}|~{3})/.test(src[k+1]) && t[t.length-1]) || /^ {4}/.test(src[k+1]) || (!src[k+1].trim() && /^ {4}\S/.test(src[k+2]||'')))) t.push(src[++k].replace(/^ {1,4}/,''));
    fn.set(m[1],{n:0,t}); L.push(''); }
  let last=0; const ref=(all,id)=>{ const x=fn.get(id); if(!x) return all; if(!x.n) x.n=++last; return MD_REF[0]+x.n+MD_REF[1]; };
  const refs=h=>h.replace(/<(pre|code)>[\s\S]*?<\/\1>|\[\^([^\]\s]+)\]/g,(all,c,id)=>c? all : ref(all,id)).replace(/\u0003(\d+)\u0004/g,'<sup><a role="doc-noteref" href="#fn$1">$1</a></sup>');
  let html=refs(mdBlocks(L)), notesHTML='', done=new Set();
  for(let more=true; more;){ more=false; for(const x of [...fn.values()].sort((a,b)=>(a.n||1e9)-(b.n||1e9))) if(!done.has(x)){ if(!x.n) x.n=++last; done.add(x); more=true; notesHTML+=`<div id="fn${x.n}">`+refs(mdBlocks(x.t)).replace(/^(?:<p>)?/,m=>m+x.n+'. ')+'</div>'; break; } }
  const d=new DOMParser().parseFromString('<body>'+html+(notesHTML?'<hr>'+notesHTML:'')+'</body>','text/html'), ctx=newCtx(true); ctx.images=null; walkHTML(d.body,ctx,'');
  const heads=ctx.blocks.filter(b=>/^h/.test(b.t)), top=Math.min(...heads.map(b=>+b.t[1]));
  return {words:ctx.words, ends:ctx.ends, blocks:ctx.blocks, wf:ctx.wf, breaks:ctx.breaks, notes:resolveNotes(ctx,f=>ctx.anchors[f]), chapters:heads.map(b=>({t:plainText(ctx.words,ctx.wf,b.s,b.e-1).slice(0,100), i:b.s, d:+b.t[1]-top}))};
}
async function parseFile(file, onP){
  const name=file.name||'Document'; const ext=(name.split('.').pop()||'').toLowerCase();
  (onP||(()=>{}))('Opening “'+name+'”…', 3);
  const buf=await file.arrayBuffer(); const head=new Uint8Array(buf.slice(0,5));
  const isZip=head[0]===0x50&&head[1]===0x4B; const isPdf=head[0]===0x25&&head[1]===0x50&&head[2]===0x44&&head[3]===0x46;
  if(ext==='epub'||(isZip&&ext!=='docx')) return parseEpub(buf,name,onP);
  if(ext==='pdf'||isPdf) return parsePdf(buf,name,onP);
  if(ext==='docx') throw new Error('Word files aren’t supported yet. Open the document, copy the text, and use Paste text.');
  const isHtml=/^(html?|xhtml)$/.test(ext), text=decodeText(buf, isHtml);
  if(isHtml){ const d=new DOMParser().parseFromString(text,'text/html'); const ctx=newCtx(false); walkHTML(d.body,ctx,''); return {title:(d.title||name.replace(/\.[^.]+$/,'')).trim(), kind:'web', words:ctx.words, ends:ctx.ends, blocks:ctx.blocks, wf:ctx.wf, breaks:ctx.breaks, chapters:headChapters(ctx)}; }
  const title=name.replace(/\.[^.]+$/,'');
  if(ext==='md'||ext==='markdown') return {title, kind:'md', ...fromMarkdown(text)};
  return {title, kind:'text', ...fromPlainText(text)};
}
