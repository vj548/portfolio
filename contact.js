(()=>{
 const root=document.querySelector('#contact'),one=s=>root.querySelector(s);
 const board=one('.channel-board'),pin=one('.channel-pin'),list=one('.channel-list');
 const panels=[...root.querySelectorAll('.platform')],links=[...list.children],controls=[...one('.channel-nav').children];
 const tracks=panels.map(el=>Array.from(el.querySelectorAll('[data-drift]'),n=>[n,...n.dataset.drift.split(' ').map(Number)]));
 const colors=['#c0b4ed','#98c6df','#ffba70'],reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const branch=one('.trace'),joins=one('.joins'),bar=document.querySelector('header');
 let ranges=[],focus=0,current=-1,frame=0,near=false,lastProgress=-1;
 function paint(){
  frame=0;
  const value=focus-list.getBoundingClientRect().top;
  let i=0;
  while(i+1<ranges.length&&value>=ranges[i+1].start)i++;
  if(i!==current){
   current=i;lastProgress=-1;board.style.backgroundColor=colors[i];
   panels.forEach((el,j)=>{
    el.classList.toggle('active',i===j);links[j].classList.toggle('active',i===j);
    if(i===j)controls[j].setAttribute('aria-current','step');
    else controls[j].removeAttribute('aria-current');
   });
  }
  const {start,h}=ranges[i],t=reduced.matches ? .65 : Math.max(0,Math.min(1,(value-start)/h));
  if(t===lastProgress)return;
  lastProgress=t;
  for(const [el,x,y,angle=0,cx=0,cy=0] of tracks[i])
   el.setAttribute('transform','translate('+x*t+' '+y*t+') rotate('+angle*t+' '+cx+' '+cy+')');
  if(i===0)branch.style.strokeDashoffset=1-t;
  if(i===1)joins.style.strokeDashoffset=-65*t;
 }
 function requestPaint(){if(near&&!frame)frame=requestAnimationFrame(paint)}
 function measure(){
  const stacked=getComputedStyle(one('.contact-story')).display==='block';
  const inset=bar.offsetHeight+(stacked?pin.offsetHeight:0);
  const vh=document.querySelector('#vh').offsetHeight||innerHeight;
  focus=inset+(vh-inset)*.45;
  ranges=links.map(el=>({start:el.offsetTop,h:el.offsetHeight}));
  const end=focus+root.getBoundingClientRect().bottom-list.getBoundingClientRect().top-innerHeight;
  const last=ranges.at(-1);
  if(end<last.start+last.h*.29)focus+=last.start+last.h*.29-end;
  last.h=Math.max(last.h*.29,Math.min(last.h,end-last.start));
  requestPaint();
 }
 function jump(i,instant=false){
  const {start,h}=ranges[i];
  window.scrollTo({top:scrollY+list.getBoundingClientRect().top+start+h*.5-focus,behavior:instant||reduced.matches?'instant':'smooth'});
 }
 controls.forEach((btn,i)=>btn.onclick=()=>jump(i));
 window.addEventListener('restore-section',e=>{
  if(e.detail!=='channels'||current<0)return;
  measure();jump(current,true);
 });
 // Measure at most once per frame, even if several items resize together.
 let measuring=0;
 function resize(){
  if(!measuring)measuring=requestAnimationFrame(()=>{measuring=0;measure()});
 }
 const size=new ResizeObserver(resize);
 [root,bar,pin,list,...links].forEach(el=>size.observe(el));
 new IntersectionObserver(([entry])=>{
  near=entry.isIntersecting;
  if(near){measure();window.addEventListener('scroll',requestPaint,{passive:true})}
  else window.removeEventListener('scroll',requestPaint);
 },{rootMargin:'200px 0px'}).observe(root);
 window.addEventListener('resize',resize,{passive:true});
 reduced.addEventListener('change',requestPaint);measure();paint();
})();
