const $=s=>document.querySelector(s);
const p2=n=>String(n).padStart(2,"0");
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=hm=>{let[h,m]=hm.split(":").map(Number);const ap=h>=12?t("pm"):t("am");h=h%12||12;return`${h}:${p2(m)} ${ap}`};
// time range, or a placeholder when the event has no public time yet
const when=e=>e.start?`${fmt(e.start)} – ${fmt(e.end)}`:(e.track==="invite"?t("timeInvite"):e.track==="mystery"?"??:??":t("timeSoon"));
// events with a wishlist open the sheet (it has the Luma button); the rest go straight to Luma
const direct=e=>!!e.url&&!e.wishlist;
const badge=e=>e.url?t("openShort"):e.track==="invite"?t("inviteShort"):e.track==="mystery"?t("mysteryShort"):"";
const TRACK_COLOR={builders:"#614AFC",teams:"#17784A",community:"#E5404C",invite:"#E5404C",mystery:"#16131F"};
const dow=d=>t("days")[new Date(YEAR,MONTH,d).getDay()];
// "jue 03.12" / "Thu 12.03"
const dateShort=d=>LANG==="en"?`${dow(d).slice(0,3)} ${p2(MONTH+1)}.${p2(d)}`:`${dow(d).slice(0,3)} ${p2(d)}.${p2(MONTH+1)}`;
// "jueves 10 de diciembre" / "Thursday, December 10"
const dateLong=d=>LANG==="en"?`${dow(d)}, ${t("monthLong")} ${d}`:`${dow(d)} ${d} de ${t("monthLong")}`;
// "03 dic" / "Dec 03"
const dayMonth=(d,pad=true)=>{const n=pad?p2(d):d;return LANG==="en"?`${t("monthShort")} ${n}`:`${n} ${t("monthShort")}`;};
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
let seed=21; const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;

/* ===== Countdown to Christmas ===== */
function renderCountdown(){const d=Math.ceil((new Date(YEAR,11,25)-new Date())/864e5);$("#cd").textContent=d>0?t("days_n")(d):t("today");}

/* ===== Dotted pine tree (svg) ===== */
function pine(h,color,ornaments){
  const rows=Math.round(h/9), w=h*.62; let s="";
  for(let r=0;r<rows;r++){
    const y=6+r*9, half=2+(w/2-2)*(r/(rows-1)), n=Math.max(1,Math.round(half*2/8));
    for(let i=0;i<=n;i++){
      const x=w/2-half+(n?i*(half*2/n):half), e=Math.abs(x-w/2)/(half||1);
      const orn=ornaments&&rnd()<.12&&r>1;
      s+=`<circle cx="${x.toFixed(1)}" cy="${y}" r="${(orn?3.2:Math.max(1.1,3.4*(1-e*.65))).toFixed(1)}" fill="${orn?(rnd()<.5?"#E5404C":"#614AFC"):color}"/>`;
    }
  }
  const tr=rows*9+6;
  s+=`<rect x="${w/2-3}" y="${tr-2}" width="6" height="10" fill="#16131F"/>`;
  return `<svg class="pine" width="${w}" height="${tr+8}" viewBox="0 0 ${w} ${tr+8}">${s}</svg>`;
}

