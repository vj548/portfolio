// The two renderers use the same transformed, lit Spline vertices.
(()=>{
 const art=document.querySelector('.art'),canvas=art.querySelector('canvas');
 const model=canvas.parentElement;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const {vertices:count,bytes}=companionMesh;
 const raw=Uint8Array.from(atob(bytes),c=>c.charCodeAt(0)).buffer;
 // Build expressions as triangles in the screen's local plane. They rotate and
 // depth-test with the shell, including edge-on and back views.
 const extra=[],triangles=[],tau=Math.PI*2;
 function point(x,y,mat){
  extra.push(Math.round((x+6)*32),Math.round(y*32),230*32,0,0,32000,mat);
  return count+extra.length/7-1;
 }
 function triangle(a,b,c){
  const i=(a-count)*7,j=(b-count)*7,k=(c-count)*7;
  const cross=(extra[j]-extra[i])*(extra[k+1]-extra[i+1])-(extra[j+1]-extra[i+1])*(extra[k]-extra[i]);
  if(cross>0)triangles.push(a,b,c);else triangles.push(a,c,b);
 }
 function fan(x,y,n,mat,shape){
  const center=point(x,y,mat);
  for(let j=0;j<n;j++){
   const [dx,dy]=shape(j*tau/n,j);
   point(x+dx,y+dy,mat);
   triangle(center,center+j+1,center+1+(j+1)%n);
  }
 }
 function stripe(n,mat,shape){
  for(let j=0;j<=n;j++){
   const p=point(...shape(j/n,0),mat);
   point(...shape(j/n,1),mat);
   if(j){triangle(p-2,p-1,p);triangle(p-1,p,p+1)}
  }
 }
 for(const sign of [-1,1]){
  const cx=sign*111;
  fan(cx,178,10,10,(a,j)=>[(j%2?39:86)*Math.sin(a),(j%2?39:86)*Math.cos(a)]);
  stripe(18,11,(t,k)=>[cx+(48+k*33)*Math.cos(.2+t*2.74),153+(51+k*33)*Math.sin(.2+t*2.74)]);
  fan(cx+sign*23,113,16,12,a=>[40*Math.cos(a),16*Math.sin(a)]);
  stripe(2,13,(t,k)=>[cx+sign*(28-Math.abs(t-.5)*117+k*44-22),108+141*t]);
  fan(cx,178,42,14,a=>[77*Math.sin(a)**3,4.9*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))]);
  stripe(32,15,(t,k)=>[cx+(67+k*20)*Math.cos(t*tau),175+(67+k*20)*Math.sin(t*tau)]);
 }
 stripe(1,15,(t,k)=>[100*t-50,166+k*20]);
 const baseFaces=new Uint16Array(raw,count*14);
 const mesh=new Int16Array(count*7+extra.length),faces=new Uint16Array(baseFaces.length+triangles.length);
 mesh.set(new Int16Array(raw,0,7*count));mesh.set(extra,count*7);
 faces.set(baseFaces);faces.set(triangles,baseFaces.length);
 const v=new Float32Array(mesh.length/7*6);
 const masks={home:[3],projects:[10],about:[11,12],skills:[13],contact:[14],reader:[3,15]};
 const inks=[ [255,203,62],[249,254,255],[255,138,133],[90,253,221],[255,87,98],[141,207,255] ];
 function gpu(gl){
  const program=gl.createProgram();
  function attach(type,source){
   const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);gl.attachShader(program,shader);
  }
  attach(gl.VERTEX_SHADER,'attribute vec3 point,rgb;varying mediump vec3 col;void main(){gl_Position=vec4(point,1.);col=rgb/255.;}');
  attach(gl.FRAGMENT_SHADER,'precision mediump float;varying mediump vec3 col;void main(){gl_FragColor=vec4(col,1.);}');
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
  gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,v.byteLength,gl.DYNAMIC_DRAW);
  for(const [i,name] of ['point','rgb'].entries()){
   const attr=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,3,gl.FLOAT,false,24,i*12);
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,faces,gl.STATIC_DRAW);
  return ()=>{
   gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.bufferSubData(gl.ARRAY_BUFFER,0,v);gl.drawElements(gl.TRIANGLES,faces.length,gl.UNSIGNED_SHORT,0);
  };
 }
 // Software rasterization for browsers with hardware acceleration disabled.
 function software(ctx){
  let pixels,depth;
  return ()=>{
   const w=canvas.width,h=canvas.height;
   if(pixels?.width!==w||pixels.height!==h){pixels=ctx.createImageData(w,h);depth=new Float32Array(w*h)}
   const out=pixels.data;out.fill(0);depth.fill(2);
   for(let i=0;i<v.length;i+=6){v[i]=(1+v[i])*w*.5;v[i+1]=(1-v[i+1])*h*.5}
   for(let f=0;f<faces.length;f+=3){
    const a=6*faces[f],b=6*faces[f+1],c=6*faces[f+2];
    const x=v[a],y=v[a+1],bx=v[b]-x,by=v[b+1]-y,cx=v[c]-x,cy=v[c+1]-y,det=bx*cy-cx*by;
    if(det>=-0.00001)continue;
    const left=Math.max(0,Math.ceil(x+Math.min(0,bx,cx))),right=Math.min(w-1,x+Math.max(0,bx,cx));
    const top=Math.max(0,Math.ceil(y+Math.min(0,by,cy))),bottom=Math.min(h-1,y+Math.max(0,by,cy));
    const du=cy/det,dv=-by/det;
    for(let j=top;j<=bottom;j++){
     let u=((left-x)*cy-(j-y)*cx)/det,t=((j-y)*bx-(left-x)*by)/det;
     for(let i=left,k=j*w+i;i<=right;i++,k++,u+=du,t+=dv){
      const s=1-u-t;
      if(u<-.00001||t<-.00001||s<-.00001)continue;
      const z=s*v[a+2]+u*v[b+2]+t*v[c+2];
      if(z>=depth[k])continue;
      depth[k]=z;
      for(let d=3;d<=5;d++)out[4*k+d-3]=s*v[a+d]+u*v[b+d]+t*v[c+d];
      out[4*k+3]=255;
     }
    }
   }
   ctx.putImageData(pixels,0,0);
  };
 }
 let gl,render;
 try{gl=canvas.getContext('webgl',{alpha:true,antialias:true});if(gl)render=gpu(gl)}catch{}
 if(!gl){const ctx=canvas.getContext('2d');if(ctx)render=software(ctx)}
 if(!render)return;
 let y=-.34,x=-.09,toY=y,toX=x,down,hello=-5000,frame=0,last=0,away=0;
 let mood='home',reaction=-5000,mini=false,blend=0,turn=0,tilt=0,pitchTarget=0,bank=0;
 let renderWidth=0,renderHeight=0;
 const {sin,cos,max,min,PI}=Math;
 function paint(time){
  frame=0;if(document.hidden||!render)return;
  const dt=time-last;
  const moving=down||time-reaction<900||time-hello<1400||Math.abs(y-toY)+Math.abs(x-toX)+Math.abs(tilt-bank)>.005;
  if(!motion.matches && dt<(mini&&!moving?48:gl?15:31)){queue();return}
  last=time;
  if(canvas.width!==renderWidth||canvas.height!==renderHeight){
   canvas.width=renderWidth;canvas.height=renderHeight;
  }
  const t=motion.matches?0:time*.001,age=(time-hello)/1400,hi=age<1?sin(PI*max(0,age)):0;
  const phase=min(1,max(0,(time-reaction)/840));
  const pulse=motion.matches||phase>=1?0:sin(PI*phase);
  const ease=motion.matches?1:1-Math.exp(-min(90,dt)/100);
  y+=(toY-y)*ease;x+=(toX-x)*ease;tilt+=(bank-tilt)*ease;
  const nod=motion.matches?0:hi,reading=mood==='reader';
  const yaw=y+.055*sin(t*1.3)+(mood==='skills' ? .34*pulse*sin(phase*tau):0);
  const pitch=x+.025*sin(t*1.4)+.18*nod*sin(12*age)+(reading ? .24*pulse*sin(phase*tau):0);
  const roll=(mood==='about'?-.12:-.05)+.026*sin(t*1.6)+nod*.10+tilt+
    (mood==='about'?-.16:mood==='projects' ? .19:mood==='contact' ? .16*sin(phase*10):0)*pulse;
  const A=cos(yaw),B=sin(yaw),C=cos(pitch),D=sin(pitch),E=cos(roll),F=sin(roll);
  const m0=E*A-F*D*B,m1=-F*C,m2=E*B+F*D*A,m3=F*A+E*D*B,m4=E*C,m5=F*B-E*D*A,m6=-C*B,m7=D,m8=C*A;
  const scale=min((1.72-.07*blend)/960,1.76/844*canvas.width/canvas.height),sx=scale*canvas.height/canvas.width;
  const blink=motion.matches?1:min(1,.09+Math.abs((t+.2)%4.6-2.9)*9);
  const jump=sin(t*2)*(10+13*blend)+nod*9+(mood==='projects'?pulse*24:0);
  const mask=masks[mood],beat=1+.18*pulse+.09*sin(t*3.9);
  for(let i=0,j=0;i<mesh.length;i+=7,j+=6){
   let a=mesh[i]/32-6,b=mesh[i+1]/32,c=mesh[i+2]/32;
   const mat=mesh[i+6];
   if((mat===3||mat>=10)&&!mask.includes(mat)){
    v[j]=v[j+1]=v[j+2]=0;continue;
   }
   if(mat===10||mat===14){
    const center=a<0?-111:111;
    a=center+(a-center)*beat;b=178+(b-178)*beat;
   }
   if(mat===3)b=175+(b-175)*blink*(1-.43*hi);
   if(mat===4){b=84+(b-84)*(1+.48*hi);a*=1+.6*hi}
   if(mat>=5&&mat<=9)b=-168+(b+168)*(1+(.32+.88*hi)*(.5+.5*sin(t*5+mat*1.6)));
   if(mat===4){b=84+(b-84)*(1+blend);a*=1+.65*blend}
   b-=39;
   v[j]=(a*m0+b*m1+c*m2)*sx;v[j+1]=(a*m3+b*m4+c*m5+jump)*scale;v[j+2]=-(a*m6+b*m7+c*m8)/760;
   const u=mesh[i+3]/32000,o=mesh[i+4]/32000,p=mesh[i+5]/32000;
   const nx=u*m0+o*m1+p*m2,ny=u*m3+o*m4+p*m5,nz=u*m6+o*m7+p*m8;
   const key=max(0,-.48*nx+.72*ny+.5*nz),edge=1-Math.abs(nz);
   let R,G,H;
   if(mat===1){
    const shine=8+key*8+edge*34+max(0,.45+b/340-a/590)*16;
    R=shine*.83;G=shine;H=shine*1.4+8;
   }else if(mat===3||mat===4){R=247;G=253;H=255}
   else if(mat>=10){const ink=inks[mat-10];R=ink[0];G=ink[1];H=ink[2]}
   else if(mat>=5){R=22+hi*230;G=27+hi*58;H=41}
   else{
    const shade=189+key*60+ny*13+max(0,nz)*19+edge*21+max(0,nx)*6;
    R=shade;G=shade+3;H=shade+10+edge*5;
    if(mat===2){const metal=137+key*77+edge*42;R=metal;G=metal+3;H=metal+9}
   }
   v[j+3]=min(R,255);v[j+4]=min(G,255);v[j+5]=min(H,255);
  }
  render();model.classList.add('has-mesh');
  if(!motion.matches||age<1)queue();
 }
 function queue(){if(!frame&&!document.hidden)frame=requestAnimationFrame(paint)}
 // Change the drawing buffer only at the size breakpoint. Travel uses transforms.
 function resize(){
  const w=parseFloat(model.style.width)||model.clientWidth,h=parseFloat(model.style.height)||model.clientHeight;
  if(!w||!h)return;
  const ratio=mini?min(2.5, (gl?320:(w<=360?156:210))/h):min(gl?2:1.4,max(1.25,devicePixelRatio),(gl?1080:610)/w);
  renderWidth=Math.round(w*ratio);renderHeight=Math.round(h*ratio);queue();
 }
 function reset(){toY=mini?turn:-.34;toX=mini?pitchTarget:-.09;queue()}
 model.addEventListener('flight',e=>{
  const next=e.detail,changed=mini!==next.mini;
  mini=next.mini;blend=next.blend;
  if(mood!==next.mood){mood=next.mood;reaction=performance.now()}
  turn=next.turn;pitchTarget=next.pitch;bank=next.bank;
  if(changed)resize();
  if(!down&&!away&&(mini||changed))reset();
  queue();
 });
 new ResizeObserver(resize).observe(model);
 document.addEventListener('visibilitychange',queue);motion.addEventListener('change',queue);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();model.classList.remove('has-mesh');render=null});
 canvas.addEventListener('webglcontextrestored',()=>{render=gpu(gl);resize()});
 function greet(){
  canvas.dispatchEvent(new Event('guide-toggle'));
  if(canvas.getAttribute('aria-expanded')==='true'){hello=performance.now();queue()}
 }
 canvas.addEventListener('click',e=>{if(e.detail===0)greet()});
 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button)return;
  clearTimeout(away);away=0;down={x:e.clientX,y:e.clientY,a:y,b:x,id:e.pointerId,width:canvas.getBoundingClientRect().width};canvas.setPointerCapture(e.pointerId);
 };
 canvas.onpointermove=e=>{
  if(!down||e.pointerId!==down.id)return;
  if(!down.dragged&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<7)return;
  down.dragged=true;
  toY=down.a+(e.clientX-down.x)*6/down.width;
  toX=max(-.45,min(.45,down.b+(e.clientY-down.y)*.005));queue();
 };
 canvas.onlostpointercapture=()=>{if(down){down=null;reset()}};
 canvas.onpointerup=e=>{
  if(!down||e.pointerId!==down.id)return;
  const tap=!down.dragged&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<7;down=null;
  if(tap)greet();
  if(!motion.matches)away=setTimeout(()=>{away=0;y%=PI*2;if(y>PI-.34)y-=PI*2;if(y< -PI-.34)y+=PI*2;reset()},1650);
 };
 window.addEventListener('pointermove',e=>{
  if(mini||down||motion.matches||e.pointerType!=='mouse'||e.buttons)return;
  clearTimeout(away);away=0;toY=-.34+.60*e.clientX/innerWidth;toX=-.18+.38*e.clientY/innerHeight;queue();
 },{passive:true});
 canvas.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')toY+=e.key==='ArrowLeft'?-.36:.36;
  else if(e.key==='Enter'||e.key===' '){if(!e.repeat)greet()}
  else if(e.key==='Escape')reset();else return;
  e.preventDefault();queue();
 };
})();
