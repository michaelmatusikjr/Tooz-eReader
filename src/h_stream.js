/* ---------- live reading as one unbroken stream (Dec 30) ----------
   iOS stops a locked web app the moment its audio stops, so changing to the next clip from the page fails when the phone is
   locked. Here one <audio> element plays a ManagedMediaSource (iOS 17.1 and later) that never ends: each sentence is added
   behind the last while it plays, up to a minute ahead. If the voice falls behind, silence is added, so the sound never stops.
   The speech goes in as uncompressed FLAC in fragmented MP4 (what Safari accepts there that needs no encoder).
   Without ManagedMediaSource, or if the stream doesn't start on a phone, natPlayNext (h_voice.js) plays clips as before. */
const ST_TYPE='audio/mp4; codecs="fLaC"', ST_BS=576, ST_AHEAD=60;
/* off since Dec 30: on Mick's iPhone it played without any sound. Tests turn it on. */
const stOn=()=>!!window.__toozStream;
function stCan(){ try{ return stOn() && !NAT.noStream && !!window.ManagedMediaSource && ManagedMediaSource.isTypeSupported(ST_TYPE); }catch(e){ return false; } }

/* ---- FLAC frames and MP4 boxes ---- */
const CRC8=new Uint8Array(256), CRC16=new Uint16Array(256);
for(let k=0;k<256;k++){ let a=k, b=k<<8; for(let q=0;q<8;q++){ a=a&128?(a<<1)^7:a<<1; b=b&32768?(b<<1)^0x8005:b<<1; } CRC8[k]=a; CRC16[k]=b; }
/* n frames of ST_BS samples from x (silence once x runs out); returns the bytes and each frame's size */
function flacFrames(x, n, no){
  const out=new Uint8Array(n*(ST_BS*2+16)), sizes=[]; let o=0;
  for(let f=0;f<n;f++){
    const s=o, from=f*ST_BS, quiet=from>=x.length; let num=no+f;
    out[o++]=0xFF; out[o++]=0xF8; out[o++]=0x20; out[o++]=0x08;   /* fixed size, 576 samples, rate from the header, mono, 16 bit */
    if(num<0x80) out[o++]=num;
    else { let len=2; while(num>=2**(5*len+1)) len++; out[o++]=((0xFF00>>len)&0xFF)|Math.floor(num/2**(6*(len-1))); for(let q=len-2;q>=0;q--) out[o++]=0x80|(Math.floor(num/2**(6*q))&63); }
    let c=0; for(let q=s;q<o;q++) c=CRC8[c^out[q]]; out[o++]=c;
    if(quiet){ out[o++]=0; out[o++]=0; out[o++]=0; }
    else { out[o++]=2; for(let q=0;q<ST_BS;q++){ const v=from+q<x.length? x[from+q] : 0; out[o++]=(v>>8)&255; out[o++]=v&255; } }
    let d=0; for(let q=s;q<o;q++) d=((d<<8)&0xFFFF)^CRC16[(d>>8)^out[q]]; out[o++]=d>>8; out[o++]=d&255;
    sizes.push(o-s);
  }
  return {data:out.subarray(0,o), sizes};
}
const u16=v=>[(v>>8)&255,v&255], u32=v=>[(v>>>24)&255,(v>>>16)&255,(v>>>8)&255,v&255], zeros=n=>new Array(n).fill(0);
function box(type,...parts){ const b=parts.flat(); return [...u32(b.length+8), ...[...type].map(c=>c.charCodeAt(0)), ...b]; }
function stInit(sr){
  const M=[...u32(65536),...zeros(12),...u32(65536),...zeros(12),...u32(0x40000000)];
  const info=[...u16(ST_BS),...u16(ST_BS),...zeros(6),(sr>>12)&255,(sr>>4)&255,(sr&15)<<4,0xF0,...zeros(4),...zeros(16)];
  const entry=box('fLaC',zeros(6),u16(1),zeros(8),u16(1),u16(16),zeros(4),u32(sr*65536),box('dfLa',zeros(4),[0x80,0,0,34],info));
  return new Uint8Array([
    ...box('ftyp',[...'iso5'].map(c=>c.charCodeAt(0)),u32(512),[...'iso5iso6mp41'].map(c=>c.charCodeAt(0))),
    ...box('moov',
      box('mvhd',zeros(12),u32(sr),u32(0),u32(65536),u16(256),zeros(10),M,zeros(24),u32(2)),
      box('trak',
        box('tkhd',[0,0,0,7],zeros(8),u32(1),zeros(4),u32(0),zeros(8),zeros(4),u16(256),zeros(2),M,zeros(8)),
        box('mdia',
          box('mdhd',zeros(12),u32(sr),u32(0),u16(0x55C4),u16(0)),
          box('hdlr',zeros(8),[...'soun'].map(c=>c.charCodeAt(0)),zeros(12),[0]),
          box('minf',box('smhd',zeros(8)),box('dinf',box('dref',zeros(4),u32(1),box('url ',[0,0,0,1]))),
            box('stbl',box('stsd',zeros(4),u32(1),entry),box('stts',zeros(8)),box('stsc',zeros(8)),box('stsz',zeros(12)),box('stco',zeros(8)))))),
      box('mvex',box('trex',zeros(4),u32(1),u32(1),u32(ST_BS),u32(0),u32(0))))]);
}
function stFrag(F, at, no){   /* at: where it starts, in samples */
  const moof=off=>box('moof',box('mfhd',zeros(4),u32(no)),box('traf',box('tfhd',[0,2,0,0],u32(1)),
    box('tfdt',[1,0,0,0],u32(Math.floor(at/2**32)),u32(at>>>0)),box('trun',[0,0,2,1],u32(F.sizes.length),u32(off),F.sizes.flatMap(u32))));
  const h=moof(moof(0).length+8), out=new Uint8Array(h.length+8+F.data.length);
  out.set(h); out.set([...u32(F.data.length+8),109,100,97,116],h.length); out.set(F.data,h.length+8); return out;
}