/* ===== Snowy house ===== */
function house(){
  const w=Math.round(64+rnd()*36), roof=["#E5404C","#17784A","#614AFC"][Math.floor(rnd()*3)], twoWin=rnd()<.6;
  const win=(x)=>`<rect class="win" x="${x}" y="62" width="16" height="15" fill="#F4C542" stroke="#16131F" stroke-width="2"/><path d="M${x+8} 62 V77 M${x} 69.5 H${x+16}" stroke="#16131F" stroke-width="1.4"/>`;
  return `<svg class="house" width="${w}" height="${Math.round(w*1.4)}" viewBox="0 -34 100 140">
    <circle class="smoke" cx="74" cy="6" r="4" fill="#16131F" opacity=".5"/>
    <circle class="smoke" cx="76" cy="0" r="5" fill="#16131F" opacity=".4" style="animation-delay:-1.1s"/>
    <circle class="smoke" cx="73" cy="-6" r="3.5" fill="#16131F" opacity=".35" style="animation-delay:-2.2s"/>
    <rect x="66" y="14" width="14" height="28" fill="${roof}" stroke="#16131F" stroke-width="2"/>
    <rect x="63" y="10" width="20" height="7" rx="3.5" fill="#fff" stroke="#16131F" stroke-width="1.6"/>
    <rect x="12" y="48" width="76" height="56" fill="#F7F1E4" stroke="#16131F" stroke-width="2"/>
    <path d="M2 52 L50 12 L98 52 Z" fill="${roof}" stroke="#16131F" stroke-width="2" stroke-linejoin="round"/>
    <path d="M0 52 L50 10 L100 52 L93 52 C 90 60, 84 60, 82 52 C 78 58, 72 58, 70 48 L50 30 L30 48 C 28 58, 22 58, 18 52 C 16 60, 10 60, 7 52 Z" fill="#fff" stroke="#16131F" stroke-width="1.6" stroke-linejoin="round"/>
    ${twoWin?win(20)+win(64):win(20)}
    <rect x="${twoWin?42:58}" y="74" width="16" height="30" fill="#16131F"/>
    <circle cx="${twoWin?50:66}" cy="84" r="5.5" fill="none" stroke="#17784A" stroke-width="3"/><circle cx="${twoWin?50:66}" cy="89" r="1.8" fill="#E5404C"/>
  </svg>`;
}
function lightsRow(n){
  const cols=["#E5404C","#F4C542","#17784A","#614AFC"]; let s="";
  for(let i=0;i<n;i++){const t=i/(n-1), y=Math.sin(t*Math.PI*2-Math.PI/2)*-7+7; s+=`<i style="--b:${cols[i%4]};--y:${y.toFixed(1)}px"></i>`;}
  return `<span class="lights"><svg viewBox="0 0 100 34" preserveAspectRatio="none"><path d="M0 2 Q25 30 50 2 Q75 30 100 2" fill="none" stroke="#16131F" stroke-width="1.4" vector-effect="non-scaling-stroke"/></svg>${s}</span>`;
}
const CAP=`<svg class="cap" viewBox="0 0 600 30" preserveAspectRatio="none"><path d="M4 16 Q4 4 18 4 H582 Q596 4 596 16 C590 22 580 26 568 22 C556 18 548 28 532 26 C516 24 510 16 494 20 C478 24 470 30 452 27 C436 24 428 16 410 19 C392 22 386 29 368 27 C350 25 344 17 326 20 C308 23 300 30 282 27 C266 24 258 17 240 20 C222 23 216 30 198 28 C180 26 172 17 154 20 C136 23 130 29 112 27 C94 25 88 18 70 21 C52 24 46 29 30 26 C16 23 8 22 4 16 Z" fill="#fff" stroke="#16131F" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>`;
const BOW=`<svg class="bow" viewBox="0 0 120 70" aria-hidden="true"><path d="M60 40 C 40 10, 6 4, 8 30 C 10 52, 40 50, 60 40 Z M60 40 C 80 10, 114 4, 112 30 C 110 52, 80 50, 60 40 Z" fill="#F4C542" stroke="#16131F" stroke-width="2.4" stroke-linejoin="round"/><path d="M56 42 L40 70 M64 42 L80 70" stroke="#16131F" stroke-width="10" stroke-linecap="square"/><path d="M56 42 L40 70 M64 42 L80 70" stroke="#F4C542" stroke-width="6"/><circle cx="60" cy="40" r="9" fill="#F4C542" stroke="#16131F" stroke-width="2.4"/></svg>`;
const DRIFT=`<svg class="drift" viewBox="0 0 600 22" preserveAspectRatio="none"><path d="M0 22 C 40 4, 90 2, 140 12 C 190 22, 240 2, 300 8 C 360 14, 400 0, 460 10 C 510 18, 560 4, 600 22 Z" fill="#FBF8F2" stroke="#16131F" stroke-width="1.4" vector-effect="non-scaling-stroke"/></svg>`;

/* ===== Build the month ===== */
const track=$("#track"), ticks=$("#ticks"), cols=[];
function buildMonth(){
  track.innerHTML=""; ticks.innerHTML=""; cols.length=0;
  seed=21; // same houses and trees on every render
  const now=new Date(), days=new Date(YEAR,MONTH+1,0).getDate(), HOL=t("holidays");
  for(let d=1;d<=days;d++){
    const ev=EVENTS.find(e=>e.day===d), wkNum=Math.ceil((d+((new Date(YEAR,MONTH,1).getDay()+6)%7))/7);
    const isToday=now.getFullYear()===YEAR&&now.getMonth()===MONTH&&now.getDate()===d;
    const isPast=now.getFullYear()===YEAR&&now.getMonth()===MONTH&&now.getDate()>d;
    let el;
    if(ev){
      // with a Luma link (and no wishlist) the board goes straight to Luma; otherwise it opens the sheet
      el=document.createElement(direct(ev)?"a":"button");
      el.className=`ev ${ev.track}${ev.xmas?" xmas":""}`;
      if(direct(ev)){ el.href=ev.url; el.target="_blank"; el.rel="noopener"; }
      else el.dataset.id=EVENTS.indexOf(ev);
      el.setAttribute("aria-label",`${L(ev.title)}, ${dateLong(d)}. ${direct(ev)?t("goLumaAria"):t("viewDetails")}`);
      const gift=ev.track==="invite", mystery=ev.track==="mystery";
      el.innerHTML=`<span class="legs"></span>${DRIFT}
        <div class="board">${gift?`<span class="rib v" aria-hidden="true"></span><span class="rib h" aria-hidden="true"></span>${BOW}`:CAP+lightsRow(13)}${mystery?`<span class="qm" aria-hidden="true">?</span>`:""}${ev.xmas?`<span class="snow" aria-hidden="true"></span><span class="xtree" aria-hidden="true">${pine(190,"#F1EBDD",true)}</span><span class="stamp mono">${t("xmasTag")}</span>`:""}
          <div class="row mono"><span>${dateShort(d)}</span><span>${esc(L(ev.format))}</span></div>
          <div class="big">${p2(d)}</div>
          <h3>${esc(L(ev.title))}</h3>
          <div class="meta mono"><span>${when(ev)}</span>${badge(ev)?`<span>${badge(ev)}</span>`:""}<span>${direct(ev)?t("goLuma"):ev.wishlist?t("wishCta"):t("details")}</span></div>
        </div>
        <span class="wd2 mono">${dow(d)}</span><span class="wk mono">${t("week")} ${wkNum}</span>`;
    } else {
      el=document.createElement("div");
      el.className="col"+(HOL[d]?" hol":"")+(isToday?" today":"")+(isPast?" past":"");
      const roll=rnd();
      const tree = d===25 ? pine(150,"#17784A",true) : d===24 ? house() : (roll<.4 ? house() : roll<.8 ? pine(40+rnd()*70,rnd()<.25?"#614AFC":"#17784A",rnd()<.4) : "");
      el.innerHTML=`<span class="dn">${p2(d)}</span>${HOL[d]?`<span class="tag mono">${HOL[d]}</span>`:""}${tree}<span class="wd mono">${dow(d)}</span><span class="wk mono">${d===1||new Date(YEAR,MONTH,d).getDay()===1?t("week")+" "+wkNum:""}</span>`;
    }
    el.dataset.day=d; track.appendChild(el); cols.push(el);
    const tick=document.createElement("button");
    tick.className=ev?`e ${ev.track}${ev.xmas?" xmas":""}`:""; tick.title=dayMonth(d,false)+(ev?` · ${L(ev.title)}`:""); tick.setAttribute("aria-label",tick.title);
    tick.onclick=()=>goTo(d); ticks.appendChild(tick);
  }
}
buildMonth();

