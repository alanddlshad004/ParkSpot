{
const V=window.V;
const TITLES={welcome:'Welcome',home:'Home',find:'Find parking',garage:'Garage',checkout:'Checkout',declined:'Payment declined',reserved:'Reserved',extended:'Time added',parking:'My parking',account:'Account'};
const KEY='parkspot-demo-v1', KEEP=['g','stay','pay','remind','session','end','total','sort','chips','fav','sets','weekday','lastAdd'];
function save(){ try{const o={};KEEP.forEach(k=>o[k]=S[k]);localStorage.setItem(KEY,JSON.stringify(o))}catch(e){} }
function load(){ try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o)KEEP.forEach(k=>{if(k in o)S[k]=o[k]})}catch(e){} }
const live=document.createElement('div');live.className='sr';live.setAttribute('aria-live','polite');live.setAttribute('role','status');document.body.appendChild(live);
function announce(t){ live.textContent=''; setTimeout(()=>live.textContent=t,60); }
function valid(name){ if(!V[name])return 'welcome'; if((name==='reserved'||name==='extended')&&!S.session)return 'home'; if(name==='declined'&&S.pay!=='qi')return 'checkout'; return name; }
function render(name,dir){
 name=valid(name);
 const el=document.createElement('div');el.className='scr';el.dataset.v=name;el.id='main';el.setAttribute('role','main');el.innerHTML=V[name]();
 if(cur){cur.removeAttribute('id');cur.setAttribute('aria-hidden','true');cur.inert=true;}
 if(cur&&dir){el.classList.add(dir==='back'?'in-l':'in-r');}
 phone.appendChild(el);
 const old=cur;cur=el;
 if(old&&dir){requestAnimationFrame(()=>requestAnimationFrame(()=>{el.classList.remove('in-l','in-r');old.classList.add(dir==='back'?'out-r':'out-l');setTimeout(()=>old.remove(),420)}))}else if(old)old.remove();
 document.title=(TITLES[name]||'ParkSpot')+' · ParkSpot';
 after(el,name);
 if(started){ const h=el.querySelector('h1,h2'); if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true});} announce(TITLES[name]); }
 return name;
}
let started=false;
function after(el,name){
 el.querySelectorAll('[data-bar]').forEach(b=>setTimeout(()=>b.classList.add('go'),250));
 if(name==='checkout')initSlide(el);
}
function go(name,{replace,dir='fwd'}={}){
 closeOverlay(true);
 if(!replace&&cur)hist.push(cur.dataset.v);
 const n=render(name,dir);
 try{ replace?history.replaceState({n},'','#'+n):history.pushState({n},'','#'+n); }catch(e){}
}
function back(){ if(overlay){closeOverlay();return} if(hist.length){ try{history.back();return}catch(e){} } const n=render('home','back'); try{history.replaceState({n},'','#'+n)}catch(e){} }
window.addEventListener('popstate',()=>{
 const raw=(location.hash||'#welcome').slice(1), t=valid(raw);
 if(overlay)closeOverlay(true);
 if(cur&&t===cur.dataset.v){ if(raw!==t)try{history.replaceState({n:t},'','#'+t)}catch(e){} return; }
 let dir='fwd';
 if(hist.length&&hist[hist.length-1]===t){hist.pop();dir='back'} else if(cur)hist.push(cur.dataset.v);
 const n=render(t,dir); if(n!==raw)try{history.replaceState({n},'','#'+n)}catch(e){}
});
function sig(n){ if(!n||!n.dataset)return null; for(const k of ['stay','sort','pay','pin','chip','fav','tog','set','act','go','tab','garage','st'])if(n.dataset[k]!==undefined)return `[data-${k}="${n.dataset[k]}"]`; return null; }
function refresh(){ const y=cur.scrollTop; const name=cur.dataset.v; const f=sig(document.activeElement); cur.innerHTML=V[name](); cur.scrollTop=y; after(cur,name); if(f){const n=cur.querySelector(f); if(n)n.focus({preventScroll:true});} }
function toast(t){const d=document.createElement('div');d.className='toast';d.setAttribute('aria-hidden','true');d.textContent=t;phone.appendChild(d);announce(t);setTimeout(()=>d.remove(),1600)}
let opener=null;
function closeOverlay(silent){ if(!overlay)return; overlay.remove();overlay=null; if(cur){cur.inert=false;cur.removeAttribute('aria-hidden');} if(!silent&&opener&&document.contains(opener))opener.focus(); opener=null; }
function focusables(root){ return [...root.querySelectorAll('button:not([disabled]),[href],[tabindex]:not([tabindex="-1"])')].filter(n=>n.offsetParent!==null); }
function open(html,cls='scrim'){ const prev=document.activeElement; closeOverlay(true); opener=prev; const o=document.createElement('div');o.className=cls;o.innerHTML=html;phone.appendChild(o);overlay=o; if(cur){cur.inert=true;}
 o.addEventListener('click',e=>{if(e.target===o&&!o.dataset.lock)closeOverlay()});
 o.addEventListener('keydown',e=>{ if(e.key!=='Tab')return; const f=focusables(o); if(!f.length){e.preventDefault();return} const i=f.indexOf(document.activeElement); if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()} else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()} });
 setTimeout(()=>{ const f=focusables(o); (f[0]||o.firstChild).focus?.({preventScroll:true}); },30);
 return o; }
