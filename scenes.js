// Isolated, local interactive previews. No visitor-entered records leave this page.
const demos=(()=>{
 const make=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const data=new WeakMap();
 function state(host){if(!data.has(host))data.set(host,{});return data.get(host)}
 const button=(action,text)=>`<button type="button" class="do" data-action="${action}">${text}</button>`;
 const line=(a,b)=>`<div class="readout"><span>${a}</span><b>${b}</b></div>`;
 const title=(a,b='')=>`<div class="subhead">${a}</div><strong class="measure">${b}</strong>`;
 const select=(label,id,values,v)=>`<label>${label}<select name="${id}">${values.map(a=>`<option ${String(a)===String(v)?'selected':''}>${a}</option>`).join('')}</select></label>`;
 const slider=(label,name,value,min,max,step)=>`<label>${label}<input type="range" name="${name}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
 const time=(label,key,value)=>`<label>${label}<input required type="time" name="${key}" value="${value}"></label>`;
 const wave=()=>`<div class="wave" aria-hidden="true">${make(44,i=>`<i style="height:${12+Math.abs(Math.cos(i*3.4)*Math.sin(i*.43))*87}%;animation-delay:-${i*.15}s"></i>`)}</div>`;
 const grid=(...values)=>`<div class="facts">${values.map(([name,value])=>`<div><b>${value}</b>${name}</div>`).join('')}</div>`;
 const toMinutes=t=>t?Number(t.slice(0,2))*60+Number(t.slice(3,5)):NaN;
 const duration=(a,b)=>{
  const delta=(toMinutes(b)-toMinutes(a)+1440)%1440;
  return delta?Math.floor(delta/60)+' h '+delta%60+' min':'Choose two different times'
 };
 const events=['First roll','First smile','First steps','First word'];
 function growthtrack(k,s){
  s.volume??=120;s.feed??='07:15';s.start??='09:20';s.end??='10:35';s.event??=events[0];s.when??='14:10';s.log??=[];
  const forms=[
   `<div class="baby bottle">${title('Bottle feed',s.volume+' ml')}<div class="fillglass"><i style="height:${s.volume/3}%"></i></div></div>
   ${slider('Milk volume in ml','volume',s.volume,10,300,10)}${time('Feed time','feed',s.feed)}`,
   `<div class="baby nap">${title('Nap duration',duration(s.start,s.end))}<span class="moon" aria-hidden="true"></span></div>
   <div class="pair">${time('Fell asleep','start',s.start)}${time('Woke up','end',s.end)}</div><small class="hint">An earlier wake time counts as the next day.</small>`,
   `<div class="baby memory">${title('Milestone journal',s.event)}<span class="letter" aria-hidden="true">♡</span></div>
   ${select('Choose a memory','event',events,s.event)}${time('Recorded at','when',s.when)}`];
  return forms[k]+button('save',['Log feed','Save nap','Save memory'][k])+'<div class="recorded" role="status">'+summary(s,k)+'</div>'
 }
 function summary(s,k){
  const rows=s.log.filter(x=>x.k===k);
  return rows.slice(-3).reverse().map((row,i)=>line(['Feed','Nap','Memory'][k]+' '+(rows.length-i),row.value)).join('')
 }
 function churn(k){
  if(k===0)return title('Baseline comparison','Five-fold accuracy')+
   [['Support vector machine',91.7],['Random forest',95.4],['K-nearest neighbours',89.4]].map(([name,v])=>line(name,v+'%')+`<div class="bar"><i style="width:${v}%"></i></div>`).join('')+
   grid(['Telecom records','3,333'],['Features','17']);
  if(k===1)return `<div class="dial">${title('Random forest · best CV score','95.7%')}<div class="ring" aria-hidden="true"></div></div>`+
   grid(['Settings','108'],['Folds','5'],['Model fits','540'])+line('Trees','50')+line('Maximum depth','20')+line('Minimum split / leaf','5 / 1');
  return `<a class="chart" target="_blank" rel="noopener" href="${k===2?'churn-roc':'churn-features'}.png"><img src="${k===2?'churn-roc':'churn-features'}.png" alt="${k===2?'Random forest ROC curve with area 0.92':'Feature importance chart led by day charge, day minutes and customer service calls'}"></a>`+
    (k===2?line('Area under ROC curve','0.92'):line('Top feature','Day charge'))
 }
 function algoforge(k,s){
  const values=[3,6,9,14,23,35,42];s.target??=23;
  const n=Number(s.target);let l=0,r=6,m;
  for(let i=0;i<=k;i++){
    m=Math.floor((l+r)/2);
    if(i===k)break;
    if(values[m]<n)l=m+1;else r=m-1
  }
  const found=values[m]===n;
  return select('Find a value','target',[3,9,23,42],n)+
  `<div class="array">${values.map((v,i)=>`<span class="${i===m?'on':i<l||i>r?'off':''}">${v}<small>${i}</small></span>`).join('')}</div>`+
  title('Comparison '+(k+1),found?'Found at index '+m:values[m]+(values[m]<n?' < ':' > ')+n)+
   line('Search range','Indices '+l+' to '+r)+line('Next action',found?'Return '+m:values[m]<n?'Search right half':'Search left half')
 }
 function key(k,s){
  s.distance??=4;
  if(!k)return `<div class="map"><svg viewBox="0 0 400 180" aria-hidden="true"><path stroke="#5c667d" stroke-width="12" fill="none" d="M0 140L105 70L205 120L311 72L400 110M30 0L115 72L167 0M205 120L235 180M311 72L344 0M0 36L290 174M166 105L235 0"/><path stroke="currentColor" stroke-width="3" fill="none" class="stroke" pathLength="1" d="M24 124L105 70L205 120L311 72"/><circle cx="24" cy="124" r="6" fill="#fff"/><circle cx="311" cy="72" r="19" class="ping" stroke="currentColor" fill="none"/><circle cx="311" cy="72" r="6" fill="currentColor"/></svg></div>`+line('Last seen','Library · 16:40')+line('Location source','Phone GPS');
  if(k===1)return title('Bluetooth LE',+s.distance<=2?'Very close':+s.distance<=6?'Nearby':'Weak signal')+`<div class="signal">${make(5,i=>`<i style="height:${20*(i+1)}%;opacity:${i<Math.ceil((11-s.distance)/2)?1:.12}"></i>`)}</div>`+
   slider('Simulated distance in metres','distance',s.distance,1,10,1)+line('Distance',s.distance+' m');
  return title('Keyring buzzer','Play the locator tone')+wave()+`<audio controls preload="none" aria-label="Keyring tone" src="locator.mp3"></audio>`+line('Playback','This device only')
 }
 function video(k){
  if(!k)return title('Sample video','Binary search')+[
   ['00:00','We have a sorted list of numbers and a target to find.'],
   ['00:05','Look at the middle element. If it is too small, remove the left half. Otherwise, keep searching on the left unless you have a match.'],
   ['00:14','Repeat until the target is found or no candidates remain.']
  ].map(([t,a])=>`<div class="caption"><b>${t}</b>${a}</div>`).join('');
  if(k===1)return title('Condensed notes','Three key ideas')+`<ol class="points"><li>Start with sorted data.</li><li>Use the midpoint to eliminate half the remaining values.</li><li>Stop on a match or an empty range.</li></ol>`;
  if(k===2)return title('Spoken summary','Binary search · English')+wave()+`<audio controls preload="metadata" src="summary.mp3" aria-label="Play study notes"></audio><a class="do" href="summary.mp3" download>Download audio</a>`;
  return title('Transcript Q&A','Ask about this clip')+select('Sample question','question',['Why sort the data?','When does it stop?','What is checked first?'],'Why sort the data?')+`<div class="answer">Sorting lets a single comparison rule out half of the remaining values.</div>`
 }
 function rescue(k,s){
  s.gain??=4;
  if(!k)return title('Thermal channel','Warm region detected')+`<div class="heat">${make(220,i=>{let r=Math.hypot((i%20-12)*.8,Math.floor(i/20)-5)+.52*Math.sin(i*7);return `<i style="background:${['#fff9c1','#ffb03a','#fe6844','#b33460','#603575','#1c294b'][Math.max(0,Math.min(5,Math.floor(r)))]}"></i>`})}</div>`;
  if(k===1)return title('Sound sequence','Acoustic activity')+wave()+line('Model','Recurrent network')+line('Sample event','Repeated taps');
  return title('GSM message preview','Zone C · Grid 12')+line('Thermal','Region flagged')+line('Sound','Repeated taps')+line('Gas sensor','Reading attached')+button('relay','Simulate relay')+'<div class="recorded" role="status"></div>'
 }

 const money=v=>'₹'+v.toLocaleString('en-IN',{maximumFractionDigits:2});
 function vintage(k,s){
  s.shipping??='Collect in person';
  if(!k)return `<div class="film stillshot tile10" aria-hidden="true"></div>`+title('35 mm film camera','₹4,800')+line('Condition','Pre-owned · one available')+button('basket','Add to basket');
  const fee=s.shipping==='Collect in person'?0:180;
  if(k===1)return title('Your basket','One item')+line('35 mm camera','₹4,800')+select('Delivery','shipping',['Collect in person','Standard delivery · ₹180'],s.shipping)+line('Order total',money(4800+fee))+button('review','Review order');
  if(!s.placed)return title('Order review',money(4800+fee))+line('Fulfilment',fee?'Standard delivery':'In person')+line('Payment','Simulation only')+button('order','Confirm sample order');
  return title('Sample order confirmed','Order VC-104')+line('Camera','Reserved')+line('Total',money(4800+fee))+line('Next step',fee?'Prepare shipment':'Ready for collection')+button('resetOrder','Start again')
 }
 function cafe(k,s){
  s.coffee??=1;s.cake??=0;
  const a=s.coffee,b=s.cake,total=a*80+b*60;
  function control(name,amount,label,price){
   return `<div class="counter"><span>${label} · ${money(price)}</span><button aria-label="Remove ${name}" data-action="${name}-" ${amount===0?'disabled':''}>−</button><b>${amount}</b><button aria-label="Add ${name}" data-action="${name}+" ${amount===9?'disabled':''}>+</button></div>`
  }
  if(k===0)return title('Order pad',a+b+(a+b===1?' item':' items'))+control('coffee',a,'Coffee',80)+control('cake',b,'Cake',60)+line('Subtotal',money(total))+(total?button('tax','Calculate tax'):'<p class="hint">Add coffee or cake to calculate tax.</p>');
  if(!total)return title(k===1?'Tax calculation':'Receipt','Add an item first')+button('menu','Choose items');
  if(k===1)return title('Tax calculation',money(total*.05))+line('Taxable amount',money(total))+line('Sample rate','5%')+line('Amount due',money(total*1.05))+button('invoice','Generate bill');
  return `<div class="invoice"><strong>Harbour Café</strong><small>Sample receipt</small>${a?line('Coffee × '+a,money(a*80)):''}${b?line('Cake × '+b,money(b*60)):''}${total?'':line('Empty order','₹0')}${line('Tax',money(total*.05))}${line('Total',money(total*1.05))}</div>`+button('resetBill','New order')
 }
 function energy(k,s){
  if(!k)return title('Heat collection','Source to panel')+`<div class="heatflow">${make(8,i=>`<i style="animation-delay:-${i*.17}s"></i>`)}</div>`+line('Input','Recovered heat')+line('Component','Collection panel');
  if(k===1)return title('Electrical storage','Charge path')+`<div class="cell">${make(5,i=>`<i style="animation-delay:${i*.25}s"></i>`)}</div>`+line('Voltage stage','Power booster')+line('Reverse current','Blocking diode');
  return title('Output circuit',s.lit?'LED on':'LED off')+`<div class="bulb ${s.lit?'bright':''}" aria-hidden="true"></div>`+button('light',s.lit?'Open switch':'Close switch');
 }
 function recycling(k){
  const route=[
   ['Pyrometallurgy','Smelting','Metal alloy','High heat demand','furnace'],
   ['Hydrometallurgy','Dissolution','Separated metal salts','Solution management','liquid'],
   ['Direct recycling','Reconditioning','Cathode material','Careful sorting','layers']
  ][k];
  return title('Recovery method',route[0])+`<div class="material ${route[4]}">${make(7,i=>`<i style="--n:${i}"></i>`)}</div>`+
   line('Approach',route[1])+line('Recovered output',route[2])+line('Trade-off',route[3])
 }
 const renderers={growthtrack,algoforge,churn,key,video,rescue,vintage,cafe,energy,recycling};
 const rewind=host=>host.querySelectorAll('audio').forEach(el=>el.pause());
 function render(item,p,k){
  const s=state(item),host=item.querySelector('.display');rewind(host);
  host.innerHTML=`<div class="scene-art" data-view="${p.views[k]}">${renderers[p.id](k,s)}</div>`;
  item.querySelector('figcaption').textContent=p.notes[k];
  item.querySelectorAll('[data-step]').forEach((b,i)=>b.setAttribute('aria-pressed',k===i));
  const deck=host.firstChild, q=x=>deck.querySelector(x);
  function redraw(index=k,focus){
   render(item,p,index);
   if(focus){const dest=host.querySelector(focus);if(dest)dest.focus({preventScroll:true})}
  }
  deck.oninput=e=>{
   const input=e.target,key=input.name;
   if(!key)return;
   s[key]=input.value;
   if(key==='volume'){
    q('.measure').textContent=input.value+' ml';q('.fillglass i').style.height=input.value/3+'%'
   }else if(key==='start'||key==='end')q('.measure').textContent=duration(s.start,s.end);
   else if(key==='event')q('.measure').textContent=s.event;
   else if(key==='distance'){
    q('.readout b').textContent=s.distance+' m';
    q('.measure').textContent=+s.distance<=2?'Very close':+s.distance<=6?'Nearby':'Weak signal';
    deck.querySelectorAll('.signal i').forEach((bar,i)=>bar.style.opacity=i<Math.ceil((11-s.distance)/2)?1:.12)
   }else if(key==='question'){
    q('.answer').textContent=['Sorting lets a single comparison rule out half of the remaining values.','Stop on a match or when the search range is empty.','Check the middle element of the sorted list.'][input.selectedIndex]
   }else if(key==='shipping'){
    s.placed=false;q('.readout:last-of-type b').textContent=money(4800+(input.selectedIndex?180:0))
   }else if(key==='target')redraw(k,'select')
  };
  deck.onclick=e=>{
   const el=e.target.closest('[data-action]');if(!el)return;
   const a=el.dataset.action;
   if(a==='save'){
    const value=[s.volume+' ml · '+s.feed,s.start+' – '+s.end+' · '+duration(s.start,s.end),s.event+' · '+s.when][k];
    if([...deck.querySelectorAll('input')].some(i=>!i.reportValidity()))return;
    if(k===1&&s.start===s.end){q('.recorded').textContent='Choose a different end time.';return}
    s.log.push({k,value});q('.recorded').innerHTML=summary(s,k);return
   }
   if(a==='relay'){q('.recorded').textContent='Demo relay complete · Response team notified in simulation.';el.disabled=true;return}
   if(a==='basket'||a==='review'){s.placed=false;return redraw(a==='basket'?1:2,'.do')}
   if(a==='order'||a==='resetOrder'){s.placed=a==='order';if(!s.placed)s.shipping='Collect in person';return redraw(s.placed?2:0,'.do')}
   if(a==='light'){s.lit=!s.lit;return redraw(2,'.do')}
   if(a==='menu')return redraw(0,'button:not(:disabled)');
   if(a==='tax'||a==='invoice')return redraw(k+1,'.do');
   if(a==='resetBill'){s.coffee=0;s.cake=0;return redraw(0,'button:not(:disabled)')}
   if(a.startsWith('coffee')||a.startsWith('cake')){
    s[a.slice(0,-1)]+=a.endsWith('+')?1:-1;
    return redraw(0,'[data-action="'+a+'"]')
   }
  }
 }
 return {render,rewind}
})();