/* ===== Dotted hills (parallax) ===== */
function drawHills(w){
  const svg=$("#hills"), h=svg.clientHeight||200;
  svg.setAttribute("width",w); svg.setAttribute("viewBox",`0 0 ${w} ${h}`);
  let d=`M0 ${h}`, x=0; seed=5;
  while(x<w){const nx=x+300+rnd()*400, peak=h*(.15+rnd()*.5); d+=` Q ${x+(nx-x)/2} ${peak} ${nx} ${h*.75}`; x=nx;}
  d+=` L ${w} ${h} Z`;
  svg.innerHTML=`<defs><pattern id="hd" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.5" fill="#614AFC"/></pattern></defs><path d="${d}" fill="url(#hd)" opacity=".55"/>`;
}

/* ===== Horizontal scroll ===== */
const month=$("#month"); let maxX=0, curDay=0;
let colX=[], monthTop=0, monthLen=1, lastW=0;
function layout(force){
  if(force!==true && lastW===innerWidth && colX.length){ onScroll(); return; } // on mobile the browser bar changes the height: skip the full rebuild
  lastW=innerWidth;
  maxX=Math.max(0,track.scrollWidth-innerWidth);
  month.style.height=(maxX+innerHeight)+"px";
  drawHills(Math.round(maxX*.45+innerWidth+40));
  colX=cols.map(c=>c.offsetLeft);
  monthTop=month.getBoundingClientRect().top+scrollY; monthLen=Math.max(1,month.offsetHeight-innerHeight);
  onScroll();
}
function progress(){return Math.min(1,Math.max(0,(scrollY-monthTop)/monthLen));}
let lastX=0, lastP=-1; const sleighEl=$("#sleighWrap"), hintEl=$("#hint"), hillsEl=$("#hills");
function dropGift(color){
  if(reduce) return;
  const wrap=$("#sleighWrap").getBoundingClientRect(), stage=$(".stage").getBoundingClientRect();
  const g=document.createElement("span"); g.className="drop"; g.style.setProperty("--c",color);
  const sx=wrap.left-stage.left+wrap.width*.14, sy=wrap.top-stage.top+wrap.height*.35;
  g.style.left=sx+"px"; g.style.top=sy+"px"; $(".stage").appendChild(g);
  const fall=stage.height*.78-sy-20;
  g.animate([{transform:"translate(0,0) rotate(0)"},{transform:`translate(-60px,${fall}px) rotate(-200deg)`}],
    {duration:1300,easing:"cubic-bezier(.45,0,.9,.6)"}).onfinish=()=>{
      g.animate([{opacity:1},{opacity:0}],{duration:600,fill:"forwards"}).onfinish=()=>g.remove();
      g.style.transform=`translate(-60px,${fall}px) rotate(-200deg)`;
    };
}
function updateNow(d){
  const ev=EVENTS.find(e=>e.day===d);
  $("#now").textContent=`${dayMonth(d)} · ${ev?L(ev.format):(t("holidays")[d]||dow(d))}`;
}
function onScroll(){
  const p=progress(), x=p*maxX;
  const v=Math.max(-8,Math.min(8,(x-lastX)*.08)); lastX=x;
  sleighEl.style.transform=`translate3d(0,${(Math.sin(p*Math.PI*6)*14).toFixed(1)}px,0) rotate(${(-v).toFixed(2)}deg)`;
  hintEl.style.opacity=p>.02?0:1;
  if(p<=0&&lastP<=0) { lastP=p; return; }  // not at the journey yet
  lastP=p;
  track.style.transform=`translate3d(${-x}px,0,0)`;
  hillsEl.style.transform=`translate3d(${-x*.45}px,0,0)`;
  const mid=x+innerWidth*.4; let best=0;
  for(let i=0;i<colX.length;i++){ if(colX[i]<=mid) best=i; else break; }
  if(best!==curDay){
    ticks.children[curDay]?.classList.remove("on"); ticks.children[best].classList.add("on"); curDay=best;
    const d=best+1, ev=EVENTS.find(e=>e.day===d);
    updateNow(d);
    if(ev) dropGift(TRACK_COLOR[ev.track]);
  }
}
function goTo(d){
  const c=cols[d-1], x=Math.min(maxX,Math.max(0,colX[d-1]+c.offsetWidth/2-innerWidth/2));
  const y=monthTop+(maxX?x/maxX:0)*monthLen;
  scrollTo({top:y,behavior:reduce?"auto":"smooth"});
}
let ticking=false;
addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{onScroll();ticking=false;});}},{passive:true});
addEventListener("resize",layout);
ticks.children[0].classList.add("on");
document.fonts?.ready.then(()=>layout(true)); layout(true);