function reserve(){ const o=open(`<div class="busy" role="alertdialog" aria-modal="true" aria-label="Saving your space" tabindex="-1"><div class="dots"><b></b><b></b><b></b></div><h2 class="title" style="font-size:24px">Saving your space…</h2><p class="sm mut">Holding spot B14 at ${G[S.g].name}</p></div>`); o.dataset.lock=1; announce('Saving your space');
 setTimeout(()=>{ closeOverlay(); if(S.pay==='qi'){ go('declined',{replace:true}); } else { S.session=true; S.lastAdd=null; S.end=STAYS[S.stay][2]; S.total=stayTotal(); save(); go('reserved',{replace:true}); } },1600); }
function addTime(){ if(MAXEND-S.end<1){toast('You have reached the 24-hour limit');return} S.extra=1; S.pickCard=false; S.addErr=''; const rate=G[S.g].rate;
 const draw=()=>{ const max=Math.min(3,MAXEND-S.end), cost=S.extra*rate, ne=S.end+S.extra, nt=Math.round((S.total+cost)*10)/10, c=CARDS[S.pay]||CARDS.fib;
  return `<div class="handle"></div><h2 class="title">Add more time</h2><p class="sm mut">Same space · no need to move your car</p>
  <div class="card step"><button class="mi" data-st="-1" ${S.extra<=1?'disabled':''} aria-label="One hour less">${ic('minus')}</button><span class="amt"><b>+${S.extra} ${S.extra===1?'hour':'hours'}</b><span class="sm mut">+${fmt(cost)}</span></span><button class="pl" data-st="1" ${S.extra>=max?'disabled':''} aria-label="One hour more">${ic('plus')}</button></div>
  ${max<3?'<p class="sm mut" style="text-align:center">A stay can last up to 24 hours (until 9:00 tomorrow).</p>':''}
  <div class="prev"><div class="row"><span>New end time</span><b class="h" style="color:var(--p)">${pad(ne)}</b></div><div class="row"><span>New total</span><b>${fmt(nt)}</b></div></div>
  ${S.pickCard?`<div class="pay" role="radiogroup" aria-label="Pay with">${Object.entries(CARDS).map(([k,[a,b]])=>`<button role="radio" aria-checked="${S.pay===k}" class="${S.pay===k?'on':''}" data-pay="${k}"><span class="th">${ic('card',20)}</span><span><b>${a}</b><br><span class="sm mut">${b}</span></span><span class="radio"></span></button>`).join('')}</div>`
   :`<div class="paywith"><span class="th">${ic('card',20)}</span><span style="flex:1"><span class="sm mut">Pay with</span><br><b>${c[0]}</b></span><button data-act="changecard" aria-label="Change card. Now paying with ${c[0]}">Change</button></div>`}
  ${S.addErr?`<p class="errmsg" role="alert">${ic('alert',16)} ${S.addErr}</p>`:''}
  <button class="btn" data-act="confirmtime">Pay ${fmt(cost)} and add time</button><button data-act="close" style="color:var(--p);font-weight:600;min-height:44px">Cancel</button>`; };
 const o=open('<div class="bsheet" role="dialog" aria-modal="true" aria-label="Add more time"></div>'); const sh=o.firstChild; sh.innerHTML=draw();
 sh._draw=(sel,say)=>{const f=sel||sig(document.activeElement);sh.innerHTML=draw();const n=f&&sh.querySelector(f);(n&&!n.disabled?n:sh.querySelector('[data-st]:not([disabled])')).focus();announce(say||sh.querySelector('.amt b').textContent+', new end time '+pad(S.end+S.extra))}; }
