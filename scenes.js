// Each drawing shares a 520 × 400 stage. Motion is tied to the local scroll position.
// data-motion holds x/y travel and an optional angle and pivot in SVG units.
const projectArt=(()=>{
 const ink='#151514',white='#fff',orange='#ffba70',red='#ff5627',green='#a8c8ad',blue='#98c6df',violet='#c0b4ed';
 const ads=[`<g class="scene-part browser">
      <rect x="79" y="70" width="368" height="254" rx="14" fill="#151514" stroke="none"/>
      <rect x="70" y="60" width="368" height="254" rx="14" fill="#fff"/>
      <path d="M70 100h368"/>
      <circle cx="92" cy="80" r="4" fill="#ff5627"/><circle cx="109" cy="80" r="4"/><circle cx="126" cy="80" r="4"/>
      <path d="M185 80h214" stroke-width="12" stroke="#e8e8e4"/>
      <rect x="98" y="128" width="129" height="120" rx="6" fill="#a8c8ad"/>
      <path d="m98 222 49-53 41 45 14-18 25 27" fill="none"/>
      <circle cx="189" cy="157" r="13" fill="#fff"/>
      <path d="M252 143h118m-118 19h76" stroke-width="11"/>
      <path d="M252 192h151m-151 14h130m-130 14h141m-141 14h58M100 274h295m-295 13h220" stroke-width="5" stroke="#848484"/>
      <path data-motion="0 174" d="M46 120h414" stroke="#ff5627" stroke-width="4"/>
    </g>`,
 `<g class="scene-part model">
      <g fill="none" stroke-width="1.4">
        <path d="M90 112C195 112 147 200 260 200S337 150 430 150M90 200h170c113 0 77 50 170 50M90 288c105 0 57-88 170-88"/>
        <circle cx="260" cy="200" r="105" stroke-dasharray="3 6"/>
        <circle cx="260" cy="200" r="85"/>
      </g>
      <g fill="#fff"><circle cx="90" cy="112" r="16"/><circle cx="90" cy="200" r="16"/><circle cx="90" cy="288" r="16"/><circle cx="430" cy="150" r="16"/><circle cx="430" cy="250" r="16"/></g>
      <circle cx="260" cy="200" r="68" fill="#151514"/>
      <g data-motion="0 0 150 260 200"><path d="M260 151v98m-49-49h98m-83-34 68 68m0-68-68 68" stroke-width="13" stroke="#ffba70" stroke-linecap="butt"/></g>
    </g>`,
 `<g class="scene-part script">
      <rect x="147" y="74" width="232" height="270" rx="9" fill="#151514" transform="rotate(8 260 200)"/>
      <rect x="141" y="63" width="232" height="270" rx="9" fill="#fff" transform="rotate(4 260 200)"/>
      <rect x="138" y="58" width="232" height="270" rx="9" fill="#fff"/>
      <path d="M170 98h95m-95 20h70" stroke-width="10"/>
      <path d="M170 157h158m-158 17h143m-143 17h66m-66 33h168m-168 17h151m-151 17h125" stroke-width="5"/>
      <path d="M170 291h89" stroke="#ff5627" stroke-width="8"/>
      <g data-motion="8 -6 9 330 115"><g transform="translate(278 40) rotate(-13 55 55) scale(1.4)" fill="#ffba70"><path d="M15 41h18Q57 39 76 21v58Q56 62 33 61H15a10 10 0 0 1 0-20Zm5 21 7 23h13l-8-23m0-20v19m45-21a10 10 0 0 1 0 20m11-26 8-6m-7 22h9m-10 16 8 6"/></g></g>
    </g>`];
 const rect=(x,y,w,h,fill=white,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
 const box=(x,y,w,h,fill=white,r=12)=>rect(x+8,y+9,w,h,ink,r)+rect(x,y,w,h,fill,r);
 const circle=(x,y,r,fill=white)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
 const path=(d,stroke=ink,width=3,fill='none')=>`<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}"/>`;
 const type=(x,y,s,px=22,c=ink)=>`<text x="${x}" y="${y}" font-size="${px}" font-family="DM, sans-serif" font-weight="700" text-anchor="middle" stroke="none" fill="${c}">${s}</text>`;
 const move=(values,art)=>`<g data-motion="${values}">${art}</g>`;
 const place=(x,y,s,art)=>`<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
 const trace=(d,c=red,w=6)=>`<path d="${d}" pathLength="1" stroke-dasharray="1" stroke="${c}" stroke-width="${w}" data-trace=""/>`;
 const check=(x,y,s=1)=>place(x,y,s,circle(0,0,33,green)+path('M-15 0l10 10 21-22',ink,6));
 const spark=(x,y,s=1)=>place(x,y,s,path('M0-28Q3-3 26 0 3 3 0 28-3 3-26 0-3-3 0-28Z',ink,2.6,white));
 const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const profile=(x,y,s,fill)=>place(x,y,s,circle(0,0,53,fill)+circle(0,-13,17)+path('M-34 33a34 30 0 0 1 68 0Q0 60-34 33Z',ink,3,white));
 const coin=(x,y,r)=>place(x,y,r/40,circle(3,4,40,ink)+circle(0,0,40,orange)+circle(0,0,31,orange)+path('M-15 0H15M0-15V15',ink,7));
 const phone=()=>box(157,39,200,308,white,25)+rect(215,51,82,11,ink,6)+path('M229 331h54',ink,6);
 const scan=(x,y,w,h)=>move('0 '+h,path('M'+x+' '+y+'h'+w,red,5));
 const bars=(x,y,lines)=>lines.map((l,i)=>path('M'+x+' '+(y+17*i)+'h'+l,i? '#81817e':ink,i?5:8)).join('');
 const photo=(x,y,s)=>place(x,y,s,rect(0,0,136,101,blue,7)+circle(98,29,12)+path('M0 86l45-50 39 46 18-19 34 26v6q0 6-6 6H6q-6 0-6-6Z',ink,2.6,green));
 const features=(x,y,s)=>place(x,y,s,times(3,k=>`<g transform="translate(${k*36} ${-k*18})">${rect(0,0,142,142,[white,orange,white][k],7)}${times(4,r=>times(4,c=>rect(10+c*32,10+r*32,25,25,[ink,blue,white,green,orange][(c*r+c+2*r+k)%5],2)))}</g>`));
 const arrow=path('M0 0h69m-15-15L69 0 54 15',ink,4);
 const skill=[
  box(65,78,382,226)+path('M65 119H447')+circle(87,99,5,red)+circle(105,99,5)+circle(123,99,5)+
  profile(155,208,1.14,blue)+profile(358,208,1.14,green)+move('-12 -18 -5 260 115',rect(203,61,114,73,orange)+path('M246 134l-13 16v-16',ink,3,orange)+type(260,111,'&lt;/&gt;',35))+
  move('16 0',place(213,212,1,arrow))+path('M135 282h40m163 0h40',ink,6),
  move('0 40',coin(251,73,1.27*40))+box(99,145,311,165,green,21)+path('M101 174h306')+
  rect(285,193,131,73,white,19)+circle(322,229,12,ink)+type(182,243,'+1',52)+
  move('0 -22 24 429 118',spark(429,118))+move('0 14',spark(86,130,.72)),
  box(78,78,259,236)+rect(98,100,218,119,violet,8)+path('M177 192l37-65 41 65Z',ink,3,orange)+circle(179,167,29,green)+
  bars(103,249,[137,188,123])+move('0 0 -14 375 212',profile(375,212,1.18,orange))+
  move('-83 10',coin(386,91,33))+move('0 -16',check(309,300,1.13))
 ];
 const career=[
  box(93,65,330,257)+profile(178,161,1.02,green)+bars(259,129,[105,82,117,91])+
  rect(121,239,83,49,blue,24)+type(163,270,'SQL',21)+rect(217,239,139,49,orange,24)+type(286,270,'Python',21)+
  move('0 -24',check(399,105,1.2))+move('15 0',spark(76,285,.8)),
  box(63,91,173,203)+box(277,91,173,203)+type(149,134,'Skills',23)+type(363,134,'Role',23)+
  times(3,i=>rect(87,159+i*37,[92,120,64][i],16,blue,8)+rect(301,159+i*37,[92,120,120][i],16,i===2?orange:green,8))+
  move('76 -26',path('M235 251l49 55',ink,19)+circle(205,207,58,white)+path('M172 207h66',red,9)),
  box(72,65,367,247)+path('M110 271h285',ink,2)+
  path('M112 267v-41h82v-50h97v-49h97v140Z',ink,3,green)+
  trace('M119 203l81-52 84-55 64-29',red,5)+
  move('45 -24',circle(163,167,18,orange))+path('M354 126V44l55 20-55 19',ink,4,orange)+check(377,260,1.1)
 ];
 const mail=[
  box(94,127,327,172,white,15)+move('0 -50',rect(129,115,255,165)+type(162,156,'@',32)+bars(195,142,[100,148])+bars(153,196,[184,199,134]))+
  path('M94 141l162 106 165-106v145q0 13-13 13H107q-13 0-13-13Z',ink,3,white)+path('M100 294l111-77m204 77-111-77')+scan(75,83,368,169),
  path('M181 190H225Q252 190 252 155V99H312M181 190H312M181 190H225Q252 190 252 225V281H312')+
  box(52,141,130,94)+path('M54 149l64 46 62-46')+
  ['Spam','Phishing','Safe'].map((s,i)=>rect(308,68+i*91,151,61,[orange,'#ff947c',green][i],30)+type(383,106+i*91,s,21)).join('')+
  move('89 0',circle(203,190,13,ink)),
  box(82,82,350,231)+path('M147 236a110 110 0 0 1 55-95',green,25)+path('M213 135a110 110 0 0 1 88 0',orange,25)+path('M312 141a110 110 0 0 1 55 95',red,25)+
  move('0 0 122 257 236',path('M257 236l-83-25',ink,8))+circle(257,236,14,ink)+type(257,288,'Threat score',22)+
  move('0 -14',path('M392 77l46 16v35q0 33-46 58-46-25-46-58V93Z',ink,3,white)+path('M392 107v23m0 16v1',ink,8))
 ];
 const cross=(x,y,s)=>place(x,y,s,circle(0,0,49,green)+path('M-10-29H10V-10H29V10H10V29H-10V10H-29V-10H-10Z',ink,3,white));
 const medi=[
  phone()+photo(181,84,1.08)+bars(183,227,[119,145,102])+rect(182,281,148,29,green,14)+
  move('-24 16',cross(378,91,1.06))+move('16 -25',rect(74,228,124,72,orange,14)+path('M89 265h20l11-20 18 40 14-20h31',ink,4)),
  photo(50,141,1.08)+place(213,196,.52,arrow)+features(266,149,.94)+scan(38,137,173,116)+move('0 -14',spark(404,317,.78)),
  path('M162 124Q238 124 238 191T308 258M162 272Q238 272 238 206T308 139')+
  photo(53,72,.96)+rect(54,221,132,97,white)+path('M69 271h19l12-25 17 45 14-27 10 7h28',red,4)+
  box(295,88,155,220)+cross(373,155,.86)+bars(319,224,[99,71,96])+move('0 0 175 238 198',circle(238,198,30,orange)+path('M223 198h30m-15-15v30',ink,5))
 ];
 return [ads,skill,career,mail,medi];
})();