/* ===== Event list ===== */
function renderList(){
  $("#rows").innerHTML=EVENTS.map((e,i)=>`<${direct(e)?`a href="${e.url}" target="_blank" rel="noopener" aria-label="${esc(L(e.title))}. ${t("goLumaAria")}"`:`button data-id="${i}"`} class="r ${e.track}${e.xmas?" xmas":""}">
  <span class="d">${p2(e.day)}</span>
  <span class="t">${e.xmas?"🎄 ":""}${esc(L(e.title))}<small>${dow(e.day)}${e.start?` · ${fmt(e.start)}`:""}</small></span>
  <span class="f mono">${esc(L(e.format))}${e.url?` · <b style="color:var(--pine)">${t("openTag")}</b>`:""}</span>
  <span class="h mono">${dow(e.day)} · ${when(e)}</span>
  <span class="ar">${direct(e)?"↗":"→"}</span></${direct(e)?"a":"button"}>`).join("");
}

/* ===== Event sheet ===== */
const sheet=$("#sheet"); let cur=null, lastFocus=null;
function fillSheet(e){
  sheet.className="sheet "+e.track+(e.xmas?" xmas":"")+(sheet.classList.contains("open")?" open":"");
  $("#sFmt").textContent=`${L(e.format)} · ${dow(e.day)}`;
  $("#sNum").textContent=p2(e.day);
  // Christmas event: same snow, lights, tree and stamp as its board
  const xd=$("#sXmas");
  if(e.xmas){
    if(!xd.childElementCount){ const s0=seed; xd.innerHTML=`<span class="snow"></span>${lightsRow(21)}<span class="xtree">${pine(320,"#F1EBDD",true)}</span>`; seed=s0; }
  } else xd.innerHTML="";
  $("#sStamp").hidden=!e.xmas; $("#sStamp").textContent=e.xmas?t("xmasTag"):"";
  $("#sTitle").textContent=L(e.title);
  $("#sDate").textContent=dateLong(e.day);
  $("#sTime").textContent=when(e);
  $("#sPlace").textContent=L(e.place);
  $("#sFor").textContent=t("audience")[e.track];
  $("#sStatus").textContent=e.url?t("sheetOpen"):e.track==="invite"?t("sheetInvite"):e.track==="mystery"?t("sheetMystery"):"";
  $("#sStatus").style.color=e.url?"var(--pine)":e.track==="invite"?"var(--red)":"";
  $("#sLuma").style.display=e.track==="invite"?"none":"";
  $("#sLuma").href=e.url||"https://luma.com/user/wmoralesdev";
  $("#sLuma").textContent=e.url?t("registerLuma"):t("viewLuma");
  $("#sDesc").textContent=L(e.desc);
  renderWishlist();
}
function openSheet(i){
  const e=EVENTS[i]; cur=e; lastFocus=document.activeElement;
  fillSheet(e);
  if(e.wishlist){ loadWishlist(e.wishlist); if(!isWishUrl()) try{history.replaceState(null,"",WISH_PATH+location.search);}catch(err){} }
  requestAnimationFrame(()=>{sheet.classList.add("open");document.body.style.overflow="hidden";$("#sClose").focus();});
}
function closeSheet(){sheet.classList.remove("open");document.body.style.overflow="";lastFocus?.focus();
  if(isWishUrl()) try{history.replaceState(null,"","/"+location.search);}catch(e){}}