function confirmTime(){ const sh=overlay.firstChild, keep=sh.innerHTML, cost=Math.round(S.extra*G[S.g].rate*10)/10; overlay.dataset.lock=1; announce('Adding time'); sh.innerHTML=`<div role="status" style="display:grid;justify-items:center;gap:14px;padding:60px 0 80px"><div class="dots"><b></b><b></b><b></b></div><h2 class="title">Adding time…</h2><p class="mut">Charging ${(CARDS[S.pay]||CARDS.fib)[0]} · now until ${pad(S.end+S.extra)}</p></div>`;
 setTimeout(()=>{
  if(S.pay==='qi'){ delete overlay.dataset.lock; sh.innerHTML=keep; S.pickCard=true; S.addErr='Qi Card •••• 0002 was declined. You have not been charged. Pick another card.'; sh._draw('[data-pay="fib"]',S.addErr); return; }
  S.lastAdd={h:S.extra,cost,end:S.end,total:S.total}; S.total=Math.round((S.total+cost)*10)/10; S.end+=S.extra; save(); closeOverlay(true); go('extended'); },1400); }
function undoTime(){ const u=S.lastAdd; if(!u)return; S.end=u.end; S.total=u.total; S.lastAdd=null; save();
 if(cur.dataset.v==='parking')refresh(); else go('parking',{replace:true});
 toast(`Extra time removed · ${fmt(u.cost)} refunded`); }
function pass(){ open(`<div class="pass" role="dialog" aria-modal="true" aria-label="Entry pass"><div class="row" style="gap:10px;align-self:start"><span class="logo" style="background:var(--p);color:#fff">P</span><span><span class="lbl" style="color:var(--p)">Entry pass</span><br><b class="h">${G[S.g].name}</b></span></div>
 <div class="qr">${qr()}</div><p class="code" style="font-size:36px;letter-spacing:4px;color:var(--ink)">PS-2048</p><p class="row" style="gap:8px;color:var(--ok);font-weight:600"><span class="pulse"></span>Spot B14 · Level 2 · Valid today</p>
 <p class="sm mut" style="text-align:center">Hold your phone under the scanner at the barrier. Turn up the brightness for a quicker scan.</p><button class="btn" data-act="close">Done</button></div>`); }
function qr(){ let s=2048,h='';const r=()=>(s=(s*9301+49297)%233280)/233280;const N=23;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const f=(x<8&&y<8)||(x>N-9&&y<8)||(x<8&&y>N-9);if(!f&&r()<.47)h+=`<rect x="${x}" y="${y}" width=".9" height=".9" rx=".2"/>`}
 for(const [a,b] of [[0,0],[N-7,0],[0,N-7]])h+=`<rect x="${a+.5}" y="${b+.5}" width="6" height="6" rx="1.4" fill="none" stroke="#142E2A"/><rect x="${a+2}" y="${b+2}" width="3" height="3" rx=".7" fill="#006B5E"/>`;
 return `<svg viewBox="0 0 ${N} ${N}" fill="#142E2A">${h}<rect x="9" y="9" width="5" height="5" rx="1.2" fill="#fff"/><rect x="9.6" y="9.6" width="3.8" height="3.8" rx="1" fill="#006B5E"/></svg>`; }
function initSlide(el){ const sl=el.querySelector('#slide'),k=sl.querySelector('.knob'),f=sl.querySelector('.fill'); let sx=0,dx=0,drag=false; const max=()=>sl.clientWidth-64;
 const set=x=>{dx=Math.max(0,Math.min(max(),x));k.style.transform=`translateX(${dx}px)`;f.style.width=(dx+58)+'px'};
 const done=()=>{sl.classList.add('done');sl.querySelector('.hint').textContent='Reserving…';k.innerHTML=ic('check',24);setTimeout(reserve,350)};
 k.addEventListener('pointerdown',e=>{drag=true;sx=e.clientX-dx;k.setPointerCapture(e.pointerId);k.style.transition='none';f.style.transition='none'});
 k.addEventListener('pointermove',e=>{if(drag)set(e.clientX-sx)});
 k.addEventListener('pointerup',()=>{drag=false;k.style.transition=f.style.transition='transform .3s cubic-bezier(.3,1.4,.5,1),width .3s';if(dx>max()*.8){set(max());done()}else{set(0);if(dx<4)toast('Drag the knob to the right to reserve')}});
 k.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();k.style.transition='transform .4s';set(max());done()}}); }
