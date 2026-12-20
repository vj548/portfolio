// One live 3D canvas travels through the page and into the modal's top layer.
(()=>{
 const $=s=>document.querySelector(s),art=$('.art'),bot=$('.bot-wrap'),canvas=bot.querySelector('canvas');
 const header=$('header'),projects=$('#projects'),panel=$('.pinned'),about=$('#about'),skills=$('#skills');
 const contact=$('#contact'),dialog=$('dialog'),content=$('#content');
 const portrait=matchMedia('(max-width:760px) and (orientation:portrait),(max-width:600px)');
 const lowPanel=matchMedia('(max-height:555px) and (min-width:480px)');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const {min,max,sin,cos,PI,abs,exp}=Math;
 const clamp=(n,lo=0,hi=1)=>min(hi,max(lo,n));
 const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
 const mix=(a,b,t)=>a+(b-a)*t;
 const zone=(v,a,b)=>clamp((v-a)/max(1,b-a));
 const pos=(x,y,d)=>({x,y,d});
 const between=(a,b,t)=>pos(mix(a.x,b.x,t),mix(a.y,b.y,t),mix(a.d,b.d,t));
 const point=(el)=>el.getBoundingClientRect().top+scrollY;
 let box,frame=0,dirty=true,last=0,target,actual,kind,follow=0,pressed=false;
 const markers=[...document.querySelectorAll('.skill-mark')];
 const cards=[...document.querySelectorAll('.skill-sheet')];
 const bar=$('.skill-pin'),address=$('.address'),board=$('.channel-board');
 const controls=[bar,address,$('.channel-nav'),$('.controls'),$('.project-tools')];
 let obstacles=[];
 function measure(){
  const w=dialog.open?dialog.clientWidth:header.offsetWidth,h=$('#vh').offsetHeight||innerHeight;
  const hero=art.getBoundingClientRect(),nav=header.offsetHeight,phone=portrait.matches;
  const start=point(projects)-nav,finish=point(projects)+projects.offsetHeight-panel.offsetHeight-nav;
  const campus=$('.campus').getBoundingClientRect();
  const list=$('.skill-list'),pinHeight=getComputedStyle(bar).position==='sticky'?bar.offsetHeight:0;
  const tops=markers.map(m=>point(m)-nav-pinHeight-10);
  const cover=$('.card'),crest=cover?.offsetTop||0;
  const boardRect=board.getBoundingClientRect();
  const ch=$('.channel-list'),pin=$('.channel-pin');
  const split=getComputedStyle($('.contact-story')).display==='block';
  const fold=point(ch)-nav-(split?pin.offsetHeight:0);
  box={w,h,nav,phone,hero:pos(hero.left+hero.width*.5,hero.top+scrollY+hero.height*(w<=760 ? .44 : .43),hero.height),
   start,finish,listing:projects.classList.contains('listing'),crest,cardH:cover?.offsetHeight,cardW:cover?.offsetWidth,
   title:$('#projects-heading').offsetTop+$('#projects-heading').offsetHeight/2,
   bio:point(about),sky:campus.top+scrollY,skyH:campus.height,
   skill:point(skills),tops,bar:pinHeight,stack:list.classList.contains('stacking'),
   contact:point(contact),boardH:boardRect.height,boardX:boardRect.left+boardRect.width/2,fold,split,
   end:document.documentElement.scrollHeight-h};
  bot.style.width=bot.style.height=hero.height+'px';
 }
 // The small-screen route hugs the project covers and crosses above them.
 // Wide layouts have room for a longer orbit beside the carousel.
 function projectRoute(s){
  const {w,h,nav,phone,listing,start,finish,crest,title,cardH,cardW}=box;
  const t=zone(s,start,finish),room=h-nav;
  if(listing){
   const d=max(48,min(w*.105,h*.14,112));
   return pos(w-d*.48,nav+room*(.31+.44*smooth(t)),d);
  }
  // On low landscape panels the title and card have no corridor between them.
  if(!phone||lowPanel.matches){
   const d=min(166,w*.143,room*.26);
   const r=cardW/2+d*.56;
   const x=mix(w*.5+r,w-d*.67,.48+.45*sin(t*PI*3-.9));
   return pos(min(w-d*.53,x),nav+room*(.45+.18*sin(t*PI*4-.7)),d*(.96+.07*sin(t*PI*6)));
  }
  const d=min(87,max(54,w*.215),room*.145,max(48,(crest-title)*.97));
  const edge=clamp((w-cardW)*.25,d*.42,w*.2);
  const y0=nav+(crest+title)*.5;

  const across=smooth(zone(t,.31,.63));
  const along=t<.31?sin(PI*t/.31):t>.63?sin(PI*(t-.63)/.37):0;
  const y=mix(y0,nav+crest+cardH*.49,along);
  return pos(mix(w-edge,edge,across),y,d*(1-.16*along));
 }
 function biography(s){
  const {phone,sky,skyH,w,h,nav,skill}=box;
  const t=zone(s,sky-h*.71,skill-h*.5);
  if(!phone){
   const d=min(146,w*.125,h*.23);
   return pos(w*(.87+.057*sin(t*PI*1.8)),nav+(h-nav)*(.38+.32*t),d);
  }
  const d=min(82,w*.215);
  const cross=smooth(zone(s,sky-h*.54,sky+skyH-h*.54));
  const edge=mix(w-d*.42,d*.42,cross);
  const y=clamp(sky+skyH*.26-s,nav+d*.62,h*.67);
  const trail=smooth(zone(s,sky+skyH-h*.55,sky+skyH-nav-35));
  const stop=clamp(sky+skyH-s-25,nav+45,h*.63);
  const rest=clamp(skill-s+62,nav+45,h*.51);
  const drift=smooth(zone(s,sky+skyH-nav-55,skill-h*.39));
  return pos(mix(edge,w-d*.42,trail),mix(mix(y,stop,trail),rest,drift),d*(.79+.28*sin(PI*cross)));
 }
 function skillRoute(s){
  const {tops,nav,w,h,phone,bar,stack}=box;
  let i=0;while(i<tops.length-1&&tops[i+1]<=s)i++;
  const t=zone(s,tops[i],tops[i+1]??tops[i]+cards[i].offsetHeight);
  const turn=i+(i===tops.length-1?0:t);
  if(!stack){
   const d=min(100,w*.16,h*.18);
   return pos(w-d*.44,nav+(h-nav)*(.55+.16*sin(turn*PI)),d);
  }
  const lip=min(10,Math.round(h*.01))*turn;
  const y=nav+bar+lip+10;
  if(!phone){
   const d=min(140,w*.12,h*.21);
   return pos(w*(.257-.167*cos(turn*PI)),y+d*.56+min(h*.097,85)*cos(turn*PI)**2,d);
  }
  // Trace alternating arcs along the top edges of the illustrated sheets.
  const d=min(w*.202,h*.105,86);
  return pos(w*(.5-.37*cos(turn*PI)),y+d*(.54+.68*cos(turn*PI)**2),d);
 }
 function contactRoute(s){
  const {w,h,nav,split,boardX,boardH,fold,end}=box;
  const t=zone(s,fold,end);
  const d=split?min(w*.2,boardH*.34,84):min(145,w*.125,h*.22);
  const boardRect=board.getBoundingClientRect();
  const x=split?mix(w*.91,w*.09,smooth(t)):boardX+boardRect.width*.48*cos(t*PI);
  const y=boardRect.top+boardH*(.10+.47*cos(t*PI)**2);
  const enter=smooth(zone(s,fold-boardH*.9,fold));
  return between(pos(w-d*.52,nav+(h-nav)*.41,d*.86),pos(x,y,d),enter);
 }
 function readRoute(){
  const {w,h,phone}=box,screen=dialog.querySelector('.screen');
  if(!screen)return pos(w*.88,h*.44,80);
  const r=screen.getBoundingClientRect(),t=dialog.scrollTop/max(1,dialog.scrollHeight-dialog.clientHeight);
  const d=phone?min(w*.21,h*.11,85):min(138,w*.125,h*.23);
  return pos(r.left+r.width*(.5+.465*cos(t*PI)),r.top+r.height*(.1+.44*cos(t*PI)**2),d);
 }
 function route(){
  const {w,h,nav,start,finish,bio,hero,skill,tops,contact,phone}=box;
  const s=max(0,scrollY),focus=s+nav+(h-nav)*.37;
  kind='home';follow=0;
  if(dialog.open){kind='reader';follow=1;return readRoute()}
  const threshold=phone?max(0,hero.y-hero.d*.98-nav):0;
  follow=smooth(zone(s,threshold,start));
  const project=projectRoute(s);
  if(s<start){
   if(follow>.48)kind='projects';
   const origin=pos(hero.x,hero.y-s,hero.d);
   const aim=between(origin,project,follow);
   // Leave the introductory copy clear while the model shrinks.
   aim.y=max(aim.y,nav+aim.d*.46+5);
   return aim;
  }
  kind='projects';
  if(s<=finish&&finish>start)return project;
  const enterAbout=smooth(zone(s,finish,bio-h*.38));
  if(focus>=bio||enterAbout>.68)kind='about';
  const first=between(project,biography(s),enterAbout);
  const enterSkills=smooth(zone(s,phone?tops[0]-h*.31:skill-h*.66,tops[0]));
  if(focus>=skill)kind='skills';
  if(enterSkills<=0)return first;
  const second=between(first,skillRoute(s),enterSkills);
  if(phone&&box.bar&&enterSkills<1){
   // Skirt the right side of the heading before crossing below the numbered tabs.
   const across=smooth(zone(enterSkills,.46,1));
   second.x=mix(w-second.d*.43,skillRoute(s).x,across);
   if(across>0)second.y=max(second.y,bar.getBoundingClientRect().bottom+second.d*.54);
  }
  if(focus>=contact)kind='contact';
  const end=smooth(zone(s,contact-h*.83,contact-h*.33));
  return end?between(second,contactRoute(s),end):second;
 }
 function refresh(){
  if(dirty){measure();dirty=false}
  const {w,h,nav,hero}=box;
  target=route();
  if(motion.matches&&follow){
   if(follow>.5){
    const d=max(48,min(94,w*.14,h*.17));
    target=pos(w-d*.46,h*.43,d);
   }else target=pos(hero.x,hero.y-scrollY,hero.d);
  }
  if(follow>.98){
   target.x=clamp(target.x,target.d*.43,w-target.d*.43);
   target.y=clamp(target.y,nav+target.d*.49+5,h-target.d*.54-7);
  }
  // Read control bounds only on scroll/resize, never in the settling frames.
  obstacles=[];
  if(follow>.15){
   const protectedElements=dialog.open?[dialog.querySelector('.scene-dots'),dialog.querySelector('.dialog-tools')]:controls;
   for(const el of protectedElements){
    if(!el)continue;
    const rect=el.getBoundingClientRect();
    if(!rect.width||rect.top>h||rect.bottom<nav)continue;
    obstacles.push(rect);
    const dx=target.d*.5+3,dy=target.d*.5+5;
    if(target.x<rect.left-dx||target.x>rect.right+dx||
       target.y<rect.top-dy||target.y>rect.bottom+dy)continue;
    const above=rect.top-dy,below=rect.bottom+dy;
    const options=[];
    if(above>nav+dy)options.push(pos(target.x,above,target.d));
    if(below<h-dy)options.push(pos(target.x,below,target.d));
    if(rect.left>2*dx)options.push(pos(rect.left-dx,target.y,target.d));
    if(rect.right<w-2*dx)options.push(pos(rect.right+dx,target.y,target.d));
    const distance=p=>abs(p.x-target.x)+abs(p.y-target.y);
    if(options.length)target=options.sort((a,b)=>distance(a)-distance(b))[0];
   }
  }
  art.style.setProperty('--presence',1-smooth(follow*2.4));
 }
 function paint(now){
  frame=0;
  if(changed){refresh();changed=false}
  if(pressed)return;
  const dt=clamp(now-last,8,46);last=now;
  const ease=motion.matches||!actual?1:1-exp(-dt/65);
  const old=actual||target;
  actual=between(old,target,ease);
  const delta=abs(target.x-actual.x)+abs(target.y-actual.y)+abs(target.d-actual.d);
  if(delta<.18)actual=target;
  const {x,y,d}=actual,{w,h,hero}=box;
  const cutoff=min(hero.d*.68,183);
  // Blend the two existing poses. A little hysteresis keeps repeated tiny
  // reversals from reallocating the canvas at the same size boundary.
  const blend=smooth((cutoff+15-d)/30);
  mini=d<cutoff+(mini?5:-5);
  const turn=clamp((.5-x/w)*1.23+(x-old.x)/dt*.19,-.59,.59);
  const pitch=clamp((.48-y/h)*.5,-.19,.17);
  const bank=motion.matches?0:clamp((x-old.x)/dt*.10,-.15,.15);
  const dx=x-hero.d/2,dy=y-hero.d/2;
  bot.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+d/hero.d+')';
  if(bot.dataset.section!==kind)bot.dataset.section=kind;
  const crossing=obstacles.some(r=>x+d*.5>r.left&&x-d*.5<r.right&&y+d*.5>r.top&&y-d*.5<r.bottom);
  canvas.style.pointerEvents=crossing?'none':'';
  bot.classList.toggle('travelling',follow>.2);
  bot.dispatchEvent(new CustomEvent('flight',{detail:{mini,blend,mood:kind,turn,pitch,bank}}));
  if(actual!==target)tick();
 }
 let changed=true,mini=false;
 function tick(){if(!frame)frame=requestAnimationFrame(paint)}
 function scroll(){changed=true;tick()}
 function resize(){dirty=true;scroll()}
 function swap(){
  // Reparent the SAME canvas so the modal cannot cover the robot.
  (dialog.open?dialog:art).append(bot);
  actual=null;resize();
 }
 new MutationObserver(swap).observe(dialog,{attributes:true,attributeFilter:['open']});
 const observer=new ResizeObserver(resize);
 [art,header,projects,panel,skills,about,contact,content,dialog,...cards].forEach(el=>observer.observe(el));
 canvas.addEventListener('pointerdown',e=>{if(e.isPrimary&&!e.button)pressed=true});
 function release(){
  if(pressed){pressed=false;scroll()}
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,release);
 window.addEventListener('blur',release);
 addEventListener('scroll',scroll,{passive:true});
 dialog.addEventListener('scroll',scroll,{passive:true});
 addEventListener('resize',resize,{passive:true});
 motion.addEventListener('change',resize);
 document.fonts.ready.then(resize);
 resize();
})();
