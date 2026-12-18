(()=>{
 const paper='https://doi.org/10.1109/ICSCN67106.2025.11306388';
 const picks=[
  {key:'icscn',brand:'IEEE · ICSCN 2025',name:'New Parent App',short:'IEEE publication',kind:'Conference publication',summary:'I co-authored and presented a paper on tracking a baby’s growth and milestones with chatbot support.',note:'New Parent App: A Mobile based Baby Growth and Milestone Tracker with Chatbot Support. Presented at ICSCN, 15–17 October 2025. Published by IEEE.'},
  {key:'wipro',brand:'Wipro TalentNext',name:'Java Full Stack',short:'Wipro Java Full Stack',kind:'Course completion',summary:'Completed Wipro’s Digital Skills Readiness Program in Java Full Stack from July to October 2025.',note:'TalentNext Digital Skills Readiness Program · July–October 2025'},
  {key:'oracle25',brand:'Oracle University',name:'OCI AI Foundations',short:'Oracle AI Foundations 2025',kind:'Professional certification',summary:'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate. Earned 3 September 2025.',note:'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate · 3 September 2025'}
 ];
 const groups=[
 ['Technical',[
 ['hackerrank','Java (Basic)','HackerRank','Skills assessment · 17 Sep 2023'],
 ['algorithms','Design and Analysis of Algorithms','CodeChef','Course completion · 17 Oct 2024'],
 ['dbms','Database Management Systems','CodeChef','Course completion · 1 Apr 2024'],
 ['oracle23','Oracle Cloud Infrastructure 2023 AI Certified Foundations Associate','Oracle University','20 Dec 2023']]],
 ['Workshops',[
 ['outskill','Generative AI Mastermind','Outskill','Two-day workshop'],
 ['scaler','Low-Level Design of Payment Apps','Scaler','Masterclass · 19 Aug 2025'],
 ['wadhwani','Ignite India','Wadhwani Foundation','Entrepreneurship program · 1 Oct 2025','key'],
 [null,'DeployML','KARE Open Source Society','Workshop · 30 Jan 2024']]],
 ['Internships',[
 [null,'Full Stack Developer Intern','AmiHive Software Solutions','React and Node.js · Aug–Oct 2026'],
 ['vault','Java Programming Intern','VaultofCodes','One month · Started 5 Oct 2025'],
 [null,'Software Developer Internship','MHTECHIN · Unstop','Certificate of participation']]],
 ['Campus',[
 ['commbattle','IEEE CommBattle Ideathon','KARE · Euphoria','Participation · 13–14 Mar 2025'],
 ['spax','SPAx — Building the Future of Professionals','KARE IEEE','Participation · 7–8 Aug 2025'],
 [null,'Sports Activities','KARE · Department of Physical Education','Participation · 2024']]],
 ['Soft skills',[
 [null,'Soft Skills','NPTEL','2023'],
 [null,'Soft Skill Development','NPTEL','2024']]]
 ];
 const records=new Map(picks.map(p=>[p.key,p]));
 const proof=(key,label)=>`<button class="proof-link" aria-haspopup="dialog" data-proof="${key}">${label} <span aria-hidden="true">↗</span></button>`;
 records.set('bnp',{name:'INNOVERSITÉ Hackathon',brand:'BNP Paribas',note:'Certificate of participation · Bengaluru, 20–21 September 2025'});
 $('#cr-quick').innerHTML=picks.map(p=>proof(p.key,p.short)).join('');
 $('#highlights').innerHTML=picks.map(p=>`<article class="spotlight cr-${p.key}">
 <button class="showcase" data-proof="${p.key}" aria-haspopup="dialog" aria-label="View ${p.short} certificate"><img loading="lazy" src="proof/${p.key==='oracle25'?'oracle-badge.webp':p.key+'.jpg'}" alt=""><span aria-hidden="true">↗</span></button>
 <div class="cr-copy"><div class="eyebrow">${p.brand}</div><h3>${p.name}</h3><p>${p.summary}</p>
 <div class="cr-actions">${p.key==='icscn'?`<a href="${paper}" target="_blank" rel="noopener" class="proof-link">Read paper ↗</a>`:''}${proof(p.key,p.key==='icscn'?'Presentation certificate':'View certificate')}</div></div></article>`).join('');
 const nav=$('#cr-filters'),list=$('#cr-list');
 groups.forEach(([label,items],i)=>{
  const b=document.createElement('button');
  b.textContent=label;b.id='category-'+i;b.setAttribute('aria-controls','collection-'+i);
  nav.append(b);
  const section=document.createElement('section');
  section.setAttribute('aria-labelledby',b.id);section.id='collection-'+i;
  section.innerHTML=items.map(([key,name,brand,note,project])=>{
   if(key)records.set(key,{key,name,brand,note});
   const open=key?proof(key,'Certificate'):'';
   return `<div class="cr-row"><div><h4>${name}</h4><p><b>${brand}</b> · ${note}</p></div><div class="cr-actions">${project?'<a class="proof-link" href="#key">Find My Key →</a>':''}${open}</div></div>`
  }).join('');
  list.append(section);
  b.onclick=()=>{
   [...nav.children].forEach(btn=>btn.setAttribute('aria-pressed',btn===b));
   [...list.children].forEach(group=>group.hidden=group!==section)
  }
 });
 nav.firstElementChild.click();
 const viewer=$('#evidence'),img=$('#proof-image'),pdf=$('#proof-pdf'),extra=$('#proof-extra');
 function show(key){
  const record=records.get(key);if(!record)return;
  $('#proof-title').textContent=record.name;
  $('#proof-by').textContent=record.brand;
  $('#proof-note').textContent=record.note+(['spax','commbattle','vault'].includes(key)?' · Personal identifiers hidden in this copy.':'');
  img.alt=record.brand+' — '+record.name+' certificate for Shaik Nadeem Ur Rahiman';
  img.src='proof/'+key+'.jpg';
  pdf.href='proof/'+key+'.pdf';
  extra.hidden=!['icscn','wadhwani'].includes(key);
  if(key==='icscn'){
   extra.href=paper;extra.textContent='Read IEEE paper ↗';extra.target='_blank';extra.rel='noopener'
  }else if(key==='wadhwani'){
   extra.href='#key';extra.textContent='Explore Find My Key →';extra.removeAttribute('target')
  }else extra.removeAttribute('href');
  viewer.showModal();viewer.scrollTop=0
 }
 document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-proof]');
  if(btn){show(btn.dataset.proof);return}
  const link=e.target.closest('#cr-list a[href="#key"],#proof-extra[href="#key"]');
  if(link){
   e.preventDefault();if(viewer.open)viewer.close();
   if(location.hash!=='#key'){try{history.pushState(null,'','#key')}catch{location.hash='key'}}
   route()
  }
 });
 viewer.querySelector('.dismiss').onclick=()=>viewer.close();
 viewer.onclick=e=>{
  if(e.target!==viewer)return;
  const r=viewer.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()
 }
})();
