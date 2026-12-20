const projects=[
 ['Ad Generating Agent','AI & Agents','Turns website content into an ad script.','The agent reads a website, extracts relevant information and drafts an ad script with a language model. I deployed the complete workflow in Beak AI Studio.','Python · LLM agents · Prompt engineering · Beak AI Studio','ad_generating_agent-','#98c6df'],
 ['Skill Exchange','Full Stack','A credit system for peer-to-peer learning.','Students can earn credits by teaching a skill and spend them to learn from a peer. The platform tracks transactions and uses AI to help moderate content.','Python · MongoDB · AI moderation','skill-exchange-','#ffba70'],
 ['Career Grimoire','Machine Learning','Maps current skills to career paths.','A career advisor that compares someone’s skills with the skills needed for a target role and highlights the gaps.','Machine learning · Skill gap modeling','career-grimoire','#b5cfa7'],
 ['Mail Guardian','Natural Language Processing','Scores emails for spam and phishing risk.','Mail Guardian analyzes the text of an email, classifies it as spam, phishing or safe, and assigns a threat score.','Python · NLP · Scikit-learn','mailagent','#ff896f'],
 ['MediScan','Computer Vision','Combines a CNN with symptom analysis.','A mobile healthcare proof of concept built with Expo Go. The prototype combines a convolutional neural network with symptom analysis.','Python · CNN · Expo Go','Medscan','#c0b4ed']
];
const icons=[
 '<path d="M15 41h18Q57 39 76 21v58Q56 62 33 61H15a10 10 0 0 1 0-20Zm5 21 7 23h13l-8-23m0-20v19m45-21a10 10 0 0 1 0 20m11-26 8-6m-7 22h9m-10 16 8 6"/>',
 '<circle cx="32" cy="46" r="12"/><circle cx="69" cy="51" r="12"/><path d="M9 78c0-24 43-24 43 0H9Zm44-10c10-9 37-6 37 14H60M24 23q28-22 52 4M65 27h11V16"/>',
 '<circle cx="50" cy="50" r="41"/><circle cx="50" cy="50" r="35"/><path d="m68 25-9 33-27 17 9-33Z M41 42l18 16M50 15v6m0 58v6M15 50h6m58 0h6"/>',
 '<rect x="7" y="22" width="82" height="55" rx="7"/><path d="m10 26 38 29 37-29M9 75l28-28"/><path fill="var(--tint)" d="m74 48 20 8v12q-2 16-20 24-18-8-20-24V56Z"/><path d="m65 69 7 7 13-15"/>',
 '<path d="M34 11h32v23h23v32H66v23H34V66H11V34h23Z"/><path d="M20 51h14l7-12 10 23 7-15 4 4h18"/>'
];
const $=s=>document.querySelector(s),section=$('#projects'),panel=$('.pinned'),stage=$('.stage'),arc=$('.arc'),modal=$('dialog'),content=$('#content'),menu=$('.menu'),nav=$('nav');
function toggleMenu(show){nav.classList.toggle('open',show);menu.setAttribute('aria-expanded',show)}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
const walkthroughs=[
 [
  ['Read the website','The agent starts with a URL and extracts the text that describes the product or service.'],
  ['Shape the message','I pair that text with instructions for the language model so it can focus the ad on the product’s features.'],
  ['Write the script','The model turns the prompt into a script for review. I deployed the whole workflow in Beak AI Studio.']
 ],
 [
  ['Teach a skill','A student shares a skill with a peer. AI moderation helps review the content students share.'],
  ['Earn credits','The platform records the exchange in MongoDB and credits the student who taught the skill.'],
  ['Learn from a peer','The student spends those credits on another lesson. For example, someone who taught Python could use their credits to learn design.']
 ],
 [
  ['Start with a skill profile','The student lists what they already know and picks a role they want to explore.'],
  ['Compare the two profiles','The advisor compares the student’s skills with the requirements of the chosen role.'],
  ['Find the next skill to learn','The missing skills become a study list. For example, a Python user looking at a data analyst role might see SQL as a gap.']
 ],
 [
  ['Read the message','Mail Guardian takes the email text and prepares it for natural language processing.'],
  ['Classify the email','A Scikit-learn model looks for patterns in the language and assigns one of three labels — spam, phishing or safe.'],
  ['Review the risk','The result pairs the label with a threat score so the reader can decide which messages deserve a closer look.']
 ],
 [
  ['Collect the inputs','In the Expo Go prototype, the user supplies an image and describes their symptoms.'],
  ['Analyze the image','A convolutional neural network looks for visual patterns. The symptom analysis provides a second source of information.'],
  ['Compare the signals','The prototype brings the image result and symptoms together for review. This proof of concept is for research use only.']
 ]
];
const phases=[
 ['Input','Language model','Output'],['Peer learning','Credits','Exchange'],
 ['Profile','Skill matching','Learning plan'],['Inbox','Classification','Threat score'],
 ['Mobile app','Computer vision','Research prototype']
];
const colors=['#98c6df','#ffba70','#a8c8ad','#ff997f','#c0b4ed'];
const readerTop=$('.reader-top'),readingProgress=$('.reading-progress');
let stopReader=()=>{};
function showProject(i){
 stopReader();
 const [name,,,,stack,repo]=projects[i];
 $('.chapter').textContent='Project '+String(i+1).padStart(2,'0')+' / '+String(projects.length).padStart(2,'0');
 content.dataset.project=i;
 const steps=walkthroughs[i],tones=[colors[i],colors[[1,2,4,0,1][i]],colors[[2,0,1,2,2][i]]];
 content.innerHTML=`
  <div class="case-title"><div class="eyebrow">Project walkthrough</div>
   <h2 id="dialog-title" tabindex="-1">${name}<span>.</span></h2></div>
  <div class="story">
   <div class="visual-pin">
    <div class="screen" style="background-color:${tones[0]}">
     <svg viewBox="0 0 520 400" class="scene" aria-hidden="true">
      ${projectArt[i].map((art,j)=>`<g class="drawing${j===0?' showing':''}">${art}</g>`).join('')}
     </svg>
     <div class="scene-dots" role="group" aria-label="Walkthrough steps">
      ${steps.map(([label],j)=>`<button aria-label="Step ${j+1} – ${label}" aria-controls="part-${j}"></button>`).join('')}
     </div>
    </div>
   </div>
   <div class="steps">
    ${steps.map(([label,body],j)=>`<article id="part-${j}">
     <div class="eyebrow">${phases[i][j]}</div><h3>${label}</h3><p>${body}</p>
     ${j===2&&repo?'<a class="pill primary" href="https://github.com/vj548/'+repo+'" target="_blank" rel="noopener"><svg><use href="#github"/></svg>View on GitHub</a>':''}
    </article>`).join('')}
   </div>
  </div>
  <div class="dialog-tools">
   <div class="tech"><span>${stack.split(' · ').join('</span><span>')}</span></div>
   <button class="next-detail">Next project <span aria-hidden="true">→</span></button>
  </div>`;
 $('.next-detail').onclick=()=>showProject((i+1)%projects.length);
 if(!modal.open){
  // The dialog has its own scrollbar. Use the full window so its content
  // lines up with the page, including on desktops with a reserved gutter.
  modal.style.setProperty('--reader-width',innerWidth+'px');
  modal.showModal();
 }
 modal.scrollTop=0;
 $('#dialog-title').focus({preventScroll:true});
 stopReader=animateStory(tones);
}
function animateStory(tones){
 const screen=$('.screen'),pin=$('.visual-pin'),articles=[...content.querySelectorAll('article')];
 const indicators=[...content.querySelectorAll('.scene-dots button')];
 const drawings=[...content.querySelectorAll('.drawing')];
 const layers=drawings.map(g=>[...g.querySelectorAll('[data-motion]')].map(el=>[el,...el.dataset.motion.split(' ').map(Number)]));
 const traces=drawings.map(g=>g.querySelector('[data-trace]'));
 let ranges=[],scene=-1,frame=0,travel=1,phase=0,readerWidth=0,readerHeight=0;
 const viewport=$('#vh');
 function paint(){
  frame=0;
  const y=modal.scrollTop;
  let index=0;
  while(index+1<ranges.length&&y>=ranges[index+1].start)index++;
  if(scene!==index){
   scene=index;
   screen.style.backgroundColor=tones[index];
   articles.forEach((article,j)=>{
    const active=j===index;
    article.classList.toggle('current',active);
    drawings[j].classList.toggle('showing',active);
    if(active)indicators[j].setAttribute('aria-current','step');
    else indicators[j].removeAttribute('aria-current');
   });
  }
  const {start,length}=ranges[index];
  phase=clamp((y-start)/length);
  const t=reduced.matches ? .5 : phase;
  for(const [el,x,dy,angle=0,cx=0,cy=0] of layers[index]){
   el.setAttribute('transform',`translate(${x*t} ${dy*t}) rotate(${angle*t} ${cx} ${cy})`);
  }
  if(traces[index])traces[index].style.strokeDashoffset=reduced.matches?0:(1-t)*.9;
  readingProgress.style.transform='scaleX('+clamp(y/travel)+')';
 }
 function requestPaint(){if(!frame)frame=requestAnimationFrame(paint)}
 // Cache boundaries on resize. The scroll handler only schedules one frame.
 function measure(){
  const top=readerTop.offsetHeight;
  const stacked=getComputedStyle($('.story')).display==='block';
  const base=top+(stacked?pin.offsetHeight:0);
  // The toolbar changes the visible height mid-swipe. Keep scene boundaries
  // tied to the same stable units as the pinned illustration and articles.
  const height=viewport.offsetHeight||modal.clientHeight;
  const width=modal.clientWidth;
  const reflow=scene>=0&&(readerWidth!==width||readerHeight!==height);
  readerWidth=width;readerHeight=height;
  const focus=base+(height-base)*.47;
  travel=Math.max(1,modal.scrollHeight-modal.clientHeight);
  const offsets=articles.map(el=>el.getBoundingClientRect().top+modal.scrollTop-focus);
  ranges=articles.map((el,j)=>{
   const start=j===0?0:offsets[j];
   const end=j===2?travel:offsets[j+1];
   return {start,length:Math.max(1,end-start),center:Math.max(0,Math.min(travel,offsets[j]+el.offsetHeight*.5))};
  });
  if(reflow){
   // Preserve the point within a story step when its illustration moves
   // between the top and side of the viewport.
   const {start,length}=ranges[scene];
   const offset=Math.min(length-(scene===ranges.length-1?0:1),length*phase);
   modal.scrollTo({top:Math.round(start+offset),behavior:'instant'});
  }
  requestPaint();
 }
 indicators.forEach((button,j)=>button.onclick=()=>{
  modal.scrollTo({top:ranges[j].center,behavior:reduced.matches?'instant':'smooth'});
 });
 const observer=new ResizeObserver(measure);
 [modal,content,pin,...articles].forEach(el=>observer.observe(el));
 modal.addEventListener('scroll',requestPaint,{passive:true});
 reduced.addEventListener('change',requestPaint);
 measure();
 return ()=>{
  observer.disconnect();cancelAnimationFrame(frame);
  reduced.removeEventListener('change',requestPaint);
  modal.removeEventListener('scroll',requestPaint);
 };
}
$('.dialog-head button').onclick=()=>modal.close();
modal.onclose=()=>{
 if(modal.open)return;
 stopReader();content.replaceChildren();
};
const size=projects.length,last=size-1,reduced=matchMedia('(prefers-reduced-motion: reduce)');
const limit=n=>Math.max(0,Math.min(last,n));
let active=-1,position=0,target=0,step=0,navH=0,radius=0,angle=0,raf=0,swipe=null,suppress=false;
const dots=[],rollers=[],cards=projects.map(([title,category,summary,desc,tools,repo,color],i)=>{
 const card=document.createElement('button'),dot=document.createElement('button');
 card.className='card';card.style.setProperty('--tint',color);
 card.setAttribute('aria-label','View '+title);card.setAttribute('aria-haspopup','dialog');
 card.innerHTML=`<span class="cover" aria-hidden="true">
   <b>${('<span>0'+(i+1)+'</span>').repeat(5)}</b>
   <svg viewBox="0 0 100 100">${icons[i]}</svg>
  </span><span class="info"><small>${category}</small><strong>${title}</strong><span>${summary}</span></span>`;
 rollers.push(card.querySelector('b'));
 card.onclick=()=>{if(!suppress)showProject(i)};
 dot.setAttribute('aria-label','Show '+title);dot.onclick=()=>go(i);
 $('#cards').append(card);$('.dots').append(dot);dots.push(dot);
 return card;
});
const prev=$('#prev'),nextBtn=$('#next');
let cardRange=1.65;
function drawCards(){
 const index=Math.round(position);
 if(active!==index){
  active=index;
  dots.forEach((dot,i)=>{
   if(i===active)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');
   cards[i].tabIndex=i===active?0:-1;
  });
  prev.setAttribute('aria-disabled',active===0);nextBtn.setAttribute('aria-disabled',active===last);
  arc.style.color=projects[index][6];
 }
 cards.forEach((card,i)=>{
  const distance=i-position;
  // Only the cards near the crest are on screen.
  const visible=Math.abs(distance)<cardRange;
  const visibility=visible?'visible':'hidden';
  if(card.style.visibility!==visibility)card.style.visibility=visibility;
  if(!visible)return;
  const t=distance*angle;
  card.style.transform='translate3d('+radius*Math.sin(t)+'px,'+radius*(1-Math.cos(t))+'px,0) rotate('+t+'rad)';
  rollers[i].style.transform='translate3d(0,'+((distance-2)*20)+'%,0)';
 });
}
let lastFrame=0;
function tick(time){
 raf=0;
 const dt=Math.max(1,Math.min(64,time-lastFrame));lastFrame=time;
 // Damping is measured in milliseconds, so 60 and 120 Hz screens move at the same speed.
 position+=(target-position)*(1-Math.exp(-dt/(swipe?.dragging?30:86)));
 if(Math.abs(position-target)<.0001||reduced.matches)position=target;
 else raf=requestAnimationFrame(tick);
 drawCards();
}
function moveTo(n){
 target=limit(n);
 if(!raf&&target!==position){lastFrame=performance.now();raf=requestAnimationFrame(tick)}
}
let settle,raw=-1,anchor=null,rest=null;
function cancelRest(){
 clearTimeout(settle);rest=null;
}
function settleDial(){
 if(!rest||swipe?.dragging||listMode)return;
 const {at,index}=rest;
 // Rebase after every pause, including a second pause on the same card.
 // Limit the offset to half a step so short gestures still make progress.
 anchor={at:Math.max(index-.5,Math.min(index+.5,at)),index};
 rest=null;moveTo(index);
}
// When a gesture stops between projects the nearest card settles upright.
// Restart the next gesture from there, keeping native page scroll unchanged.
function dialPosition(x){
 if(!anchor)return x;
 const {at,index}=anchor;
 // Spread travel over the remaining distance to the adjacent upright card.
 // This keeps the mapping continuous even after a pause near the midpoint.
 const direction=x>=at?1:-1;
 const end=limit(index+direction);
 if((x-end)*direction>=0){
  anchor=null;
  return x;
 }
 if(end===index)return index;
 return index+direction*clamp((x-at)/(end-at));
}
function go(n){
 n=limit(n);cancelRest();anchor=null;
 if(step){
  const y=scrollY+section.getBoundingClientRect().top-navH+n*step;
  window.scrollTo({top:y,behavior:'instant'});
  raw=n;
 }
 moveTo(n);
}
prev.onclick=()=>go(Math.round(target)-1);
nextBtn.onclick=()=>go(Math.round(target)+1);
panel.onkeydown=e=>{
 if(listMode||modal.open||!['ArrowRight','ArrowLeft'].includes(e.key))return;
 e.preventDefault();const n=limit(Math.round(target)+(e.key==='ArrowRight'?1:-1));go(n);
 if(e.target.closest('.card,.dots'))dots[n].focus({preventScroll:true});
};
// Vertical panning and pinch zoom belong to the browser.
stage.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 swipe={x:e.clientX,y:e.clientY,base:target,id:e.pointerId};suppress=false;
});
window.addEventListener('pointermove',e=>{
 if(!swipe||e.pointerId!==swipe.id)return;
 const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
 if(!swipe.dragging&&Math.abs(dx)>9&&Math.abs(dx)>Math.abs(dy)*1.25){
  cancelRest();swipe.dragging=true;swipe.base=position;stage.setPointerCapture(e.pointerId);suppress=true;
 }
 if(swipe.dragging)moveTo(swipe.base-dx/(radius*angle));
},{passive:true});
function release(e){
 if(!swipe||e.pointerId!==swipe.id)return;
 const {x,base,dragging}=swipe;swipe=null;
 if(dragging){
  const dx=e.clientX-x;
  if(e.type==='pointercancel'){
   // When the browser takes over a vertical swipe, never scroll it back.
   raw=-1;queueUpdate();
   if(!step)moveTo(Math.round(base));
  }else go(Math.round(base)+(Math.abs(dx)>32?-Math.sign(dx):0));
  setTimeout(()=>suppress=false,250);
 }
}
window.addEventListener('pointerup',release);
window.addEventListener('pointercancel',release);
const theme=$('#theme'),root=document.documentElement;
theme.setAttribute('aria-pressed',root.dataset.theme==='dark');
theme.onclick=()=>{
 const dark=root.dataset.theme!=='dark';
 root.dataset.theme=dark?'dark':'light';
 theme.setAttribute('aria-pressed',dark);
 try{localStorage.setItem('vj-mode',root.dataset.theme)}catch{}
};
const gallery=$('#gallery'),catalog=$('#catalog'),toggle=$('#switch-view');
let listMode=false,selectedFilter='All';
const groups=['AI agents','Full stack','Machine learning','NLP','Computer vision'];
function filter(name){
 selectedFilter=name;
 document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===name));
 $('#results').replaceChildren();
 projects.forEach(([title,category,,,,,color],i)=>{
  if(name!=='All'&&groups[i]!==name)return;
  const row=document.createElement('button');
  row.className='result';row.style.setProperty('--tint',color);
  row.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true">'+icons[i]+'</svg><strong>'+title+'</strong><small>'+category+'</small>';
  row.onclick=()=>showProject(i);$('#results').append(row);
 });
}
for(const name of new Set(['All',...groups])){
 const b=document.createElement('button');b.textContent=name;b.onclick=()=>filter(name);$('.filters').append(b);
}
toggle.onclick=()=>{
 listMode=!listMode;
 gallery.hidden=listMode;catalog.hidden=!listMode;
 section.classList.toggle('listing',listMode);
 toggle.querySelector('span').textContent=listMode?'Card view':'List view';
 if(listMode)filter(selectedFilter);
 const selected=active;
 layout();
 window.scrollTo({top:Math.round(scrollY+section.getBoundingClientRect().top-navH+(listMode?0:selected*step)),behavior:'instant'});
 update();
};
const examples=[[3],[2,4],[0],[1],[],[4]];
document.querySelectorAll('details').forEach((d,i)=>{
 for(const n of examples[i]){
  const b=document.createElement('button');
  b.textContent='View '+projects[n][0];b.className='example';
  b.onclick=()=>showProject(n);d.append(b);
 }
 d.addEventListener('toggle',queueUpdate);
});
const localClock=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'});
function setClock(){$('#time').textContent=localClock.format(new Date())+' IST'}
setClock();setInterval(setClock,30000);
let messageTimer;
$('#copy').onclick=async()=>{
 const email=$('.email'),msg=$('#feedback');
 try{
  await navigator.clipboard.writeText(email.textContent);msg.textContent='Email copied';
 }catch{
  const range=document.createRange();range.selectNodeContents(email);
  const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
  msg.textContent='Email selected. Use Copy to save it.';
 }
 clearTimeout(messageTimer);messageTimer=setTimeout(()=>msg.textContent='',3500);
};
// Reveal each section once, including when reached by keyboard.
const observer=new IntersectionObserver(items=>{
 for(const entry of items)if(entry.isIntersecting){
  entry.target.classList.remove('waiting');observer.unobserve(entry.target);
 }
},{rootMargin:'0px 0px -4% 0px'});
if(!reduced.matches)document.querySelectorAll('.reveal').forEach(el=>{
 el.classList.add('waiting');observer.observe(el);
 el.addEventListener('focusin',()=>el.classList.remove('waiting'));
});
const links=[...nav.querySelectorAll('a')];
const hero=$('.hero'),ribbon=$('.ribbon'),track=$('.ribbon div'),progress=$('#progress');
const clamp=n=>Math.max(0,Math.min(1,n));
const gauge=$('#vh'),greeting=$('.greeting svg');
const aboutSection=$('#about'),skillsSection=$('#skills'),contactSection=$('#contact');
let readingSection='',portraitMode=null;
let pending=0,current=-1,trackWidth=0,stableHeight=0,pinned=false;
function queueUpdate(){if(!pending)pending=requestAnimationFrame(update)}
function update(){
 pending=0;
 const height=stableHeight,start=navH-section.getBoundingClientRect().top;
 pinned=step>0&&start>=-1&&start<=step*last+1;
 const maxScroll=Math.max(1,root.scrollHeight-innerHeight);
 const atEnd=scrollY>=maxScroll-4;
 const focus=navH+height*.28;
 const next=atEnd||contactSection.getBoundingClientRect().top<focus?3:aboutSection.getBoundingClientRect().top<focus?2:start>-height*.25?1:0;
 readingSection=next===2?(skillsSection.getBoundingClientRect().top<focus?'skills':'about'):
  next===3?(contactSection.getBoundingClientRect().top>=navH-12?'contact':'channels'):'';
 const heroFraction=clamp(scrollY/hero.offsetHeight);
 const ribbonProgress=clamp((height-ribbon.getBoundingClientRect().top)/(height+ribbon.offsetHeight));
 if(step&&!swipe?.dragging){
  const offset=limit(start/step);
  // Anchor navigation rounds scrollY, while the section top can be fractional.
  const x=Math.abs(offset-Math.round(offset))*step<=1?Math.round(offset):offset;
  if(Math.abs(x-raw)>.0001){
   // A new scroll event can beat a delayed idle timer on a busy phone.
   // Resume from the intended resting card even if the last frame is late.
   const now=performance.now();
   if(rest&&now-rest.time>=210)settleDial();
   cancelRest();
   raw=x;
   const value=dialPosition(x),f=value%1;
   // Slightly slow the turn at each upright position.
   moveTo(Math.floor(value)+f-.52*Math.sin(2*Math.PI*f)/(2*Math.PI));
   if(f>.001&&f<.999){
    rest={at:x,index:Math.round(value),time:now};
    settle=setTimeout(settleDial,280);
   }
  }
 }
 if(next!==current){
  current=next;links.forEach((link,i)=>i===current?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'));
 }
 progress.style.transform='scaleX('+clamp(scrollY/maxScroll)+')';
 const amount=reduced.matches?0:heroFraction;
 greeting.style.transform='rotate('+amount*180+'deg)';
 track.style.transform='translateX('+(-Math.min(1150,trackWidth)*(reduced.matches?0:ribbonProgress))+'px)';
}
// Build the dial once per size change, never during an animation frame.
function layout(keepCard=false){
 const selected=keepCard&&pinned&&!listMode&&!reduced.matches?Math.round(target):-1;
 stableHeight=gauge.offsetHeight||innerHeight;
 navH=$('header').offsetHeight;
 trackWidth=Math.max(0,track.offsetWidth-innerWidth);
 cancelRest();raw=-1;anchor=null;
 if(listMode){step=0;update();return}
 const currentCard=cards[Math.max(0,active)];
 const width=stage.clientWidth,cardW=currentCard.offsetWidth;
 const compact=matchMedia('(max-width:760px)').matches;
 angle=compact?.67:.813;
 radius=compact?Math.max(width*.91,cardW*2.2):Math.max(width*.684,cardW*1.94);
 // A rotated corner can still be visible on a tall tablet beyond 1.65
 // positions. Only cull it after it has cleared the stage.
 const halfDiagonal=Math.hypot(cardW,currentCard.offsetHeight)/2;
 cardRange=Math.max(1.65,Math.asin(Math.min(1,(width/2+halfDiagonal+20)/radius))/angle);
 const r=radius*1.045,cy=r+currentCard.offsetTop+currentCard.offsetHeight/2-cardW*.035;
 let ticks='';
 const delta=(compact?4.4:Math.max(5,width/155))/r;
 const count=Math.ceil(Math.asin(Math.min(1,width*.5/r))/delta)+1;
 for(let i=-count;i<=count;i++){
  const a=i*delta,h=compact?13:Math.min(24,width*.015);
  const x=width/2+r*Math.sin(a),y=cy-r*Math.cos(a);
  ticks+='M'+x.toFixed(2)+' '+y.toFixed(2)+'l'+(h*Math.sin(a)).toFixed(2)+' '+(-h*Math.cos(a)).toFixed(2);
 }
 arc.innerHTML=`<defs><linearGradient id="dial">
  <stop offset=".26" stop-color="var(--marks)"/><stop offset=".42" stop-color="currentColor"/>
  <stop offset=".58" stop-color="currentColor"/><stop offset=".74" stop-color="var(--marks)"/>
 </linearGradient></defs><path d="${ticks}" stroke="url(#dial)"/>`;
 step=reduced.matches?0:Math.round(Math.max(260,Math.min(530,stableHeight*(compact?.54:.5))));
 section.style.setProperty('--travel',step*last+'px');
 if(selected>=0)go(selected);
 update();drawCards();
}
let lastSize='';
function resize(){
 const bar=$('header');
 const key=[bar.offsetWidth,gauge.offsetHeight,bar.offsetHeight].join('/');
 if(modal.open)modal.style.setProperty('--reader-width',innerWidth+'px');
 if(lastSize===key){queueUpdate();return}
 const portrait=innerWidth<=gauge.offsetHeight;
 const restore=portraitMode!==null&&portrait!==portraitMode?readingSection:'';
 portraitMode=portrait;lastSize=key;
 layout(true);
 // Rotation can remove thousands of pixels above the current section.
 // Restore the active content only on a real orientation change.
 if(restore==='skills'||restore==='channels'){
  window.dispatchEvent(new CustomEvent('restore-section',{detail:restore}));
 }else if(restore){
  const el=restore==='about'?aboutSection:contactSection;
  window.scrollTo({top:scrollY+el.getBoundingClientRect().top-navH,behavior:'instant'});
 }
}
window.addEventListener('scroll',queueUpdate,{passive:true});
window.addEventListener('resize',resize);
reduced.addEventListener('change',()=>{
 document.querySelectorAll('.waiting').forEach(el=>el.classList.remove('waiting'));layout();
});
resize();document.fonts.ready.then(()=>layout());
