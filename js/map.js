{
const ell=(r,w,c)=>`<ellipse cx="200" cy="212" rx="${r}" ry="${r*.92}" fill="none" stroke="#D3DED7" stroke-width="${w+4}"/><ellipse cx="200" cy="212" rx="${r}" ry="${r*.92}" fill="none" stroke="#fff" stroke-width="${w}"/>`;
const rad=[-100,-30,25,95,160,210].map(d=>{const a=d*Math.PI/180;const x1=200+28*Math.cos(a),y1=212+26*Math.sin(a),x2=200+420*Math.cos(a),y2=212+390*Math.sin(a);return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#D3DED7" stroke-width="10"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="6"/>`}).join('');
const PINS={citadel:[205,262,'1,000 IQD'],gulan:[282,108,'1,500 IQD'],family:[300,222,'500 IQD']};
const ROUTES={citadel:'M124 148 L150 168 L178 196 L196 236 L205 258',gulan:'M124 148 L140 118 L170 100 L220 96 L262 104 L280 108',family:'M124 148 L150 168 L178 196 L230 208 L290 218 L300 222'};
const lab=(t,x,y,c='#586E68',s=10)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="600" fill="${c}" letter-spacing=".4">${t}</text>`;
window.mapSVG=(sel,opts={})=>{const pins=Object.entries(PINS).filter(([k])=>!opts.only||k===opts.only).map(([k,[x,y,p]])=>{const on=k===sel;const w=on?104:86,h=on?36:28;return `<g class="pin" data-pin="${k}" role="button" tabindex="0" aria-label="${G[k].name}, ${p} per hour"><rect x="${x-(on?14:0)}" y="${y-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${on?'#006B5E':'#fff'}" style="filter:drop-shadow(0 4px 8px rgba(20,46,42,.18))"/><text x="${x-(on?14:0)+12}" y="${y+4}" font-size="${on?13:11}" font-weight="700" fill="${on?'#fff':'#142E2A'}">P ${p}</text></g>`}).join('');
 return `<svg viewBox="0 0 390 420" preserveAspectRatio="xMidYMid slice" aria-label="Map of Erbil ring roads around the Citadel">
 <rect width="390" height="420" fill="#EEF3EE"/><rect x="250" y="-40" width="190" height="120" rx="60" fill="#E6ECE7"/><rect x="150" y="170" width="110" height="90" rx="45" fill="#F4EEE2"/>
 <rect x="18" y="40" width="120" height="92" rx="38" fill="#CFE6D3" transform="rotate(-12 78 86)"/><rect x="178" y="262" width="48" height="24" rx="12" fill="#CFE6D3"/><rect x="30" y="300" width="80" height="56" rx="26" fill="#D8EBDB"/>
 ${rad}${ell(62,6)}${ell(105,9)}${ell(168,12)}${ell(236,12)}
 <ellipse cx="200" cy="212" rx="29" ry="23" fill="#F1DDB0" stroke="#EFC568" stroke-width="2.5"/><ellipse cx="200" cy="212" rx="18" ry="14" fill="#F7E9C9"/>
 ${lab('ERBIL CITADEL',104,250,'#142E2A')}${lab('ANKAWA',300,30)}${lab('SAMI ABDULRAHMAN',24,80,'#14734C',9)}${lab('PARK',24,92,'#14734C',9)}${lab('FAMILY MALL',300,270,'#586E68',9)}${lab('GULAN ST',236,74,'#586E68',9)}
 <circle r="10" fill="#EFC568" stroke="#fff" stroke-width="2"><animateMotion dur="9s" repeatCount="indefinite" path="M95 212 a105 96.6 0 1 1 210 0 a105 96.6 0 1 1 -210 0"/></circle>
 ${sel&&!opts.noRoute?`<path d="${ROUTES[sel]}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path class="route" d="${ROUTES[sel]}" fill="none" stroke="#006B5E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`:''}
 ${opts.noRoute?'':`<circle cx="124" cy="148" r="20" fill="#006B5E" opacity=".16"><animate attributeName="r" values="12;22;12" dur="2s" repeatCount="indefinite"/></circle><circle cx="124" cy="148" r="8" fill="#006B5E" stroke="#fff" stroke-width="3"/>`}
 ${sel&&!opts.noRoute?`<g transform="translate(${opts.eta?140:140},${110})"><rect width="58" height="22" rx="11" fill="#0B3B34"/><text x="29" y="15" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${G[sel].eta}</text></g>`:''}
 ${pins}</svg>`};
}