document.addEventListener("click",ev=>{const t=ev.target.closest("[data-id]");if(t)openSheet(+t.dataset.id);});
$("#sClose").onclick=closeSheet;
addEventListener("keydown",e=>{if(e.key==="Escape"&&sheet.classList.contains("open"))closeSheet();});
$("#sIcs").onclick=()=>{ if(!cur) return; const e=cur, ymd=d=>`${YEAR}${p2(MONTH+1)}${p2(d)}`, st=t=>`${ymd(e.day)}T${t.replace(":","")}00`;
  const span=e.start?[`DTSTART;TZID=America/El_Salvador:${st(e.start)}`,`DTEND;TZID=America/El_Salvador:${st(e.end)}`]:[`DTSTART;VALUE=DATE:${ymd(e.day)}`,`DTEND;VALUE=DATE:${ymd(e.day+1)}`];
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Ai Labs//December//"+LANG.toUpperCase(),"BEGIN:VEVENT",`UID:ailabs-dec-${e.day}-${YEAR}@ailabs.sv`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g,"").split(".")[0]}Z`,...span,
    `SUMMARY:${L(e.title)}`,`DESCRIPTION:${L(e.desc)} ${e.url||"https://www.ailabs.sv/events"}`,`LOCATION:${L(e.place)}`,"END:VEVENT","END:VCALENDAR"].join("\r\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));a.download=`ailabs-dec-${e.day}.ics`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};

/* ===== Wishlist: anonymous "I'll bring this" counts (api/wishlist.js) =====
   The browser remembers which items this visitor marked, so they can undo it.
   The server only stores a count per item. */
const WL_KEY="ailabs-wishlist", wlCounts={}, wlPending=new Set(); let wlErr="";
const wlMine=()=>{try{return JSON.parse(localStorage.getItem(WL_KEY))||{};}catch(e){return {};}};
const wlSetMine=(list,item,on)=>{const all=wlMine(),s=new Set(all[list]||[]);on?s.add(item):s.delete(item);all[list]=[...s];try{localStorage.setItem(WL_KEY,JSON.stringify(all));}catch(e){}};
/* Shareable link: /wishlist (or #wishlist) opens the event that has a wishlist, scrolled to it */
const WISH_PATH="/wishlist";
const isWishUrl=()=>location.pathname.replace(/\/+$/,"")===WISH_PATH||location.hash==="#wishlist";
function openWishFromUrl(){
  if(!isWishUrl()) return;
  const i=EVENTS.findIndex(e=>e.wishlist); if(i<0) return;
  if(!(cur===EVENTS[i]&&sheet.classList.contains("open"))) openSheet(i);
  setTimeout(()=>$("#sCause").hidden?$("#sWish").scrollIntoView({block:"start"}):$("#sCause").scrollIntoView({block:"start"}),reduce?0:650);
}
addEventListener("hashchange",openWishFromUrl);
async function shareWish(btn){
  const url=location.origin+WISH_PATH, list=cur&&WISHLISTS[cur.wishlist], title=list&&list.cause?L(list.cause.title):t("wishTitle");
  if(navigator.share&&matchMedia("(pointer:coarse)").matches){ try{await navigator.share({title,url});}catch(e){} return; }
  try{await navigator.clipboard.writeText(url); btn.textContent=t("wishCopied");}
  catch(e){ prompt(t("wishCopyPrompt"),url); }
  setTimeout(()=>{btn.textContent=t("wishShare");},2200);
}
document.addEventListener("click",ev=>{const b=ev.target.closest("#sShare"); if(b) shareWish(b);});
function renderCause(list){
  const box=$("#sCause"), c=list&&list.cause;
  if(!c){box.hidden=true;box.innerHTML="";return;}
  box.hidden=false;
  box.innerHTML=`<div class="photos">${(c.photos||[]).map(p=>`<img src="${esc(p.src)}" alt="${esc(L(p.alt))}" loading="lazy">`).join("")}</div>`+
    `<span class="stat">${esc(L(c.stat))}</span><h4 id="sCauseTitle">${esc(L(c.title))}</h4>`+
    `<p>${esc(L(c.text))}</p><p class="how">${esc(L(c.how))}</p><span class="mono place">${esc(L(c.place))}</span>`+
    `<button type="button" class="share mono" id="sShare">${esc(t("wishShare"))}</button>`;
}
function renderWishlist(focusId){
  const box=$("#sWish"), key=cur&&cur.wishlist, list=key&&WISHLISTS[key];
  if(!focusId) renderCause(list);
  if(!list){box.hidden=true;box.innerHTML="";return;}
  const mine=new Set(wlMine()[key]||[]), counts=wlCounts[key]||{};
  box.hidden=false;
  box.innerHTML=`<h4 id="sWishTitle">${esc(t("wishTitle"))}</h4><p class="note">${esc(t("wishNote"))}</p><ul>`+
    list.items.map(it=>{const on=mine.has(it.id), n=counts[it.id]||0;
      return `<li><span>${esc(L(it.label))}</span><span class="mono n${n?" has":""}" title="${esc(t("wishCount")(n))}"><span aria-hidden="true">${n}</span><span class="sr">${esc(t("wishCount")(n))}</span></span>`+
        `<button type="button" data-wish="${esc(it.id)}" aria-pressed="${on}"${wlPending.has(key+"/"+it.id)?" disabled":""}>${esc(on?t("wishUndo"):t("wishBring"))}</button></li>`;}).join("")+
    `</ul><p class="err" role="status">${esc(wlErr)}</p>`;
  if(focusId) box.querySelector(`[data-wish="${focusId}"]`)?.focus();
}
async function loadWishlist(key){
  wlErr="";
  try{
    const r=await fetch(`/api/wishlist?list=${encodeURIComponent(key)}`,{cache:"no-store"});
    if(!r.ok) throw new Error(r.status);
    wlCounts[key]=(await r.json()).counts||{};
  }catch(e){ wlErr=t("wishLoadError"); }
  if(cur&&cur.wishlist===key) renderWishlist(document.activeElement?.dataset?.wish);
}
document.addEventListener("click",async ev=>{
  const b=ev.target.closest("[data-wish]"); if(!b||!cur||!cur.wishlist) return;
  const key=cur.wishlist, item=b.dataset.wish, pk=key+"/"+item;
  if(wlPending.has(pk)) return;
  const on=!(wlMine()[key]||[]).includes(item), delta=on?1:-1, counts=(wlCounts[key]||={});
  // optimistic update, rolled back if the request fails
  wlPending.add(pk); wlErr=""; wlSetMine(key,item,on); counts[item]=Math.max(0,(counts[item]||0)+delta); renderWishlist(item);
  try{
    const r=await fetch("/api/wishlist",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({list:key,item,delta})});
    if(!r.ok) throw new Error(r.status);
    counts[item]=(await r.json()).count;
  }catch(e){
    wlSetMine(key,item,!on); counts[item]=Math.max(0,(counts[item]||0)-delta); wlErr=t("wishError");
  }
  wlPending.delete(pk);
  if(cur&&cur.wishlist===key) renderWishlist(item);
});