phone.addEventListener('click',e=>{ const t=e.target.closest('button,[data-garage],[data-pin]'); if(!t)return; const d=t.dataset; setTimeout(save,0);
 if(d.fav){ e.stopPropagation(); S.fav[d.fav]=!S.fav[d.fav]; if(cur.dataset.v==='account')refresh(); else { t.classList.toggle('on',S.fav[d.fav]); t.setAttribute('aria-pressed',S.fav[d.fav]); toast(S.fav[d.fav]?'Saved to your garages':'Removed from saved'); } return; }
 if(d.go){ go(d.go); return; }
 if(d.tab){ if(cur.dataset.v!==d.tab) go(d.tab); return; }
 if(d.garage){ S.g=d.garage; go('garage'); return; }
 if(d.pin){ S.g=d.pin; refresh(); announce(G[S.g].name+' selected, '+G[S.g].eta+' away'); return; }
 if(d.chip){ S.chips[d.chip]=!S.chips[d.chip]; t.classList.toggle('on'); t.setAttribute('aria-pressed',S.chips[d.chip]); return; }
 if(d.sort){ S.sort=+d.sort; refresh(); announce(window.sorted().length+' garages, sorted by '+['nearest','cheapest','covered only'][S.sort]); return; }
 if(d.stay){ S.stay=+d.stay; refresh(); announce(STAYS[S.stay][0]+', total '+fmt(stayTotal())); return; }
 if(d.pay){ S.pay=d.pay; const box=t.parentNode; box.querySelectorAll('button').forEach(b=>{const on=b.dataset.pay===S.pay;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)}); if(overlay&&S.addErr){S.addErr='';const m=overlay.querySelector('.errmsg');if(m)m.remove()} return; }
 if(d.tog){ if(d.tog==='remind')S.remind=!S.remind; if(d.tog==='weekday')S.weekday=!S.weekday; t.classList.toggle('on'); t.setAttribute('aria-checked',t.classList.contains('on')); return; }
 if(d.set){ S.sets[d.set]=!S.sets[d.set]; t.classList.toggle('on'); t.setAttribute('aria-checked',S.sets[d.set]); return; }
 if(d.st){ S.extra=Math.max(1,Math.min(3,MAXEND-S.end,S.extra+ +d.st)); overlay.firstChild._draw(); return; }
 const a=d.act; if(!a)return;
 if(a==='back')back(); if(a==='acc'){S.acc=!S.acc;t.parentNode.classList.toggle('open');t.setAttribute('aria-expanded',S.acc)}
 if(a==='reserve')reserve(); if(a==='addtime')addTime(); if(a==='confirmtime')confirmTime(); if(a==='undotime')undoTime(); if(a==='changecard'){S.pickCard=true;overlay.firstChild._draw(`[data-pay="${S.pay}"]`,'Choose a card');} if(a==='pass')pass(); if(a==='close')closeOverlay();
 if(a==='signout'){ S.session=false; S.lastAdd=null; S.end=17; S.total=8; S.pay='fib'; hist=[]; try{localStorage.removeItem(KEY)}catch(e){} go('welcome',{replace:true,dir:'back'}); toast('Signed out · demo reset'); }
});
phone.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-garage],[data-pin]')){e.preventDefault();e.target.click()} if(e.key==='Escape'&&overlay&&!overlay.dataset.lock)closeOverlay();
 const g=e.target.closest('[role=radiogroup],[role=tablist]'); if(g&&['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)){ const it=[...g.querySelectorAll('button')]; const i=it.indexOf(e.target); if(i<0)return; e.preventDefault(); const n=it[(i+(e.key==='ArrowRight'||e.key==='ArrowDown'?1:it.length-1))%it.length]; n.focus(); n.click(); } });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&overlay&&!overlay.dataset.lock&&!phone.contains(e.target))closeOverlay(); });
load();
const start=(location.hash||'').slice(1); const first=render(V[start]&&!['reserved','extended','declined'].includes(start)?start:'welcome'); try{history.replaceState({n:first},'','#'+first)}catch(e){} started=true;
const off=()=>{ let b=document.querySelector('.offline'); if(!navigator.onLine){ if(!b){b=document.createElement('div');b.className='offline';b.setAttribute('role','status');b.textContent='Offline';phone.appendChild(b);} } else if(b)b.remove(); };
addEventListener('online',off); addEventListener('offline',off); off();
if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')) addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}