/* ---- the stream ---- */
function stDrop(){ const st=NAT.st; NAT.st=null; if(st) try{ URL.revokeObjectURL(st.url); }catch(e){} }
function stOpen(){
  if(NAT.st) return NAT.st;
  const a=natAudio(), ms=new ManagedMediaSource(), st=NAT.st={ms, sb:null, q:[], sr:0, at:0, no:0, dirty:false, from:0, moved:false, last:-1, still:0, tries:0};
  st.url=URL.createObjectURL(ms);
  ms.addEventListener('sourceopen',()=>{ if(st.sb||NAT.st!==st) return;
    try{ ms.duration=360000; st.sb=ms.addSourceBuffer(ST_TYPE); st.sb.addEventListener('updateend',()=>stPump(st)); stPump(st); }catch(e){ stFail(st,true); } });
  ms.addEventListener('sourceclose',()=>{ if(NAT.st===st && st.sb) stFail(st); });
  a.onended=null; a.disableRemotePlayback=true;   /* a managed source only opens with this */
  a.src=st.url; a.defaultPlaybackRate=a.playbackRate=1;
  if(!NAT.stEv){ NAT.stEv=true; for(const ev of ['timeupdate','waiting']) a.addEventListener(ev,()=>stTick());
    a.addEventListener('error',()=>{ if(NAT.st && a.error) stFail(NAT.st); }); }
  return st;
}
/* the phone wouldn't play it: open it again, or go back to clips if it never played at all */
function stFail(st, never){
  if(NAT.st!==st) return;
  if(never || !st.moved || ++NAT.stFails>3) NAT.noStream=true;
  stDrop(); const i=TTS.cur>=0?TTS.cur:R.pos;
  if(TTS.on && TTS.nat && !TTS.ab && TTS.clip){ TTS.seq++; natSpeakFrom(i, TTS.seq); }
}
NAT.stFails=0;
function stPump(st){
  if(NAT.st!==st || !st.sb || st.sb.updating || st.ms.readyState!=='open') return;
  const op=st.q[0]; if(!op) return;
  try{ if(op.b) st.sb.appendBuffer(op.b); else st.sb.remove(op.from, op.to); st.q.shift(); }
  catch(e){
    if(e.name==='QuotaExceededError'){ const t=NAT.audio.currentTime; if(t-st.from>3){ st.from=t-1; st.q.unshift({from:0,to:t-1}); stPump(st); } return; }   /* full: drop what was heard; else try again on the next tick */
    stFail(st);
  }
}
/* add samples (Int16) and then silence, up to len samples in all; returns how much it came to */
function stAdd(st, x, len){
  const n=Math.max(1,Math.ceil(len/ST_BS));
  if(!st.no) st.q.push({b:stInit(st.sr)});
  st.q.push({b:stFrag(flacFrames(x,n,st.at/ST_BS), st.at, ++st.no), t:st.at}); st.at+=n*ST_BS; st.dirty=true; stPump(st);
}
/* forget what is waiting and carry on further along the same stream (a skip, a jump, play after pause) */
function stReset(st){
  TTS.clip=null; if(!st.dirty) return;
  const a=NAT.audio; st.dirty=false; st.q=st.q.filter(op=>op.b && op.t===undefined);   /* the header still has to go in */
  st.q.push({from:0,to:Infinity}); st.at=(Math.ceil(Math.max(st.at, a.currentTime*st.sr)/ST_BS)+1)*ST_BS; st.from=st.at/st.sr; st.still=0;
  try{ a.currentTime=st.at/st.sr+0.001; }catch(e){}
  stPump(st);
}
const stAheadS=st=> st.sr? st.at/st.sr-NAT.audio.currentTime : 0;
const stHidden=()=>document.hidden;
function stPlay(seq){ const p=NAT.audio.play(); p&&p.catch(e=>{ if(e.name==='NotAllowedError' && seq===TTS.seq && TTS.on){ ttsStop(); toast('Couldn’t play the voice. Tap the speaker to try again.'); } }); }
function stSpeakFrom(i, seq){
  const st=stOpen(); if(NAT.st!==st) return;
  stReset(st); TTS.ab=false; TTS.kq=[]; TTS.knext=i;
  TTS.clip={seq, segs:[], q:0, done:0, stream:true, cut:null};
  TTS.part=()=>{ const K=TTS.clip; if(!K||!K.segs.length) return; stCount(K,K.q); const g=K.segs[K.q], ms=(Math.min(NAT.audio.currentTime,g.end)-g.t0)*1000; if(ms>0) recordStats(ms, Math.max(0,TTS.cur-g.c.i)); };
  ttsMark(i); natMedia(); clearInterval(TTS.kt); TTS.kt=setInterval(()=>{ if(seq!==TTS.seq){ clearInterval(TTS.kt); return; } stTick(true); },100);
  natFill(seq); stFeed(seq); stPlay(seq); stTick();
}
function stCount(K, upTo){ while(K.done<upTo){ const g=K.segs[K.done++], ms=(g.end-g.t0)*1000, w=g.c.j-g.c.i; recordStats(Math.max(500,ms), w); ttsLearn(w, ms); } }
/* every sentence that is ready goes into the stream; called as each one is made, so it doesn't wait on slowed-down timers */
function stFeed(seq){
  const K=TTS.clip; if(!TTS.on || seq!==TTS.seq || !K || !K.stream || !NAT.st) return;
  const st=NAT.st;
  while(TTS.kq.length && TTS.kq[0].ready && (!st.sr || stAheadS(st)<ST_AHEAD)){
    const c=TTS.kq[0]; if(abPartAt(c.i) && !stHidden()) break;   /* downloaded from here: change over when the voice gets there (not while locked) */
    TTS.kq.shift(); if(!c.buf) continue;
    const sr=new DataView(c.buf).getUint32(24,true)||22050;
    if(st.sr && st.sr!==sr){ stDrop(); natSpeakFrom(c.i, seq); return; }   /* a voice with another sample rate needs its own stream */
    st.sr=sr; NAT.sr=sr; const x=new Int16Array(c.buf,44,Math.floor((c.buf.byteLength-44)/2)), t0=st.at/sr;
    stAdd(st, x, x.length+sr*natPauseFor(c)/natRate()/1000);
    K.segs.push({c, t0, sdur:x.length/sr, end:st.at/sr}); c.buf=null;
  }
  natFill(seq);
}
function stError(e, c, seq){
  if(!TTS.on || seq!==TTS.seq || !TTS.clip || !TTS.clip.stream) return;
  const q=TTS.kq.indexOf(c); if(q<0) return;   /* replaced after a speed change */
  const st=NAT.st; if((e.message==='cancelled'||e.message==='stopped') && st && ++st.tries<4){ TTS.kq.length=q; TTS.knext=c.i; natFill(seq); return; }
  ttsStop(); toast('The natural voice stopped: '+e.message);
}
function stTick(timer){
  const K=TTS.clip, st=NAT.st, a=NAT.audio; if(!TTS.on || !K || !K.stream || K.seq!==TTS.seq || !st) return;
  const seq=TTS.seq, t=a.currentTime, S_=K.segs;
  stFeed(seq); if(TTS.clip!==K) return;
  if(!st.sr && stHidden()) st.sr=NAT.sr||22050;
  const more=TTS.kq.length && !(abPartAt(TTS.kq[0].i) && !stHidden()), low=stHidden()?2.5:0.3;
  if(st.sr && more && !a.paused && (S_.length||stHidden()) && stAheadS(st)<low) stAdd(st, new Int16Array(0), st.sr*(stHidden()?2:0.4));
  if(t-st.from>45){ st.from=t-10; st.q.push({from:0,to:t-10}); }
  stPump(st);
  if(t!==st.last){ if(st.last>=0 && t-st.last>0 && t-st.last<3) st.moved=true; st.last=t; st.still=0; }
  else if(timer && S_.length && (!a.paused||!st.moved) && ++st.still>(stHidden()?6:50)){ st.still=0;
    if(st.moved && ++NAT.stFails<4){ TTS.seq++; natSpeakFrom(TTS.cur>=0?TTS.cur:R.pos, TTS.seq); } else stFail(st,!st.moved); return; }   /* sound was dropped (short of memory), or never started */
  if(!S_.length){ if(!TTS.kq.length && TTS.knext>=R.n){ ttsStop(); toast('Finished reading aloud'); } else if(TTS.kq.length && !more) natSpeakFrom(TTS.kq[0].i, seq); return; }
  let q=K.q; while(q+1<S_.length && S_[q+1].t0<=t) q++;
  if(q!==K.q){ K.q=q; stCount(K,q); natMedia(); }
  const g=S_[q], f=g.sdur? Math.min(1,Math.max(0,(t-g.t0)/g.sdur)) : 0, cum=g.c.cum;
  if(q===S_.length-1 && !more && t>=g.t0+g.sdur-0.03 && (!TTS.kq.length || TTS.kq[0].ready)){
    stCount(K,q+1); TTS.part=null;
    if(TTS.kq.length) natSpeakFrom(TTS.kq[0].i, seq); else { ttsStop(); toast('Finished reading aloud'); }
    return;
  }
  let k=0; while(k+1<cum.length && cum[k+1]<=f) k++;
  if(R.wf && (R.wf[g.c.i+k]&F_N)) return;
  if(g.c.i+k!==TTS.cur) ttsMark(g.c.i+k);
}
/* a new speed: take out what was made at the old one, after the sentence being read (or the next, when it is nearly over) */
function stCut(K){
  const st=NAT.st, S_=K.segs; if(!st) return null;
  const t=NAT.audio.currentTime; let q=0; while(q+1<S_.length && S_[q+1].t0<=t) q++;
  if(q+2<S_.length && S_[q].end-t<1.2) q++;
  if(q+1>=S_.length) return null;
  const nx=S_[q+1], at=Math.round(nx.t0*st.sr);
  S_.length=q+1; st.q=st.q.filter(op=>!(op.b && op.t>=at)); st.q.push({from:nx.t0,to:Infinity}); st.at=at; stPump(st);
  return nx.c.i;
}
/* back in the app: show the word being read, or where it got to; if a call or another app stopped the sound for good, show it as paused */
document.addEventListener('visibilitychange',async()=>{
  if(document.hidden || !R.meta || !R.mode) return;
  if(TTS.away){ TTS.away=false; for(const w of document.querySelectorAll('#v-reader .tts')) w.classList.remove('tts');
    if(TTS.on && TTS.cur>=0) ttsMark(TTS.cur); else if(R.mode==='pages') await pgShow(R.pos); else if(R.mode==='scroll') await scShow(R.pos); }
  if(!TTS.on || !TTS.nat) return;
  requestWake();
  if(TTS.ab || (TTS.clip&&TTS.clip.stream)) setTimeout(()=>{ if(TTS.on && !document.hidden && NAT.audio.paused && !NAT.audio.ended) ttsPlayPause(); },1200);
});
