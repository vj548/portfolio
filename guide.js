// The same control and bubble work in the document and in the modal top layer.
(()=>{
 const one=s=>document.querySelector(s),bot=one('.bot-wrap'),button=bot.querySelector('canvas');
 const reader=one('dialog'),bubble=document.createElement('aside');
 bubble.id='guide';bubble.hidden=true;
 bubble.innerHTML=`<i aria-hidden="true"></i><div role="status" aria-live="polite" aria-atomic="true"><strong></strong><p></p></div><button type="button" aria-label="Close explanation"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button>`;
 document.body.append(bubble);
 const title=bubble.querySelector('strong'),body=bubble.querySelector('p');
 const summaries=[
  'Give this agent a website and it drafts an ad script. Vijay built the workflow in Beak AI Studio.',
  'Students earn credits by teaching. They can spend those credits on a lesson with another student.',
  'Choose a career goal and see which skills you already have and what to learn next.',
  'Vijay trained a model to flag spam and phishing. It pairs each email label with a risk score.',
  'This research prototype combines image patterns with reported symptoms in a mobile app.'
 ];
 const walkthroughTips=[
  ['The site supplies the facts. The agent pulls out what the product does before it starts writing.',
   'The prompt tells the model which product details to emphasize in the ad.',
   'The result is a draft. A person can check its claims and edit the wording before publishing.'],
  ['Teaching is how students pay for lessons. AI helps review the material they share.',
   'MongoDB records who earned credits so a student can use them later.',
   'A Python lesson can pay for a design lesson, even with a different teacher.'],
  ['A skill only counts as a gap in relation to a goal. That’s why the advisor asks for a target role.',
   'The advisor checks the skills the role needs against the ones the student listed.',
   'If a data role needs Python and SQL and you know Python, SQL goes on your study list.'],
  ['The classifier works with the words in an email. First it gets that text ready for analysis.',
   'The model uses language patterns to sort messages into spam, phishing or safe.',
   'The label tells you what the model suspects. The score helps you decide which email to check first.'],
  ['MediScan asks for two inputs in the app, an image and a description of symptoms.',
   'The image model looks for visual patterns while a separate analysis uses the reported symptoms.',
   'The prototype lets researchers review both signals together. It can’t provide a diagnosis.']
 ];
 const skills=[
  'Vijay uses Python for AI, Java and C for programming, SQL for data and JavaScript for the web.',
  'Vijay works with images and text. His projects include a spam classifier and a medical image research prototype.',
  'The ad agent is a good example. It feeds website details into a language model to draft a script.',
  'Vijay works with MySQL and MongoDB. Skill Exchange uses MongoDB to keep track of student credits.',
  'HTML, CSS and JavaScript handle the interface. Flask and REST APIs connect it to the backend.',
  'Vijay uses Git and GitHub for code, Figma for design and Expo Go to try out mobile apps.'
 ];
 const contacts=[
  ['GitHub','Want to see how a project works? Open Vijay’s GitHub to browse his code and repositories.'],
  ['LinkedIn','You can connect with Vijay here to talk about his work, internships or collaborations.'],
  ['Gmail','Open Gmail to start a message to Vijay. You can also copy his address at the top of Contact.']
 ];
 function explanation(){
  if(reader.open){
   const step=reader.querySelector('article.current')||reader.querySelector('article');
   const project=one('#content').dataset.project;
   const part=[...reader.querySelectorAll('article')].indexOf(step);
   return [step.querySelector('h3').textContent,walkthroughTips[project][part]];
  }
  switch(bot.dataset.section){
   case 'projects':
    if(listMode)return ['Project list','Use the filters to browse by topic. Choose a project to see how it works in three steps.'];
    return [projects[active][0],summaries[active]];
   case 'about':{
    const education=one('.education').getBoundingClientRect();
    if(education.top<innerHeight*.43&&education.bottom>80)
     return ['Education','Vijay studied computer science in school. He’s now pursuing a B.Tech in AI and Data Science at Saranathan in Trichy.'];
    return ['About Vijay','Vijay studies AI and Data Science in Trichy. He likes turning Python experiments into apps people can try.'];
   }
   case 'skills':{
    const i=Math.max(0,[...document.querySelectorAll('.skill-nav button')].findIndex(el=>el.hasAttribute('aria-current')));
    return [document.querySelectorAll('.skill-sheet summary')[i].textContent,skills[i]];
   }
   case 'contact':return contacts[Math.max(0,[...document.querySelectorAll('.channel')].findIndex(el=>el.classList.contains('active')))];
   default:return ['Hi, I’m Vijay’s guide!','Vijay builds AI agents, vision models and web apps. Tap me anywhere to learn about what you’re viewing.'];
  }
 }
 const bound=(v,a,b)=>Math.max(a,Math.min(b,v));
 let origin=0,frame=0;
 function place(){
  frame=0;if(bubble.hidden)return;
  const rect=button.getBoundingClientRect(),w=bubble.offsetWidth,h=bubble.offsetHeight;
  const viewport=window.visualViewport;
  const vw=Math.min(document.documentElement.clientWidth,viewport?.width||innerWidth),vh=viewport?.height||innerHeight;
  const left=viewport?.offsetLeft||0,top=viewport?.offsetTop||0;
  const edge=top+Math.max(10,(reader.open?one('.reader-top'):one('header')).getBoundingClientRect().bottom+6);
  const cx=rect.x+rect.width/2,cy=rect.y+rect.height*.45;
  const gap=rect.width*.36+13,above=rect.y-h-9,below=rect.bottom+8;
  let x,y,tail;
  // Prefer the open side of the face. Switch to a vertical tail on small screens.
  if(cx-gap-w>=left+10||cx+gap+w<=left+vw-10){
   const before=cx-gap-w>=left+10&&(cx>left+vw*.5||cx+gap+w>left+vw-10);
   x=before?cx-gap-w:cx+gap;
   y=bound(cy-h/2,edge,top+vh-h-12);
   tail=before?'right':'left';
   bubble.style.setProperty('--tip',bound(cy-y,19,h-19)+'px');
  }else{
   const over=above>=edge||(below+h>top+vh-10&&rect.y-edge>top+vh-rect.bottom);
   x=bound(cx-w/2,left+10,left+vw-w-10);
   y=bound(over?above:below,edge,top+vh-h-10);
   tail=over?'bottom':'top';
   bubble.style.setProperty('--tip',bound(cx-x,22,w-22)+'px');
  }
  bubble.dataset.tail=tail;
  bubble.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0)';
 }
 function layout(){if(!bubble.hidden&&!frame)frame=requestAnimationFrame(place)}
 function sync(){
  if(bubble.hidden)return;
  const [name,copy]=explanation();
  if(title.textContent!==name||body.textContent!==copy){
   title.textContent=name;body.textContent=copy;layout();
  }
 }
 function close(){
  if(bubble.hidden)return;
  const returnFocus=bubble.contains(document.activeElement);
  bubble.hidden=true;button.setAttribute('aria-expanded','false');
  button.removeAttribute('aria-describedby');
  if(returnFocus)button.focus({preventScroll:true});
  observer.disconnect();
 }
 const observer=new MutationObserver(sync);
 function toggle(){
  if(!bubble.hidden){close();return}
  const parent=reader.open?reader:document.body;
  if(bubble.parentElement!==parent)parent.append(bubble);
  origin=reader.open?reader.scrollTop:scrollY;
  bubble.hidden=false;sync();place();
  button.setAttribute('aria-expanded','true');button.setAttribute('aria-describedby','guide');
  // A card may still be settling when the visitor taps.
  for(const el of [one('.dots'),one('.skill-nav'),one('.channel-nav'),one('.scene-dots')])
   if(el)observer.observe(el,{attributes:true,subtree:true,attributeFilter:['aria-current']});
  observer.observe(bot,{attributes:true,attributeFilter:['data-section']});
 }
 const onScroll=()=>{
  if(bubble.hidden)return;
  if(Math.abs((reader.open?reader.scrollTop:scrollY)-origin)>10)close();else layout();
 };
 button.addEventListener('guide-toggle',toggle);
 bot.addEventListener('flight',layout);
 bubble.querySelector('button').addEventListener('click',close);
 document.addEventListener('pointerdown',e=>{if(e.target!==button&&!bubble.contains(e.target))close()},true);
 document.addEventListener('focusin',e=>{if(e.target!==button&&!bubble.contains(e.target))close()});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!bubble.hidden){e.preventDefault();e.stopPropagation();close()}
 },true);
 addEventListener('scroll',onScroll,{passive:true});reader.addEventListener('scroll',onScroll,{passive:true});
 addEventListener('resize',layout,{passive:true});
 window.visualViewport?.addEventListener('resize',layout,{passive:true});
 new ResizeObserver(layout).observe(bubble);
 new MutationObserver(close).observe(reader,{attributes:true,attributeFilter:['open']});
})();