/* ===== Dotted title with twinkling lights ===== */
async function dotTitle(){
  const word=t("titleWord");
  const svg=$("#dotTitle"), NS="http://www.w3.org/2000/svg";
  try{ await document.fonts.load('800 200px "Plus Jakarta Sans"'); }catch(e){}
  const FS=200, STEP=7, c=document.createElement("canvas"), ctx=c.getContext("2d");
  const font='800 '+FS+'px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.font=font; try{ctx.letterSpacing="-3px";}catch(e){}
  const W=Math.ceil(ctx.measureText(word).width)+20, H=Math.ceil(FS*1.05);
  c.width=W; c.height=H; ctx.font=font; try{ctx.letterSpacing="-3px";}catch(e){}
  ctx.fillStyle="#000"; ctx.textBaseline="alphabetic"; ctx.fillText(word,4,FS*.9);
  const data=ctx.getImageData(0,0,W,H).data;
  svg.setAttribute("viewBox",`0 0 ${W} ${H}`); svg.innerHTML="";
  const colors=["#E5404C","#F4C542","#614AFC","#F4C542"]; let s=11, n=0;
  const r=()=>(s=(s*9301+49297)%233280)/233280;
  let html="";
  for(let y=STEP/2;y<H;y+=STEP) for(let x=STEP/2;x<W;x+=STEP){
    if(data[((y|0)*W+(x|0))*4+3]<128) continue;
    if(r()<.07){
      const col=colors[n++%colors.length], delay=(x/W*2.2+r()*.5).toFixed(2);
      html+=`<g class="lit" style="animation-delay:-${delay}s"><circle cx="${x}" cy="${y}" r="7" fill="${col}" opacity=".28"/><circle cx="${x}" cy="${y}" r="3.3" fill="${col}"/></g>`;
    } else html+=`<circle cx="${x}" cy="${y}" r="2.7" fill="#17784A"/>`;
  }
  svg.innerHTML=html;
}
dotTitle();

