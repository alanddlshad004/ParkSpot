const $=s=>document.querySelector(s);
const phone=$('#phone');
const I={
home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
map:'<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
park:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>',
user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
back:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
umb:'<path d="M22 12a10.06 10.06 1 0 0-20 0Z"/><path d="M12 12v8a2 2 0 0 0 4 0"/><path d="M12 2v1"/>',
shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
card:'<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
check:'<path d="M20 6 9 17l-5-5"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',
down:'<path d="m6 9 6 6 6-6"/>',right:'<path d="m9 18 6-6-6-6"/>',rr:'<path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/>',
bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
nav:'<polygon points="3 11 22 2 13 21 11 13 3 11"/>',pin:'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
alert:'<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
cal:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>'};
const ic=(n,s=22,x='')=>`<svg class="i" viewBox="0 0 24 24" style="width:${s}px;height:${s}px" ${x} aria-hidden="true">${I[n]}</svg>`;
const fmt=k=>(k*1000).toLocaleString('en-US')+' IQD';
// Hours past midnight wrap to the real clock time: 27 -> "3:00 tomorrow", never "27:00".
const clock=h=>{h=((h%24)+24)%24;return (h===0?'00':h)+':00'};
const pad=h=>clock(h)+(h>=24?' tomorrow':'');
const MAXEND=33; // a stay can last at most 24 hours: 9:00 today to 9:00 tomorrow
const CARDS={fib:['FIB •••• 4242','First Iraqi Bank · 08/28'],qi:['Qi Card •••• 0002','Demo card · always declines']};
const G={citadel:{id:'citadel',name:'Citadel Square Garage',dist:300,rate:1,spots:12,covered:true,meta:'300 m · 12 spots free',feat:[['umb','Covered'],['shield','Guarded 24/7'],['car','Valet']],eta:'4 min'},
 gulan:{id:'gulan',name:'Gulan Street Parking',dist:650,rate:1.5,spots:5,covered:false,meta:'650 m · 5 spots free',feat:[['shield','Guarded 24/7'],['clock','Open 24/7']],eta:'6 min'},
 family:{id:'family',name:'Family Mall Parking',dist:1400,rate:.5,spots:40,covered:true,meta:'1.4 km · 40 spots · shaded',feat:[['umb','Covered'],['car','Valet']],eta:'9 min'}};
const STAYS=[['Morning',4,13,'9:00 – 13:00'],['Workday',8,17,'9:00 – 17:00'],['All day',12,21,'9:00 – 21:00']];
const S={g:'citadel',stay:1,pay:'fib',remind:true,session:false,end:17,total:8,extra:1,lastAdd:null,pickCard:false,addErr:'',sort:0,chips:{Covered:true,Valet:false,'Near Citadel':false},fav:{citadel:true},acc:false,sets:{rem:true,face:false,share:false}};
let hist=[], cur=null, overlay=null;
const stayTotal=()=>Math.round(STAYS[S.stay][1]*G[S.g].rate*10)/10;
function statusBar(light){return `<div class="sb" style="color:${light?'#fff':'var(--ink)'};background:${light?'transparent':'inherit'}"><span>9:41</span><i><b style="height:4px"></b><b style="height:7px"></b><b style="height:10px"></b><b style="height:13px"></b><svg viewBox="0 0 26 13" width="26" height="13" style="margin-left:6px"><rect x=".5" y=".5" width="22" height="12" rx="3.5" fill="none" stroke="currentColor"/><rect x="3" y="3" width="17" height="7" rx="1.5" fill="currentColor"/></svg></i></div>`}
function topBar(t){return `<div class="top"><button class="round" data-act="back" aria-label="Back">${ic('back')}</button><h2>${t}</h2><span></span></div>`}
function navBar(tab){const tabs=[['home','Home','home'],['find','Find','map'],['parking','Parking','park'],['account','Account','user']];const i=tabs.findIndex(t=>t[0]===tab);return `<nav class="nav" aria-label="Tabs"><span class="ind" style="transform:translateX(${i*100}%)"></span>${tabs.map(t=>`<button class="${t[0]===tab?'on':''}" ${t[0]===tab?'aria-current="page"':''} data-tab="${t[0]}" >${ic(t[2])}${t[1]}</button>`).join('')}</nav>`}
