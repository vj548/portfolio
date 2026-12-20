// Self-contained illustrations for the biography and six skill groups.
(()=>{
 const root=document.querySelector('#about'),one=s=>root.querySelector(s);
 const black='#151514',white='#fff',blue='#98c6df',orange='#ffba70',coral='#ff7851',mint='#a8c8ad',lilac='#c0b4ed';
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const svg=art=>`<svg viewBox="0 0 520 400" focusable="false">${art}</svg>`;
 const path=(d,f='none',c=black,w=2.7)=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
 const line=(d,w=3,c=black)=>path(d,'none',c,w);
 const dot=(x,y,r,f=white)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
 const rect=(x,y,w,h,f=white,r=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
 const panel=(x,y,w,h,f,r)=>rect(x+8,y+8,w,h,black,r)+rect(x,y,w,h,f,r);
 const label=(x,y,text,size=19,color=black)=>`<text x="${x}" y="${y}" stroke="none" fill="${color}" font-family="DM, sans-serif" font-size="${size}" font-weight="700" text-anchor="middle">${text}</text>`;
 const place=(x,y,s,inner)=>`<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
 const travel=(params,inner)=>`<g data-travel="${params}">${inner}</g>`;
 const twinkle=(x,y,s)=>place(x,y,s,path('M0-23Q2-2 21 0 2 2 0 23-2 2-21 0-2-2 0-23Z',white));
 const pointer=(x,y,s)=>place(x,y,s,path('M0 0L51 25 29 30 19 52Z',black)+path('M-4-5L47 20 25 25 15 47Z',white));
 const dots=(x,y)=>dot(x,y,4,coral)+dot(x+17,y,4,orange)+dot(x+34,y,4,mint);
 const tree=(x,y,s)=>place(x,y,s,path('M-27-30Q-42-48-28-67C-38-105 5-143 21-92Q41-67 29-52C42-23 3-6-27-30Z',mint)+line('M0 0v-79m0 34-15-14m15 3 13-12'));
 const cloud=(x,y,s)=>place(x,y,s,path('M0 0a17 17 0 0 1 19-17 26 26 0 0 1 49-6A21 21 0 0 1 93 0Z',white));
 const wing=(x)=>place(x,0,1,rect(0,201,125,116,white,1)+rect(-5,193,135,12,orange,2)+many(3,i=>rect(15+i*36,222,21,30,blue,1)+rect(15+i*36,268,21,30,blue,1)));
 const campus=
  travel('0 -76',dot(403,154,51,orange)+many(12,i=>`<g transform="rotate(${30*i} 403 154)">${line('M403 92V81')}</g>`))+
  travel('63 0',cloud(28,121,.95))+travel('-48 0',cloud(387,168,.75))+
  travel('68 -31',line('M131 89q12-5 17 7 4-13 17-9M101 73q8-2 12 6 3-9 11-7'))+
  line('M260 147V64')+path('M260 64c22-15 38 12 63-1v35c-26 12-42-16-63 1Z',coral)+
  wing(83)+wing(312)+rect(185,172,150,145,white,1)+rect(179,176,162,14,orange,2)+
  path('M166 176l94-65 94 65Z',white)+dot(260,149,17,orange)+travel('0 0 180 260 149',line('M260 136v13l8 4'))+
  many(4,i=>place([188,211,295,318][i],192,1,rect(0,0,14,112,white,1)+rect(-3,0,20,8,white,1)+rect(-3,104,20,8,white,1)))+
  path('M238 307v-59a22 22 0 0 1 44 0v59Z',blue)+line('M260 226v78M238 252h44')+
  rect(177,305,166,10,white,1)+rect(170,315,180,10,white,1)+rect(160,325,200,10,white,1)+
  tree(90,335,1.12)+tree(430,335,1.29)+tree(461,335,.72)+line('M33 335h454M74 348h66m242 0h54M180 346l-34 26m194-26 34 26');
 const sky=one('.campus');
 sky.innerHTML=svg(campus);
 const editor=panel(67,66,356,244)+line('M67 108h356M119 108v202')+dots(91,87)+label(251,93,'main.py',17)+
  many(5,i=>label(93,144+i*35,i+1,16,'#777'))+
  line('M150 139h43m15 0h81m-113 35h67m-67 70h52m-78 35h85',10)+
  line('M260 174h51m-135 35h51m14 0h79',10,coral)+travel('0 105',line('M133 126v25',5,coral))+
  travel('-30 -37',panel(322,238,136,100,orange,16)+line('M369 269l-19 18 19 18m44-36 18 18-18 18m-16-47-13 57',6));
 const points=[[85,112],[85,195],[85,278],[242,75],[242,155],[242,235],[242,315],[411,140],[411,250]];
 const neural=points.slice(3,7).map(([x,y])=>[0,1,2,7,8].map(i=>line('M'+x+' '+y+'L'+points[i].join(' '),1.55)).join('')).join('')+
  [[0,4],[1,5],[2,6],[3,7],[4,7],[5,8],[6,8]].map(([i,j])=>{
   const [x,y]=points[i],[a,b]=points[j];return line('M'+x+' '+y+'L'+a+' '+b,4)+travel([a-x,b-y].join(' '),dot(x,y,8,coral));
  }).join('')+points.map(([x,y],i)=>dot(x+4,y+4,i>=7?32:24,black)+dot(x,y,i>=7?32:24,i>=7?mint:i<3?white:blue)).join('')+
  line('M398 139l10 10 16-20m-24 110 22 22m0-22-22 22',5)+travel('0 -25',twinkle(454,94,.9));
 const agent=panel(136,121,248,173,white,44)+line('M260 120V83',5)+dot(260,78,13,orange)+
  rect(159,152,202,103,black,36)+rect(117,179,19,57,orange,9)+rect(384,179,19,57,orange,9)+
  travel('24 0',rect(197,176,16,36,white,8)+rect(281,176,16,36,white,8))+
  line('M241 224q19 17 38 0',5,white)+
  travel('23 -30',path('M61 96q0-14 14-14h103q14 0 14 14v42q0 14-14 14h-14v21l-28-21H75q-14 0-14-14Z',orange)+many(3,i=>dot(104+23*i,117,5,black)))+
  travel('-24 -36',path('M322 272h24l22-22v22h90q12 0 12 12v52q0 12-12 12H322q-12 0-12-12v-52q0-12 12-12Z',blue)+line('M332 298h104m-104 22h66',6))+
  travel('0 0 70 409 105',twinkle(409,105,1.25)+twinkle(444,131,.65));
 const disk=(y,c)=>path('M93 '+y+'v56a100 28 0 0 0 200 0v-56Z',c)+
  `<ellipse cx="193" cy="${y}" rx="100" ry="28" fill="${c}"/>`+
  dot(131,y+45,5,black)+dot(149,y+48,5);
 const database=disk(226,white)+travel('0 -12',disk(170,white))+travel('0 -24',disk(114,blue))+
  travel('-24 -18',panel(269,188,177,127,white,9)+rect(269,188,177,36,orange,8)+
   line('M269 224h177m-177 30h177m-177 30h177M324 224v91M383 224v91',2)+label(358,213,'SQL',20)+
   many(3,i=>many(3,j=>line('M'+(287+58*i)+' '+(239+j*30)+'h20',5,i===j?coral:black))))+
  travel('-18 24',line('M327 101h69v44m-12-12 12 12 12-12',5)+dot(327,101,8,orange));
 const web=panel(63,67,338,237)+dots(87,88)+line('M63 108h338')+rect(157,82,222,12,'#deded8',6)+
  rect(85,134,139,144,lilac,8)+dot(185,167,16,orange)+path('M85 243l47-59 43 47 20-20 29 32v27q0 8-8 8H93q-8 0-8-8Z',mint)+
  line('M247 151h102m-102 19h64',9)+line('M247 198h89m-89 14h79',5,'#777')+rect(244,240,82,27,orange,13)+
  travel('-35 -20',panel(350,142,111,198,white,18)+rect(382,153,47,6,black,3)+rect(362,176,87,68,lilac,5)+dot(423,196,8,orange)+path('M362 230l26-30 33 31 13-13 15 14v12h-87Z',mint)+line('M368 263h69m-69 14h44',5)+rect(367,296,55,16,orange,8))+
  travel('49 -42',pointer(225,289,.92));
 const tools=panel(72,70,257,228)+dots(94,92)+line('M72 113h257')+
  line('M134 149v119m0-80c0 51 92 0 92 51v29',6)+dot(134,152,13,orange)+dot(134,196,13,blue)+dot(134,261,13,mint)+dot(226,261,13,coral)+
  travel('0 -53',dot(134,251,7,black))+
  panel(282,126,155,178,white,14)+rect(303,148,114,62,lilac,5)+line('M306 230h94',6)+
  many(3,i=>dot(317+i*40,268,15,[coral,orange,mint][i]))+
  travel('-47 28',pointer(414,232,1.03))+travel('0 -22',twinkle(396,87,1.06));
 const drawings=[editor,neural,agent,database,web,tools];
 const colors=[blue,orange,mint,lilac,'#ff9c80','#a6c9cb'];
 const list=one('.skill-list'),pin=one('.skill-pin'),nav=one('.skill-nav');
 const details=[...list.querySelectorAll('details')];
 const rows=details.map((d,i)=>{
  const row=document.createElement('div');
  row.className='skill-row';
  row.style.setProperty('--tint',colors[i]);
  row.style.setProperty('--i',i);
  const card=document.createElement('div');
  card.className='skill-sheet';
  card.innerHTML='<div class="skill-art" aria-hidden="true">'+svg(drawings[i])+'</div>';
  const mark=document.createElement('div');mark.className='skill-mark';
  d.before(mark,row);row.append(card);card.append(d);
  d.id='skill-'+(i+1);
  const button=document.createElement('button');
  button.setAttribute('aria-label','Go to '+d.querySelector('summary').textContent);
  button.setAttribute('aria-controls',d.id);
  button.textContent=String(i+1).padStart(2,'0');
  button.onclick=()=>jump(i);nav.append(button);
  d.addEventListener('focusin',e=>{if(stacking&&selected!==i&&e.target.matches(':focus-visible'))jump(i,true)});
  return row;
 });
 const layers=rows.map(row=>row.querySelector('.skill-art'));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=n=>Math.min(1,Math.max(0,n));
 const school=one('.timeline'),heading=document.querySelector('header');
 function bindMotion(parent){
  const tracks=Array.from(parent.querySelectorAll('[data-travel]'),el=>[el,...el.dataset.travel.split(' ').map(Number)]);
  let last=-1;
  return t=>{
   if(t===last)return;
   last=t;
   for(const [el,x,y,angle=0,cx=0,cy=0] of tracks)
    el.setAttribute('transform',`translate(${x*t} ${y*t}) rotate(${angle*t} ${cx} ${cy})`);
  };
 }
 const motion=layers.map(bindMotion),moveCampus=bindMotion(sky);
 let selected=-1,pending=0,enabled=false,ranges=[],viewport=0,headerHeight=0,stacking=false;
 const sheets=rows.map(row=>row.firstElementChild);
 const turns=[-3,4,-3.5,3,-4,3.5];
 const smooth=t=>t*t*(3-2*t);
 function select(index){
  if(index===selected)return;
  selected=index;
  rows.forEach((row,i)=>{
   if(i===index)nav.children[i].setAttribute('aria-current','step');
   else nav.children[i].removeAttribute('aria-current');
  });
 }
 const lastPaint=[];
 function paint(){
  pending=0;
  const top=list.getBoundingClientRect().top;
  const campus=sky.getBoundingClientRect(),education=school.getBoundingClientRect();
  let index=0;
  for(let i=0;i<ranges.length;i++){
   const {start,height,inset}=ranges[i];
   // Use the normal-flow positions, even with multiple sticky sheets on screen.
   const gap=top+start-inset;
   const next=ranges[i+1];
   const span=viewport-inset;
   const enter=smooth(clamp(1-gap/span));
   const cover=next?smooth(clamp(1-(top+next.start-next.inset)/height)):0;
   if(gap<Math.min(span*.51,height*.56))index=i;
   const depth=clamp(-gap/height/5);
   const phase=reduced.matches ? .5 : clamp((viewport-start-top)/(span+height*.38));
   const previous=lastPaint[i];
   if(previous&&previous.enter===enter&&previous.cover===cover&&previous.depth===depth&&previous.phase===phase)continue;
   lastPaint[i]={enter,cover,depth,phase};
   if(stacking){
    const scale=1-.06*(1-enter)-.036*cover-.11*depth;
    const turn=turns[i]*(1-enter);
    sheets[i].style.transform='translate3d(0,0,0) scale('+scale+') rotate('+turn+'deg)';
    sheets[i].style.setProperty('--veil',cover*.28);
    // Keep a taller sheet from peeking out below a shorter one.
    // Clip the stationary row continuously, leaving the sheet shadow intact.
    const cut=smooth(clamp((cover-.65)/.35));
    if(!previous||previous.cut!==cut)
     rows[i].style.clipPath='inset(-52px -52px calc('+(cut*53)+'% - 15px) -52px)';
    lastPaint[i].cut=cut;
    layers[i].style.transform='translate3d('+(i%2?1:-1)*(1-enter)*12+'%,0,0) rotate('+(1-enter)*turns[i]*-3+'deg)';
   }
   if(previous?.phase!==phase)motion[i](phase);
  }
  select(index);
  moveCampus(reduced.matches ? .5 : clamp((viewport-campus.top)/(viewport+campus.height-headerHeight)));
  school.style.setProperty('--education',reduced.matches?1:clamp((viewport*.84-education.top)/education.height));
 }
 function schedule(){if(enabled&&!pending)pending=requestAnimationFrame(paint)}
 function measure(){
  viewport=document.querySelector('#vh').offsetHeight||innerHeight;
  headerHeight=heading.offsetHeight;
  const inset=headerHeight+(getComputedStyle(pin).position==='sticky'?pin.offsetHeight:0)+10;
  // Keep all text and project links reachable on short screens and with enlarged fonts.
  const step=Math.min(10,Math.round(viewport*.01));
  const fits=viewport>485&&rows.every(row=>row.offsetHeight+inset+step*5+12<=viewport);
  const canStack=!reduced.matches&&fits;
  list.style.setProperty('--stack-top',inset+'px');
  list.style.setProperty('--lip',step+'px');
  if(canStack!==stacking){
   lastPaint.length=0;stacking=canStack;
   list.classList.toggle('stacking',stacking);
   if(!stacking)rows.forEach((row,i)=>{
    sheets[i].style.removeProperty('transform');
    sheets[i].style.removeProperty('--veil');
    row.style.removeProperty('clip-path');
    layers[i].style.removeProperty('transform');
   });
  }
  // Sticky offsetTop changes during scroll. The slots never move.
  ranges=rows.map((row,i)=>({start:row.previousElementSibling.offsetTop,height:row.offsetHeight,inset:inset+(stacking?i*step:0)}));
  schedule();
 }
 function jump(i,keyboard=false){
  const {start,inset}=ranges[i];
  const top=scrollY+list.getBoundingClientRect().top+start-inset;
  window.scrollTo({top,behavior:keyboard||reduced.matches?'instant':'smooth'});
 }
 window.addEventListener('restore-section',e=>{
  if(e.detail!=='skills'||selected<0)return;
  measure();jump(selected,true);
 });
 // Scroll is native. Update only while About is close to the viewport.
 const near=new IntersectionObserver(([entry])=>{
  enabled=entry.isIntersecting;
  if(enabled){measure();window.addEventListener('scroll',schedule,{passive:true})}
  else window.removeEventListener('scroll',schedule);
 },{rootMargin:'240px 0px'});
 const size=new ResizeObserver(measure);
 [root,heading,pin,list,document.querySelector('#vh'),...rows].forEach(el=>size.observe(el));
 near.observe(root);
 // ResizeObserver tracks the stable viewport and all card heights. Mobile
 // address bar movement alone must not rebuild the stack.
 reduced.addEventListener('change',()=>{
  root.querySelectorAll('.entering').forEach(el=>el.classList.remove('entering'));
  measure();
 });
 measure();paint();
 if(!reduced.matches){
  const reveal=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries)if(isIntersecting){
    target.classList.remove('entering');reveal.unobserve(target);
   }
  },{rootMargin:'0px 0px 4% 0px'});
  root.querySelectorAll('.bio-text>*,.education h3,.school').forEach(el=>{
   if(el.getBoundingClientRect().top>=innerHeight){
    el.classList.add('emerge','entering');reveal.observe(el);
   }
  });
 }
})();