/* ===== Christmas music (Jingle Bells, public domain, synthesized) ===== */
const Music=(()=>{
  let ac=null, master=null, playing=false, timer=null, noiseBuf=null;
  const NOTE={C3:130.81,D3:146.83,E3:164.81,F3:174.61,G3:196,A3:220,B3:246.94,C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,A5:880};
  const MEL=[["E5",1],["E5",1],["E5",2],["E5",1],["E5",1],["E5",2],["E5",1],["G5",1],["C5",1.5],["D5",.5],["E5",4],
    ["F5",1],["F5",1],["F5",1.5],["F5",.5],["F5",1],["E5",1],["E5",1],["E5",.5],["E5",.5],["E5",1],["D5",1],["D5",1],["E5",1],["D5",2],["G5",2],
    ["E5",1],["E5",1],["E5",2],["E5",1],["E5",1],["E5",2],["E5",1],["G5",1],["C5",1.5],["D5",.5],["E5",4],
    ["F5",1],["F5",1],["F5",1.5],["F5",.5],["F5",1],["E5",1],["E5",1],["E5",.5],["E5",.5],["G5",1],["G5",1],["F5",1],["D5",1],["C5",4]];
  const BASS=["C3","C3","C3","C3","F3","C3","D3","G3","C3","C3","C3","C3","F3","C3","G3","C3"]; // one note per bar (4 beats)
  const BEAT=60/132;
  function bell(t,f,vol,dur){
    const o1=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain();
    o1.type="sine";o1.frequency.value=f;o2.type="sine";o2.frequency.value=f*3.01;
    const g2=ac.createGain();g2.gain.value=.18;o2.connect(g2).connect(g);o1.connect(g);g.connect(master);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
    o1.start(t);o2.start(t);o1.stop(t+dur+.05);o2.stop(t+dur+.05);
  }
  function jingle(t,vol){
    const src=ac.createBufferSource();src.buffer=noiseBuf;
    const bp=ac.createBiquadFilter();bp.type="bandpass";bp.frequency.value=7500;bp.Q.value=1.2;
    const g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0005,t+.09);
    src.connect(bp).connect(g).connect(master);src.start(t);src.stop(t+.12);
  }
  function scheduleLoop(t0){
    let t=t0;
    for(const [n,b] of MEL){ bell(t,NOTE[n],.22,Math.max(.5,b*BEAT*1.6)); t+=b*BEAT; }
    BASS.forEach((n,i)=>{const tb=t0+i*4*BEAT; bell(tb,NOTE[n],.16,BEAT*1.8); bell(tb+2*BEAT,NOTE[n]*1.5,.09,BEAT*1.4);});
    for(let i=0;i<64*2;i++) jingle(t0+i*BEAT/2, i%2?.025:.05);
    return t;
  }
  function loop(start){
    const end=scheduleLoop(start);
    const next=()=>{
      if(!playing) return;
      if(ac.state!=="running"){ timer=setTimeout(next,1000); return; } // waiting for the first gesture
      const wait=end-ac.currentTime-1.5;
      if(wait>0){ timer=setTimeout(next,wait*1000); return; }
      loop(Math.max(end,ac.currentTime+.05));
    };
    timer=setTimeout(next,1000);
  }
  return {
    get on(){return playing},
    get audible(){return playing&&ac&&ac.state==="running"},
    get ctx(){return ac},
    async unlock(){ if(playing&&ac&&ac.state!=="running"){ try{await Promise.race([ac.resume(),new Promise(r=>setTimeout(r,600))]);}catch(e){} } },
    async toggle(){
      if(!ac){
        ac=new (window.AudioContext||window.webkitAudioContext)();
        master=ac.createGain();master.gain.value=0;
        const comp=ac.createDynamicsCompressor();master.connect(comp).connect(ac.destination);
        noiseBuf=ac.createBuffer(1,ac.sampleRate*.2,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
      }
      if(!playing){
        ac.resume().catch(()=>{}); playing=true;
        master.gain.cancelScheduledValues(ac.currentTime);master.gain.setTargetAtTime(.5,ac.currentTime,.3);
        if(!timer) loop(ac.currentTime+.1);
      } else {
        playing=false; master.gain.setTargetAtTime(0,ac.currentTime,.25);
        clearTimeout(timer); timer=null; setTimeout(()=>{ if(!playing) ac.suspend(); },900);
      }
      return playing;
    },
    sleighBells(){ if(!playing) return; const t=ac.currentTime; for(let i=0;i<6;i++) jingle(t+i*.06,.09); }
  };
})();
// On by default: starts on the first tap, click or key press (browsers block audio before that)
let userOff=false;
function musicUI(){
  const on=Music.audible, armed=!userOff&&!Music.on;
  $("#musicBtn").setAttribute("aria-pressed",on);
  $("#musicBtn").setAttribute("aria-label",on?t("musicPause"):t("musicPlay"));
  $("#musicLbl").textContent=on?t("musicOn"):armed?t("musicArmed"):t("musicOff");
}
const GESTURES=["pointerdown","keydown","touchend"];
async function firstGesture(ev){
  GESTURES.forEach(t=>removeEventListener(t,firstGesture,true));
  if(userOff||Music.on||ev.target.closest?.("#musicBtn")) return;
  await Music.toggle(); Music.ctx.onstatechange=musicUI; musicUI();
}
GESTURES.forEach(t=>addEventListener(t,firstGesture,true));
$("#musicBtn").onclick=async ev=>{
  ev.stopPropagation();
  if(Music.on&&!Music.audible) await Music.unlock();
  else { await Music.toggle(); userOff=!Music.on; if(Music.ctx) Music.ctx.onstatechange=musicUI; }
  musicUI();
};
musicUI();

