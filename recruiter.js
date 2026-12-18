(()=>{
 const brief=$('#brief'),invite=$('#invite'),form=$('#invite-form');
 const field=name=>form.elements.namedItem(name);
 const email=$('#invite-email').textContent.trim();
 const awards=[
  ['M6 3h12v6a6 6 0 0 1-12 0zM6 5H2v2a5 5 0 0 0 5 5m11-7h4v2a5 5 0 0 1-5 5m-5 3v5m-5 1h10','Finalist · 2025','BNP Paribas INNOVERSITÉ Hackathon','Our dashboard lets readers compare stock prices and news sentiment for ten companies.',2],
  ['M5 2h5l3 6m6-6h-5l-3 6M5 2l5 8m9-8-5 8M6 16a6 6 0 1 0 12 0 6 6 0 1 0-12 0M10 14q2-2 4 0l-4 4h4','Second prize · 2024','Autonomous delivery drone','Our team demonstrated obstacle detection and route planning for simulated deliveries at the Software Freedom Festival.',3],
  ['M12 3v4M11 3h2M4 8h16v12H4zM2 11v5m20-5v5M9 12v1m6-1v1m-5 4h4','Finalist','IEEE Robotics Challenge','I reached the finals of the IEEE Robotics Challenge at Kalasalingam University.'],
  ['M4 6h16M4 12h16M4 18h16','Competitions','Flipkart GRiD & Smart India Hackathon','I reached round two of the Flipkart GRiD 6.0 software development track and participated in Smart India Hackathon with a rescue systems proposal.']
 ];
 $('#honours').innerHTML=awards.map(([path,year,title,note,target],i)=>`<details ${i?'':'open'}><summary><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${path}"/></svg><span><small>${year}</small>${title}</span></summary>
 <div><p>${note}</p>${target!==undefined?'<button aria-haspopup="dialog" class="text-button" data-study="'+target+'">Explore project ↗</button>':''}${i===0?'<button class="proof-link" aria-haspopup="dialog" data-proof="bnp">Participation certificate ↗</button>':''}</div></details>`).join('');
 all('#honours [data-study]').forEach(el=>el.onclick=()=>openStudy(+el.dataset.study));
 $('#overview').onclick=()=>{
  if(opened)demos.rewind(opened);
  brief.showModal();brief.scrollTop=0
 };
 [[2,'BNP Paribas finalist · 10 stocks'],[1,'89.47% accuracy in project evaluation'],[0,'Tested on 1,000+ page documents']].forEach(([i,detail])=>{
  const b=document.createElement('button');
  b.innerHTML=`<span class="stillshot tile${i}"></span><span>${projects[i].title}<small>${detail}</small></span><span aria-hidden="true">↗</span>`;
  b.setAttribute('aria-haspopup','dialog');b.onclick=()=>openStudy(i);$('#shortlist').append(b)
 });
 for(const el of [brief,invite]){
  el.querySelector('.dismiss').onclick=()=>el.close();
  el.onclick=e=>{
   if(e.target!==el)return;
   const r=el.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()
  }
 }
 const localDay=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const zone=Intl.DateTimeFormat().resolvedOptions().timeZone;
 const status=$('#invite-status'),fallback=form.querySelector('textarea');
 const preview=$('#draft-preview'),toggle=$('#preview-invite');
 function expand(show){
  preview.hidden=!show;
  toggle.setAttribute('aria-expanded',String(show));
  toggle.textContent=show?'Hide draft':'Preview draft';
 }
 function clear(){
  expand(false);
  field('time').setCustomValidity('');status.textContent='';fallback.hidden=true
 }
 all('#brief .invites,.end .invites').forEach(wrap=>{
  wrap.innerHTML=`<button class="pill cta" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 5h18v16H3zM3 10h18M8 2v6m8-6v6M7 15h4"/></svg>Schedule an interview</button>
  <a class="pill" href="Nadeem-Resume.pdf" download="Nadeem-Resume.pdf"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2v14M6 10l6 6 6-6M4 17v4h16v-4"/></svg>Download résumé</a>`;
  wrap.querySelector('button').onclick=()=>{
   clear();field('day').min=localDay(new Date());
   previewTime();
   invite.showModal();invite.scrollTop=0
  }
 });
 function formatTime(date){
  const fmt=timeZone=>date.toLocaleString('en-IN',{dateStyle:'full',timeStyle:'short',timeZone});
  const local=fmt(zone)+' ('+zone+')';
  return ['Asia/Kolkata','Asia/Calcutta'].includes(zone)?local:local+'\nIndia time · '+fmt('Asia/Kolkata')+' IST';
 }
 function previewTime(){
  const date=new Date(field('day').value+'T'+field('time').value);
  $('#tz').textContent=Number.isFinite(+date)?'Your time · '+formatTime(date):'Your time zone · '+zone.replaceAll('_',' ')
 }
 form.oninput=()=>{clear();previewTime()};
 function request(){
  clear();
  field('day').min=localDay(new Date());
  if(!form.reportValidity())return;
  const date=new Date(field('day').value+'T'+field('time').value);
  if(!Number.isFinite(+date)||date<=new Date()||localDay(date)!==field('day').value||date.toTimeString().slice(0,5)!==field('time').value){
   field('time').setCustomValidity('Choose a valid time in the future.');field('time').reportValidity();return
  }
  const when=formatTime(date);
  const role=field('role').value.trim();
  return {subject:'Interview invitation'+(role?' — '+role:''),body:'Hi Nadeem,\n\nI’d like to invite you to an interview'+(role?' for '+role:'')+'.\n\nProposed time · '+when+'\n\nPlease confirm whether this works for you or suggest another time.\n\nThank you.'}
 }
 function showDraft(r){
  $('#draft-subject').textContent=r.subject;
  $('#draft-body').textContent=r.body;
  expand(true);
 }
 function revealDraft(){
  preview.scrollIntoView({block:'nearest',behavior:'instant'});
 }
 toggle.onclick=()=>{
  if(!preview.hidden){clear();return}
  const r=request();if(!r)return;
  showDraft(r);revealDraft()
 };
 // Open only the provider the visitor chooses, during their click. Never send mail here.
 form.onsubmit=e=>{
  e.preventDefault();
  const r=request();if(!r)return;
  const provider=e.submitter?.value||'gmail';
  const to=encodeURIComponent(email),subject=encodeURIComponent(r.subject);
  const body=encodeURIComponent(r.body.replace(/\n/g,'\r\n'));
  const urls={
   gmail:'https://mail.google.com/mail/?view=cm&fs=1&to='+to+'&su='+subject+'&body='+body,
   outlook:'https://outlook.office.com/mail/deeplink/compose?to='+to+'&subject='+subject+'&body='+body,
   app:'mailto:'+email+'?subject='+subject+'&body='+body
  };
  showDraft(r);
  status.textContent=provider==='app'
   ? 'If your email app doesn’t open, choose Gmail or Outlook above.'
   : 'Review and send in '+(provider==='gmail'?'Gmail':'Outlook')+'. If the draft doesn’t open, choose Copy invitation.';
  const link=document.createElement('a');
  link.href=urls[provider];
  if(provider!=='app'){link.target='_blank';link.rel='noopener noreferrer'}
  form.append(link);link.click();link.remove();
  status.scrollIntoView({block:'nearest',behavior:'instant'});
 };
 $('#copy-invite').onclick=async()=>{
  const r=request();if(!r)return;
  const draft=email+'\n'+r.subject+'\n\n'+r.body;
  try{
   await navigator.clipboard.writeText(draft);
   status.textContent='Invitation copied. Paste it into your email app to send.';
   status.scrollIntoView({block:'nearest',behavior:'instant'});
  }catch{
   showDraft(r);fallback.hidden=false;fallback.value=draft;
   status.textContent='Select and copy the invitation below, then paste it into your email app.';
   fallback.focus();fallback.select();fallback.scrollIntoView({block:'nearest',behavior:'instant'})
  }
 }
})();
