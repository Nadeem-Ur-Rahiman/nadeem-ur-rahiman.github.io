(()=>{
 const stage=document.getElementById('portrait');
 const info=stage.querySelector('.tech-detail');
 const buttons=Array.from(stage.querySelectorAll('.tech'));
 let selected=null;
 function show(b){
  info.hidden=!b;
  info.replaceChildren();
  if(!b)return;
  const title=document.createElement('b');
  title.textContent=b.getAttribute('aria-label');
  info.append(title,b.dataset.use);
 }
 function choose(b){
  selected=b;
  buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
  show(b)
 }
 for (const b of buttons){
  b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(b)});
  b.addEventListener('pointerleave',()=>show(selected));
  b.addEventListener('focus',()=>show(b));
  b.addEventListener('blur',()=>show(selected));
  b.addEventListener('click',()=>choose(selected===b?null:b));
 }
 document.addEventListener('click',e=>{if(!e.target.closest('#portrait .tech'))choose(null)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')choose(null)});
})();