/* ===== Tree that assembles from the snow ===== */
(function(){
  const cv=$("#treeCv"), ctx=cv.getContext("2d"), dpr=Math.min(devicePixelRatio||1,1.5); let W,H,pts=[],t0=performance.now();
  function targets(){
    const out=[], rows=26, top=H*.08, bottom=H*.86, gap=(bottom-top)/rows, cx=W/2, maxHalf=Math.min(W*.42,(bottom-top)*.5); seed=3;
    for(let r=0;r<rows;r++){
      const y=top+r*gap, half=maxHalf*(.04+.96*r/(rows-1)), n=Math.max(1,Math.round(half*2/gap));
      for(let i=0;i<=n;i++){
        const x=cx-half+(n?i*(half*2/n):half), e=Math.abs(x-cx)/(half||1);
        const orn=rnd()<.07&&r>2;
        out.push({x,y,r:orn?gap*.3:Math.max(gap*.08,gap*.32*(1-e*.7)),c:orn?(rnd()<.5?"#E5404C":"#E5404C"):(rnd()<.18?"#17784A":"#614AFC"),tw:orn});
      }
    }
    for(let k=0;k<3;k++)out.push({x:cx+(k-1)*gap*.6,y:bottom+gap*.6,r:gap*.24,c:"#16131F"});
    // dotted star
    for(let k=0;k<5;k++){const a=-Math.PI/2+k*Math.PI*2/5;out.push({x:cx+Math.cos(a)*gap*.9,y:top-gap*.9+Math.sin(a)*gap*.9,r:gap*.22,c:"#E5404C"});}
    out.push({x:cx,y:top-gap*.9,r:gap*.3,c:"#E5404C"});
    return out;
  }
  let built=false, lastW=0;
  function size(){
    if(built && cv.clientWidth===lastW) return; // ignore height-only changes (mobile browser bar)
    W=lastW=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    const T=targets();
    pts=T.map(t=>built?{...t,sx:t.x,sy:t.y,delay:0}:{...t,sx:Math.random()*W,sy:-Math.random()*H*.9-10,delay:(1-t.y/H)*700+Math.random()*900});
    if(!built) t0=performance.now();
    built=true;
  }
  size(); addEventListener("resize",size);
  const ease=t=>1-Math.pow(1-t,3);
  let visible=true, lastDraw=0, running=false;
  const kick=()=>{ if(!running){ running=true; requestAnimationFrame(frame); } };
  new IntersectionObserver(es=>{ visible=es[0].isIntersecting; if(visible) kick(); }).observe(cv);
  function frame(now){
    if(!visible){ running=false; return; }
    const settled=now-t0>3200;
    if(settled && now-lastDraw<33){ requestAnimationFrame(frame); return; }
    lastDraw=now;
    ctx.clearRect(0,0,W,H);
    for(const p of pts){
      let k=reduce?1:Math.min(1,Math.max(0,(now-t0-p.delay)/1600)); k=ease(k);
      const x=p.sx+(p.x-p.sx)*k+(1-k)*Math.sin(now/400+p.delay)*12, y=p.sy+(p.y-p.sy)*k;
      ctx.globalAlpha=p.tw&&k===1?.55+.45*Math.sin(now/500+p.x):1;
      ctx.fillStyle=p.c; ctx.beginPath(); ctx.arc(x,y,p.r,0,7); ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  kick();
})();

/* ===== Ink snow (moves away from the cursor) ===== */
(function(){
  if(reduce) return;
  const c=$("#snow"),ctx=c.getContext("2d"),dpr=Math.min(devicePixelRatio||1,1.5); let W,H,fl=[],mx=-999,my=-999;
  const size=()=>{if(W===innerWidth&&Math.abs(H-innerHeight)<120)return;W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};
  size(); addEventListener("resize",size);
  addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY});
  const N=Math.min(55,Math.round(innerWidth/22));
  for(let i=0;i<N;i++) fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+1,s:Math.random()*.5+.25,p:Math.random()*6,vx:0,c:Math.random()<.2?"#E5404C":"#614AFC"});
  (function f(t){
    ctx.clearRect(0,0,W,H);
    ctx.globalAlpha=.55;
    for(const col of ["#614AFC","#E5404C"]){
      ctx.fillStyle=col; ctx.beginPath();
      for(const k of fl){
        if(k.c!==col) continue;
        const dx=k.x-mx,dy=k.y-my,d2=dx*dx+dy*dy;
        if(d2<12000){const d=Math.sqrt(d2)||1;k.vx+=dx/d*.6;k.y+=dy/d*.6;}
        k.vx*=.92; k.x+=k.vx+Math.sin(t/1600+k.p)*.3; k.y+=k.s;
        if(k.y>H+5){k.y=-5;k.x=Math.random()*W}
        ctx.moveTo(k.x+k.r,k.y); ctx.arc(k.x,k.y,k.r,0,7);
      }
      ctx.fill();
    }
    requestAnimationFrame(f);
  })(0);
})();

/* ===== Language: static text, switcher and re-render ===== */
function applyStatic(){
  document.documentElement.lang=LANG;
  document.title=t("htmlTitle");
  $('meta[name="description"]').setAttribute("content",t("metaDesc"));
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-html]").forEach(el=>el.innerHTML=t(el.dataset.i18nHtml));
  document.querySelectorAll("[data-i18n-aria]").forEach(el=>el.setAttribute("aria-label",t(el.dataset.i18nAria)));
  document.documentElement.style.setProperty("--today-tag",JSON.stringify(t("todayTag")));
  document.querySelectorAll("#langSwitch button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===LANG));
  // the floating button always offers the other language, written in that language
  $("#langFabLbl").textContent=LANG==="es"?"English":"Español";
  $("#langFab").setAttribute("lang",LANG==="es"?"en":"es");
  $("#langFab").setAttribute("aria-label",LANG==="es"?"Switch to English":"Cambiar a español");
}
function setLang(lang){
  if(lang===LANG) return;
  LANG=lang; try{localStorage.setItem("ailabs-lang",lang);}catch(e){}
  applyStatic(); renderCountdown(); renderList(); dotTitle(); musicUI();
  buildMonth(); layout(true); ticks.children[curDay]?.classList.add("on"); updateNow(curDay+1);
  if(cur&&sheet.classList.contains("open")) fillSheet(cur);
}
$("#langFab").addEventListener("click",ev=>{ev.stopPropagation(); setLang(LANG==="es"?"en":"es");});
$("#langSwitch").addEventListener("click",ev=>{const b=ev.target.closest("[data-lang]"); if(b){ev.stopPropagation(); setLang(b.dataset.lang);}});
applyStatic(); renderCountdown(); renderList(); updateNow(curDay+1);
openWishFromUrl();
