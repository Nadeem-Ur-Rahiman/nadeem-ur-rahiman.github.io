(()=>{
'use strict';
const find=s=>document.querySelector(s), canvas=find('#port'), c=canvas.getContext('2d',{alpha:false}),stage=find('#stage'),home=find('#home'),motion=find('#motion'),sound=find('#sound'),intro=find('.intro'),highlight=find('.highlight'),hint=find('#hint');
let W,H,S,mobile,clock=0,dirty=true,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pi=Math.PI, clamp=x=>Math.min(1,Math.max(0,x)),mix=(a,b,t)=>a+(b-a)*t;
function fx(t,a,b){const x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
function img(src){let i=new Image();i.onload=()=>dirty=true;i.src=src+'.webp';return i}
const land=img('harbour'),rig=img('freight'),sky=img('sky');
function size(can,ctx){
 const w=can.clientWidth,h=can.clientHeight,d=Math.min(2,devicePixelRatio||1,3000/w);
 can.width=Math.round(w*d);can.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);ctx.imageSmoothingQuality='high';return [w,h]
}
function linear(x,y,X,Y,...colors){const g=c.createLinearGradient(x,y,X,Y);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function line(x,y,X,Y,col,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=width;c.strokeStyle=col;c.stroke()}
function glow(ctx,x,y,r,col){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
}
function jet(ctx,x,y,w,tilt,fade){
 if(!rig.naturalWidth||fade<=0)return;
 ctx.save();ctx.globalAlpha=fade;ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(w/1254,w/1254);
 ctx.drawImage(rig,0,825,1254,429,-627,-231,1254,429);
 ctx.globalCompositeOperation='lighter';glow(ctx,565,24,76,'#ffd8adbb');
 if(clock%1.45<.13){glow(ctx,9,-43,74,'#ff3700');glow(ctx,-530,-30,49,'#ffd8c4')}
 ctx.restore()
}
// Moving hoist, four load lines, head block and spreader bar.
function hoist(x,jib,top,w,sway){
 c.save();c.translate(x,0);let u=w/1000,unit=Math.max(.48,u);
 const cy=top-36*u;
 for(let side of [-1,1]){
  for(let j of [0,1]){
   let a=side*(197+j*68)*u-sway,b=side*(388+j*59)*u;
   line(a+unit,jib,b+unit,cy,'#89888b',unit*2);
   line(a,jib,b,cy,'#0a0d12',unit*4.7);
  }
  box(side*237*u-sway-57*u,jib-9*u,114*u,36*u,'#101218')
 }
 box(-320*u-sway,jib-4*u,640*u,17*u,'#0d1015');
 c.translate(0,top);c.scale(u,u);
 box(-480,-47,960,41,linear(0,-47,0,-6,'#7f7063','#433327','#1b1b1e','#0e1115'));
 box(-472,-39,944,22,'#473121');
 for(let a=-450;a<458;a+=50)line(a,-38,a-19,-18,'#201f21',18);
 for(let side of [-1,1]){
   box(side*443-48,-54,96,56,'#171920');box(side*443-45,-51,90,13,'#4a4240');
   box(side*443-38,-34,76,18,'#322a26');box(side*443-22,-31,44,8,'#dea15a');
   box(side*443-36,-15,72,14,'#1b1d21');glow(c,side*443,-29,66,'#ff7d113f')
 }
 box(-116,-59,232,46,'#16191d');box(-109,-54,218,4,'#514738');box(-89,-45,178,22,'#303033');
 for(let i=-75;i<=75;i+=17)box(i,-42,7,16,'#15171b');
 c.restore()
}
function cargo(cx,top,w){
 if(!rig.naturalWidth)return;
 const z=w/1161;
 c.drawImage(rig,0,55,1254,385,cx-628*z,top-45*z,1254*z,385*z);
 box(cx-w*.487,top+4*z,w*.974,278*z,linear(cx-w/2,top,cx+w/2,top,'#04091230','#0a13250e','#ff8d290c'));
 box(cx-w*.491,top+3*z,w*.982,279*z,linear(0,top,0,top+289*z,'#00000024','transparent','#0d0d182c'))
}
function vehicle(X,Y,z,angle,spin,load,reflected){
 if(!rig.naturalWidth)return;
 c.save();c.translate(X,Y);c.rotate(angle);c.scale(z,z*(reflected?-1:1));c.translate(-751,-784);
 if(!reflected){
 c.save();c.translate(616,783);c.scale(1,.087);glow(c,0,0,680,'#000000');c.restore();box(79,773,1092,15,'#030609ad')
 }
 c.drawImage(rig,0,450,1254,370,0,450,1254,370);
 if(spin)for(let x of [165,431,895,997,1099]){
  c.save();c.translate(x,741);c.rotate(-spin);c.beginPath();c.arc(0,0,22,0,2*pi);c.clip();c.drawImage(rig,x-24,717,48,48,-24,-24,48,48);c.restore()
 }
 if(load)cargo(751,442,910);
 glow(c,54,712,88,'#abdcff91');glow(c,1203,706,55,'#ff430064');
 const beam=linear(-380,735,52,712,'#cbebff00','#b8dfff32');
 c.fillStyle=beam;c.beginPath();c.moveTo(55,700);c.lineTo(-420,699);c.lineTo(-420,839);c.lineTo(55,725);c.fill();
 c.restore()
}
function road(profile,shift,ratio){
 c.save();c.globalAlpha=ratio;
 const path=new Path2D();path.moveTo(-2,H);for(let x=-2;x<W+14;x+=12)path.lineTo(x,profile(x)-15*S);
 path.lineTo(W+14,H);path.closePath();
 c.fillStyle=linear(0,H*.65,0,H,'#05070b','#26323f','#090e15');c.fill(path);
 c.save();c.clip(path);
 for(let i=0;i<28;i++){
 let y=H*(.65+i*.013);line(0,y,W,y,'#bacad408',1)
 }
 c.restore();
 const gap=Math.max(65,W*.131);
 for(let i=-2;i<W/gap+2;i++){
 const x=i*gap+shift%gap,y=profile(x);
 line(x,y-14*S,x,y-42*S,'#0d121b',6*S);
 box(x-3*S,y-40*S,6*S,7*S,'#ffb456');
 glow(c,x,y-40*S,14*S,'#ff932363');
 line(x,y+47*S,x+gap*.57,profile(x+gap*.57)+47*S,'#f8ead077',4*S)
 }
 for(let [d,col,w] of [[-36,'#1d2631',8],[-39,'#b3c1c6',1.3],[-22,'#242b34',4],[20,'#eba151',1.6],[74,'#d8ebff88',2]]){
  c.beginPath();for(let x=0;x<W+14;x+=12)c.lineTo(x,profile(x)+d*S);
  c.strokeStyle=col;c.lineWidth=w*S;c.stroke()
 }
 c.restore()
}
function display(el,alpha,dy){
 el.style.opacity=alpha;el.style.translate='0 '+dy+'px';el.inert=alpha<.2;el.style.visibility=alpha?'visible':'hidden'
}
function paint(t){
 let slew=fx(t,.09,.32),up=fx(t,0,.145),drop=fx(t,.25,.43),release=fx(t,.455,.57),roll=fx(t,.54,.84),night=fx(t,.54,.74),end=fx(t,.95,1);
 let backW=mobile?Math.max(W*1.59,H*.95)*(1+slew*.25):W*(1+.42*slew),backH=mobile?H*(.6+.33*slew):H*(1+.1*slew),
  offset=mobile?H*(.4-.33*slew):-H*.079*slew,jib=offset+backH*.203;
 const pan=mobile?.695:mix(.714,.643,slew);
 let cx=mix(W*(mobile?.535:.716),W*.5,slew);
 let bgX=Math.min(0,Math.max(W-backW,cx-backW*pan+W*.44*roll));
 let z0=mobile?Math.min(W*.84/1167,H*.19/340):Math.min(W*.404/1167,H*.28/340);
 let z=mix(z0,Math.min(W*(mobile?.824:.74)/1167,H*.36/342),slew)*(1-.25*roll),cw=z*910;
 let dock=H*(mobile?.88:.873);
 const start=mix(dock,H*.754,release),fall=H*(mobile?.091:.116);
 let distance=roll*W*1.85,head=-.35*W+distance;
 let profile=x=>start+fall*fx(head-x,0,W*1.05);
 let x=mix(cx,W*.47,roll)-W*.84*fx(t,.81,.97);
 let front=profile(x-586*z),rear=profile(x+348*z),slope=Math.atan2(rear-front,934*z),y=mix(front,rear,586/934);
 let hookStart=mobile?H*.639:Math.min(H*.43,dock-432*z0);
 let hookAir=mobile?H*(.59-.12*slew):Math.min(H*.322,start-395*z);
 let top=mix(mix(hookStart,hookAir,up),dock-342*z,drop);
 let sway=reduce?0:Math.sin(clock*1.1)*cw*.002*(1-drop);
 let hy=top-(release*Math.max(0,top-jib-.045*cw));
 box(0,0,W,H,'#091423');
 if(land.naturalWidth&&night<1){
 c.save();c.globalAlpha=1-night;
 c.drawImage(land,bgX,offset,backW,backH);

 if(mobile)box(0,0,W,offset+70,linear(0,offset-2,0,offset+70,'#091423','#09142300'));
 for(let a of [.592,.796])glow(c,bgX+backW*a,offset+backH*.123,48*S,'rgba(255,140,20,'+(.18+.06*Math.sin(clock*2))+')');
 c.restore()
 }
 if(sky.naturalWidth&&night>0){
 c.save();c.globalAlpha=night;let width=Math.max(W*1.12,H*1.84);
 c.drawImage(sky,1,1,1252,624,W-width+roll*W*.1,-H*.06,width,H*1.06);c.restore()
 }
 if(t<.65){
 c.save();c.globalAlpha=1-fx(t,.555,.635);
 hoist(cx+sway+roll*W*.44,jib,hy,cw,sway);c.restore()
 }
 if(t<.43)cargo(cx+sway,top,cw);
 if(release>0)road(profile,distance,fx(t,.455,.535));
 if(t<.96){
 c.save();c.globalAlpha=.18-.115*release;vehicle(x,y+4*S,z,slope,distance/(41*z),t>=.43,true);c.restore();
 vehicle(x,y,z,slope,distance/(41*z),t>=.43,false)
 }
 let fly=fx(t,.635,.94);
 jet(c,W*(-.21+1.49*fly),H*(mobile?.609-.14*fly:.49-.39*fly),Math.min(.45*W,H*.72)*(.65+.35*fly),-.205,.93*night);
 if(!mobile){
 c.save();c.globalAlpha=1-fx(t,0,.24);box(0,0,W,H,linear(0,0,W*.7,0,'#0208139c','#02081170','#02071000'));c.restore()
 }
 box(0,0,W,H,linear(0,H*.864,0,H,'#03070c00','#030710c9'));
 if(!reduce)for(let i=0;i<24;i++){
  const px=((i*47.31+clock*.9)%100)*W/100,py=H*(.94-((i*31.3+clock*1.6)%60)/100);
  glow(c,px,py,(i%3+1)*S,'#ffd39966')
 }
 if(t>.79){
  c.save();c.globalAlpha=fx(t,.79,.86);box(0,0,W,H,mobile?linear(0,0,0,H*.59,'#02040acf','#05081888','transparent'):linear(0,0,W*.56,0,'#020612b8','transparent'));c.restore()
 }
 if(end)box(0,0,W,H,'rgba(5,7,11,'+end*.38+')');
 let show=fx(t,.04,.157),award=fx(t,.793,.863)*(1-fx(t,.935,.99));
 display(intro,1-show,-show*70);display(highlight,award,(1-award)*30);
 hint.textContent=reduce?'View projects':t<.14?'Scroll to lift':t<.44?'Load the truck':t<.71?'On the road':t<.9?'Take off':'Explore projects';
 find('#journey-line').style.transform='scaleX('+t+')'
}
const net=find('#network'),ctx=net.getContext('2d'),arrival=find('#arrival'),ac=arrival.getContext('2d'),globe=find('#globe'),contact=find('#contact'),experience=find('#experience');
let N,A,B,mouse=0,spin=0;
const vertices=Array.from({length:660},(_,i)=>{
 let y=2*i/660-1,theta=i*2.39996,r=Math.sqrt(1-y*y);return [Math.cos(theta)*r,y,Math.sin(theta)*r]
});
globe.onpointermove=e=>{mouse=(e.clientX-globe.getBoundingClientRect().left)/N-.5};globe.onpointerleave=()=>mouse=0;
function sphere(scroll){
 const k=N/2,r=k*.73;
 ctx.clearRect(0,0,N,N);ctx.save();ctx.translate(k,k);ctx.rotate(-.36);
 let a=clock*.104+scroll*1.45+spin,cs=Math.cos(a),sn=Math.sin(a);
 glow(ctx,0,0,k,'#2964a055');glow(ctx,0,0,r*1.08,'#080f20');
 ctx.lineWidth=.9;
 for(let i=0;i<4;i++){
 ctx.strokeStyle=i%2?'#ff995142':'#85caff52';
 ctx.beginPath();ctx.ellipse(0,0,k*(i%2?.966:.92),k*(.26+i*.09),i*1.33+scroll*.8,0,pi*2);ctx.stroke()
 }
 const pts=vertices.map(([x,y,z])=>{
 let d=x*sn+z*cs,u=(x*cs-z*sn)*r,v=y*r;
 return [u,v*.93-d*r*.367,d*.93+y*.367]
 });
 for(let i=0;i<pts.length;i++){
 let [x,y,z]=pts[i],light=i%13===0,factor=.61+.39*z;
 ctx.globalAlpha=factor;
 if(z>.08){
  ctx.beginPath();ctx.moveTo(x,y);
  for(let j of [i+21,i+34])if(pts[j]&&Math.abs(z-pts[j][2])<.26){ctx.lineTo(pts[j][0],pts[j][1]);ctx.moveTo(x,y)}
  ctx.strokeStyle='#75b8ec30';ctx.stroke()
 }
 ctx.fillStyle=light?'#ffbc79':'#99d2ff';let s=(light?4.3:2.4)*factor*N/550;
 ctx.fillRect(x-s/2,y-s/2,s,s);if(light&&z>0)glow(ctx,x,y,12,'#ffa76a9e')
 }
 ctx.restore()
}
let last=0,was=0,progress=0,aim=0,needSize=true;
const planet=find('.planet'),city=find('.city'),head=find('#header');
function rescale(){
 [W,H]=size(canvas,c);[N]=size(net,ctx);[A,B]=size(arrival,ac);
 S=Math.min(1.5,Math.max(.62,W/1450));mobile=matchMedia('(max-width:760px), (max-aspect-ratio: 9/10)').matches;
 needSize=false;dirty=true
}
function render(now){
 requestAnimationFrame(render);
 if(needSize)rescale();
 if(document.hidden||(!dirty&&document.querySelector('dialog[open]')))return;
 let dt=Math.min(50,now-last);
 if(!dirty&&dt<30&&Math.abs(aim-progress)<.0003)return;
 last=now;
 if(!reduce)clock+=dt/1000;
 const rect=home.getBoundingClientRect(),pr=globe.getBoundingClientRect(),cr=contact.getBoundingClientRect(),er=experience.getBoundingClientRect();
 const topVisible=rect.bottom>0,netVisible=pr.top<H&&pr.bottom>0,cityVisible=cr.top<H,earthVisible=er.top<H&&er.bottom>0;
 if(!dirty&&!topVisible&&!netVisible&&!cityVisible)return;
 if(reduce&&!dirty)return;
 aim=reduce?0:clamp(-rect.top/Math.max(1,rect.height-H));
 progress=was?mix(progress,aim,1-Math.exp(-dt*.026)):aim;
 if(Math.abs(aim-progress)<.00015)progress=aim;
 if(topVisible&&(dirty||Math.abs(progress-was)>.00001||now-(render.time||0)>53)){
 paint(progress);render.time=now
 }
 was=progress;
 if(netVisible){
 spin=mix(spin,mouse,.085);sphere(reduce?0:(H-pr.top)/(H+N))
 }
 if(cityVisible){
 const v=clamp((H-cr.top)/H);
 city.style.transform='scale('+(reduce?1:1.1-.1*v)+')';
 ac.clearRect(0,0,A,B);
 let q=reduce?1.03:(v*.61+clock*.013+.315)%1.55;
 jet(ac,A*(q-.27),B*(mobile?.722-.03*q:.283-.097*q),Math.min(A*(mobile?.38:.245),B*.37),-.079,.89)
 }
 if(earthVisible&&!reduce){
   const phase=clamp((H-er.top)/(H+er.height));
   planet.style.transform='scale('+(1.2-.2*phase)+')';
   experience.style.setProperty('--trace',clamp((phase-.13)*1.39))
 }
 if(dirty){
 head.classList.toggle('solid',scrollY>65);
 window.updateChapters?.(reduce,H);dirty=false
 }
}
function mode(){
 document.body.classList.toggle('still',reduce);
 motion.setAttribute('aria-label',reduce?'Enable motion':'Reduce motion');
 motion.title=motion.getAttribute('aria-label');
 needSize=true;was=0
}
motion.onclick=()=>{const y=home.getBoundingClientRect().bottom;if(y<=0){reduce=!reduce;mode();window.scrollBy({top:home.getBoundingClientRect().bottom-y,behavior:'instant'})}else{reduce=!reduce;mode();window.scrollTo({top:0,behavior:'instant'})}};
mode();
new ResizeObserver(()=>needSize=true).observe(stage);
addEventListener('scroll',()=>dirty=true,{passive:true});
addEventListener('resize',()=>needSize=true);
addEventListener('load',()=>dirty=true);document.fonts.ready.then(()=>dirty=true);
requestAnimationFrame(render);
// Original, opt-in ambient score. Schedule sparse bell notes against a soft chord.
let audio,timer,output,step=0;
function note(f,span,volume,kind='sine'){
 let osc=audio.createOscillator(),amp=audio.createGain(),now=audio.currentTime;
 osc.type=kind;osc.frequency.value=f;
 amp.gain.setValueAtTime(.00001,now);amp.gain.exponentialRampToValueAtTime(volume,now+.075);
 amp.gain.exponentialRampToValueAtTime(.00001,now+span);
 osc.connect(amp).connect(output);osc.start();osc.stop(now+span)
}
function beat(){
 const root=[146.83,123.47,98,110][Math.floor(step/8)%4];
 if(step%8===0){note(root,5,.095);note(root*1.5,5,.065);note(root*2.01,4,.041)}
 let n=[2,0,3,4,0,3,0,4.5,3,0,4,0,6,0,4.5,0][step%16];
 if(n)note(root*n,2.7,.032,'triangle');step++
}
sound.onclick=async()=>{
 if(timer){clearInterval(timer);timer=null;output.gain.setTargetAtTime(0,audio.currentTime,.07)}
 else{
 audio??=new AudioContext();await audio.resume();output=audio.createGain();output.connect(audio.destination);beat();timer=setInterval(beat,470)
 }
 sound.setAttribute('aria-pressed',String(!!timer));sound.querySelector('span').textContent=timer?'Sound on':'Sound off'
}
})();
