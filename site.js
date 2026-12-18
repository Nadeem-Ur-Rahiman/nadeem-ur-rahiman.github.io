const $=s=>document.querySelector(s);
const gh='https://github.com/Nadeem-Ur-Rahiman/';
const projects=[
{
 title:'Chat with PDF',type:'Document search',year:'2026',stack:['Python','LangChain','FAISS','Gemini'],
 desc:'Find answers in scanned documents using OCR and vector search. Tested on PDFs over 1,000 pages.',
 problem:'What if the answer is buried in a scanned page, or the author used different words from the ones in your question?',
 build:'I used PyPDF2 to extract text and OCR to read scanned pages. FAISS indexes the passages by meaning. When someone asks a question in Streamlit, LangChain retrieves relevant passages and passes them to Gemini as context.',
 result:'I tested retrieval on scanned documents and PDFs longer than 1,000 pages.'
},{
 title:'CardioPredict',type:'Explainable machine learning',year:'2025',stack:['Python','Scikit-learn','React','SHAP'],
 desc:'A research prototype that shows how 13 inputs influence a heart disease risk score. It reached 89.47% accuracy in one project evaluation.',
 problem:'A prediction alone leaves an important question unanswered. Which inputs influenced the result?',
 build:'In the Python version, a FastAPI service validates 13 inputs from a React form and runs a classifier. I used SHAP and LIME to show how individual features affect the score. A separate React and TypeScript version compares six algorithms in the browser.',
 result:'The Python project recorded 89.47% accuracy in an academic evaluation. The browser version uses a separate evaluation. Neither version has been validated for clinical use.'
},{
 title:'Market sentiment dashboard',repo:gh+'SENTIMENT_ANALYSIS_WITH_ENHANCED_DASHBOARD',type:'Financial technology',year:'2025',stack:['Flask','Firebase','Chart.js','JavaScript'],
 desc:'Compare news sentiment and prices for ten stocks across seven charts. Finalist at the BNP Paribas Hackathon.',
 problem:'Our team wanted to see whether changes in the tone of news coverage coincided with movements in a stock’s price.',
 build:'I connected Yahoo Finance data and news feeds through Flask, cached responses in Firebase and used Chart.js to put prices, sentiment and trading volume on a shared timeline. The dashboard also groups coverage by source and highlights recurring words.',
 result:'The dashboard covers ten companies and seven interactive charts. It reached the final of the 2025 BNP Paribas Hackathon.'
},{
 title:'Autonomous delivery drone',type:'Robotics',year:'2024',stack:['ROS Noetic','Gazebo','OpenCV'],
 desc:'Planned delivery routes and avoided obstacles in Gazebo simulations. Won second prize at the Software Freedom Festival.',
 problem:'A drone carrying medical supplies needs a way to navigate when an obstacle blocks the direct route.',
 build:'I worked on route planning and obstacle detection with ROS Noetic, OpenCV and Gazebo. Our hackathon design paired simultaneous localisation and mapping (SLAM) with an occupancy grid and an A* search for a route around obstacles.',
 result:'We tested navigation in simulation. The delivery project won second prize at the Software Freedom Festival at Kalasalingam University.'
},{
 id:'growthtrack',group:'Software',tone:'#8fcaff',title:'GrowthTrack',type:'Mobile development',year:'2025',stack:['React Native','Expo','Supabase','Gemini API'],
 desc:'A shared timeline for a baby’s feeds, naps, vaccinations and milestones.',
 problem:'When care changes hands, the next parent needs to know when the baby last ate or slept.',
 build:'I helped build a React Native app with Expo. Supabase stores activity records and growth measurements in PostgreSQL. The team also added vaccination reminders and a Gemini chatbot.',
 result:'Families can review daily care and longer-term growth in one place. I co-authored and presented the New Parent App paper at ICSCN 2025. IEEE published it in the conference proceedings.',
 repo:'https://github.com/RJohnPaul/New-Parent-Application',
 views:["Feeding", "Sleep", "Milestone"],notes:["Adjust the quantity and time to record a sample feed.", "Set both times to calculate the length of a nap.", "Pick a first and save its time in the sample journal."]
},{
 id:'algoforge',group:'Software',tone:'#ff9957',title:'AlgoForge',type:'Developer tools',year:'2026',stack:['Java','Python','Node.js','SQLite'],
 desc:'A personal coding workspace with test cases, saved attempts and revision.',
 problem:'I wanted to practise algorithms, test my code and revisit mistakes without paying for several different tools.',
 build:'I used AI-assisted development to connect a browser editor to a local Node.js service. It runs Java and Python submissions, compares the output with expected answers and saves progress in SQLite.',
 result:'I can work through a problem, inspect failed cases and return to my attempts later. This edition runs locally for personal use.',
 views:["First check", "Narrow range", "Found"],notes:["Compare the target with the middle number.", "Discard half the list and check the new midpoint.", "The remaining value matches the target. Indices start at zero."]
},{
 id:'churn',group:'AI & data',tone:'#68e9bf',title:'Customer churn prediction',type:'Machine learning',year:'2023',stack:['Python','Scikit-learn','pandas'],
 desc:'Compared three classifiers on 3,333 telecom records using five-fold cross-validation.',
 problem:'How well can usage patterns and service calls identify customers who may leave a telecom provider?',
 build:'I used pandas to prepare 17 features and compared a support vector machine, random forest and k-nearest neighbours. The notebook then tested 108 random forest configurations across five folds.',
 result:'The best tuning score in the saved notebook was 95.7% mean cross-validation accuracy. A separate holdout test would be needed to estimate performance on new data.',
 repo:gh+'churnprediction-main',views:["Baseline", "After tuning", "ROC curve", "Features"],notes:["Three classifiers were evaluated on 3,333 records. Only random forest was tuned.", "Grid search scored 95.7% versus 95.4% in the baseline run. The fold splits differ, so this is not a controlled estimate of improvement.", "The notebook plots the 50-tree model’s true positive rate against its false positive rate. Select the chart to enlarge.", "Day charge, day minutes and customer service calls ranked highest in the fitted model. Select the chart to enlarge."]
},{
 id:'key',group:'Hardware',tone:'#ffcb72',title:'Find My Key',type:'Android development',year:'2025',stack:['Android Studio','Bluetooth LE','GPS'],
 desc:'A phone and a Bluetooth tag work together to locate a missing keyring.',
 problem:'GPS can narrow a search to a building, but it cannot tell you which cushion is hiding your keys.',
 build:'I worked on the Android companion app. It shows the last known location and connects to a nearby Bluetooth tag. Tapping the ring control activates a buzzer on the keyring.',
 result:'Our prototype combined map-based search with an audible cue for the last few metres.',
 views:["Locate", "Connect", "Ring tag"],notes:["A map shows where the tag was last seen. This location is illustrative.", "Change the simulated distance to see the proximity indicator respond.", "Press play to hear a sample alert. The demo does not connect to a physical tag."]
},{
 id:'video',group:'AI & data',tone:'#d9a2ff',title:'YouTube video summarizer',type:'Language tools',repo:gh+'YT-Video-Summarizer-main',year:'2025',stack:['Streamlit','Gemini','Python','gTTS'],
 desc:'Turns a video transcript into a summary, searchable answers and audio notes.',
 problem:'Rewatching an entire lecture to find one explanation takes time. A transcript makes the lecture easier to revisit.',
 build:'The Streamlit app extracts a video ID and requests its captions. Gemini summarises the text and answers questions using the transcript. The app can also translate notes, create a word cloud and generate audio.',
 result:'The workflow supports PDF and audio exports. It requires a video with accessible captions.',
 views:["Transcript", "Summary", "Audio", "Q&A"],notes:["A short example transcript with timestamps.", "Review the main ideas without replaying the clip.", "Play or download the spoken summary.", "Choose a sample question to see an answer based on the transcript."]
},{
 id:'rescue',group:'Hardware',tone:'#ff9269',title:'Smart search and rescue',type:'Embedded AI',year:'2024',stack:['CNN','RNN','Raspberry Pi','GSM'],
 desc:'Combines thermal images, sound and gas readings in a rescue prototype.',
 problem:'In a collapsed structure, a faint sound or a partial heat signature can be difficult to interpret on its own.',
 build:'I worked on a prototype that used a convolutional neural network for thermal imagery and a recurrent network for sound. A Raspberry Pi collected the model outputs and methane sensor readings.',
 result:'The prototype sent alerts over GSM so a team could review multiple signals together. It has not been validated for field rescue.',
 views:["Thermal", "Acoustic", "Alert"],notes:["The heatmap represents a simulated thermal image.", "The waveform illustrates a potential sound event.", "Preview how the signals could be relayed. No message is sent."]
},{
 id:'vintage',group:'Software',tone:'#e0b683',title:'Vintage marketplace',type:'Full-stack development',year:'2024',stack:['MongoDB','Express','React','Node.js'],
 desc:'A storefront for browsing one-of-a-kind items and completing an order.',
 problem:'A buyer looking at a vintage item needs to keep track of the exact listing from the catalogue through checkout.',
 build:'I built a responsive React storefront, connected it to a Node.js and Express backend and stored application data in MongoDB. I integrated account authentication and payment processing into the order flow.',
 result:'A buyer can browse a listing, sign in and complete checkout in the same application.',
 views:["Listing", "Basket", "Order"],notes:["Add the camera to a sample basket.", "Choose a delivery method to update the order total.", "Review a simulated order. No payment or personal details are collected."]
},{
 id:'cafe',group:'Software',tone:'#ffad7e',title:'Café billing system',type:'Desktop software',year:'2022 – 2023',stack:['Python','Tkinter'],
 desc:'An itemised bill that recalculates when the order changes.',
 problem:'A last-minute change to an order used to mean adding up every item and calculating tax again.',
 build:'I built a Python desktop interface where the cashier enters an item and its quantity. The app looks up prices, calculates tax and generates an itemised invoice.',
 result:'The cashier can edit an order and issue a revised receipt from the same window. Try the sample order to see the totals change.',
 repo:gh+'cafe-billing-system-using-python-main',views:["Menu", "Tax", "Receipt"],notes:["Change the quantities to recalculate your order.", "A sample 5% tax is applied to the subtotal.", "The invoice shows your selected items and the calculated total."]
},{
 id:'energy',group:'Research',tone:'#a8de86',title:'Electricity from waste',type:'Team design study',year:'',stack:['Energy recovery','Circuit design','Battery storage'],
 desc:'A team study of how recovered heat could power a small LED load.',
 problem:'Our team wanted to trace a path from waste heat to a small, visible electrical output.',
 build:'We mapped the roles of a heat collection panel, a conversion circuit, a storage battery and an LED load. A flow diagram showed where energy would be converted, stored and used.',
 result:'We presented the design and its intended energy flow. The diagram illustrates the concept without assigning an unverified efficiency figure.',
 views:["Recover", "Store", "Light"],notes:["The proposed panel captures heat from the waste stream.", "The circuit conditions the output before battery storage.", "Operate the switch to see the LED load respond."]
},{
 id:'recycling',group:'Research',tone:'#7fdeda',title:'Lithium-ion battery recycling',type:'EXSEL literature review',year:'2024',stack:['Literature review','Materials recovery','Sustainability'],
 desc:'A comparison of three ways to recover value from used batteries.',
 problem:'Different recycling methods preserve different parts of a cell. Which approaches recover metals, and which retain usable components?',
 build:'Our EXSEL team compared pyrometallurgy, hydrometallurgy and direct recycling. We reviewed trade-offs in energy use, material recovery and the difficulty of separating different cell designs.',
 result:'Our review identified inconsistent cell designs and limited disassembly automation as practical barriers. Material extraction was planned as a later phase.',
 views:["Thermal", "Chemical", "Direct"],notes:["Heat separates metals from the other materials.", "A solution allows selected metals to be recovered separately.", "Reconditioning preserves more of the original component."]
}];

const tags=p=>'<span class="tags">'+p.stack.map(t=>'<span>'+t+'</span>').join('')+'</span>';
const art=i=>'<span class="art art'+i+'" aria-hidden="true"></span>';
const all=s=>[...document.querySelectorAll(s)];
let active=-1;
const work=$('#work'),gal=$('.gallery'),labels=['PDF search','Heart risk','Fintech','Drone'];
projects.forEach((p,i)=>{
 let b=document.createElement('button');
 if(i<4){
  b.textContent=labels[i];b.setAttribute('aria-label','Show '+p.title);
  b.onclick=()=>{
   const h=(work.offsetHeight-gal.offsetHeight);
   if(h<1){select(i);return}
   window.scrollTo({top:work.offsetTop+h*(i+.46)/4,behavior:'instant'});select(i)
  };
  $('.selector').append(b);
  $('#artwork').insertAdjacentHTML('beforeend',art(i));
  $('#featured').insertAdjacentHTML('beforeend','<article inert><div class="category">Selected projects &nbsp; / &nbsp; '+p.year+'</div><h2>'+p.title+'<span>.</span></h2><p>'+p.desc+'</p>'+tags(p)+'<button class="pill cta" data-project="'+i+'">View case study</button></article>');
 }
});
function projectLink(p){
 const [href,icon,label]=p.repo?[p.repo,'github','View repository']:['mailto:nadeemurrahimanshaik@gmail.com?subject='+encodeURIComponent('About '+p.title),'mail','Ask about this project'];
 return `<a class="link" href="${href}" ${p.repo?'target="_blank" rel="noopener"':''}><svg aria-hidden="true"><use href="#${icon}"/></svg>${label}</a>`
}
const extra=projects.slice(4);
const list=$('#other');
let opened=null;
function closeItem(item){
 item.classList.remove('expanded');
 item.querySelector('.trigger').setAttribute('aria-expanded','false');
 const panel=item.querySelector('.project-body');
 panel.inert=true;demos.rewind(item);
 if(opened===item)opened=null
}
function openItem(item,align){
 if(opened&&opened!==item)closeItem(opened);
 opened=item;
 const trigger=item.querySelector('.trigger'),panel=item.querySelector('.project-body');
 trigger.setAttribute('aria-expanded','true');
 panel.inert=false;item.classList.add('expanded');
 if(align)item.scrollIntoView({block:'start',behavior:'instant'})
}
function example(p){
 const sample=p.id==='churn'?'Churn2_0.ipynb · Results':p.group==='Research'?'Concept illustration':p.id==='growthtrack'?'Sample journal · This visit only':'Interactive example';
 return `<figure class="example" aria-label="${p.title} walkthrough">
 <div class="example-label">${sample}</div>

 <div class="steps" role="group" aria-label="Explore ${p.title}">${p.views.map((v,i)=>`<button type="button" data-step="${i}">${v}</button>`).join('')}</div>
 <div class="display"></div><figcaption aria-live="polite" aria-atomic="true"></figcaption></figure>`
}
const renderStep=demos.render;
extra.forEach((p,i)=>{
 const item=document.createElement('article');
 item.className='entry';item.id=p.id;item.dataset.group=p.group;item.style.setProperty('--tone',p.tone);
 item.innerHTML=`<div class="entry-top"><button class="cover" data-art="${i+4}" aria-haspopup="dialog" aria-label="Enlarge ${p.title} artwork"><span class="stillshot tile${i+4}"></span><span class="zoom" aria-hidden="true"></span></button><h3><button class="trigger" id="show-${p.id}" aria-controls="body-${p.id}" aria-expanded="false">
 <span class="project-title">${p.title}<span class="blurb">${p.desc}</span></span><span class="type">${p.type}${p.year?'<span>'+p.year+'</span>':''}</span><span aria-hidden="true" class="plus"></span>
 </button></h3></div>
 <div class="project-body" id="body-${p.id}" inert role="region" aria-labelledby="show-${p.id}"><div>
 <div class="project-grid"><div class="case-tools">${example(p)}${systemFlow(i+4)}</div>
 <div class="details-copy"><h4>Problem</h4><p>${p.problem}</p>${caseText(i+4)}${tags(p)}${projectLink(p)}${p.id==='growthtrack'?'<a class="proof-link" target="_blank" rel="noopener" href="https://doi.org/10.1109/ICSCN67106.2025.11306388">Read the IEEE paper ↗</a>':p.id==='key'?'<button class="proof-link" data-proof="wadhwani" aria-haspopup="dialog">Ignite India certificate ↗</button>':''}</div></div>
 </div></div>`;
 list.append(item);
 const trigger=item.querySelector('.trigger');
 trigger.onclick=()=>{
  if(opened===item)closeItem(item);
  else openItem(item,true)
 };
 item.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&opened===item){closeItem(item);trigger.focus({preventScroll:true});trigger.scrollIntoView({block:'nearest'})}
 });
 item.querySelectorAll('[data-step]').forEach((button,i)=>button.onclick=()=>renderStep(item,p,i));
 renderStep(item,p,0)
});
const groups=['All','Software','AI & data','Hardware','Research'];
function setFilter(group){
 if(opened)closeItem(opened);
 all('.entry').forEach(el=>el.hidden=group!=='All'&&el.dataset.group!==group);
 all('.filter button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.group===group));
 window.dispatchEvent(new Event('scroll'))
}
groups.forEach(name=>{
 let b=document.createElement('button');
 b.dataset.group=name;b.textContent=name+(name==='All'?' ('+extra.length+')':'');
 b.onclick=()=>setFilter(name);$('.filter').append(b)
});
setFilter('All');
function route(){
 const item=all('.entry').find(e=>'#'+e.id===location.hash);
 if(!item)return;
 setFilter('All');openItem(item,false);
 item.scrollIntoView({block:'start',behavior:'instant'});
 item.querySelector('.trigger').focus({preventScroll:true})
}
addEventListener('hashchange',route);
addEventListener('load',route);
$('.browse').onclick=()=>{setFilter('All')};
const pictures=[
 ['Trends','market-trends.jpg','Stock price, sentiment and news coverage over time'],
 ['Breakdown','market-breakdown.jpg','Sentiment word cloud, news sources and volume comparison'],
 ['Sources','market-sources.jpg','Source distribution and headlines for the selected company']
];
function caseArt(i){
 if(i===2)return `<figure class="screens"><a target="_blank" rel="noopener" aria-label="Open full dashboard screenshot"><img></a>
 <div class="steps" role="group" aria-label="Dashboard screenshots">${pictures.map(([name])=>'<button>'+name+'</button>').join('')}</div>
 <div class="display"></div><figcaption aria-live="polite"></figcaption></figure>`;
 return '<div id="featured-demo"></div>'
}
function chooseImage(n){
 const [name,url,alt]=pictures[n];
 $('.screens img').src=url;$('.screens img').alt=alt;
 $('.screens a').href=url;
 $('.screens figcaption').textContent='Project screenshot · '+alt+'. Select the image to enlarge.';
 all('.screens button').forEach((b,i)=>b.setAttribute('aria-pressed',n===i))
}

function select(i){
 if(i===active)return;
 active=i;
 $('#feature-art').setAttribute('aria-label','Enlarge '+projects[i].title+' artwork');
 $('#feature-art').dataset.art=i;
 all('.selector button').forEach((b,n)=>b.setAttribute('aria-pressed',i===n));
 all('#featured article').forEach((a,n)=>{a.inert=i!==n;a.classList.toggle('live',i===n)});
 all('#artwork .art').forEach((a,n)=>a.classList.toggle('live',i===n))
}
select(0);
const dialog=$('#project');
function openStudy(i){
 const p=projects[i];
 $('#detail').innerHTML='<div class="inner"><div class="category">'+p.type+' · '+p.year+'</div><h2 id="project-title">'+p.title+'</h2><h3>Problem</h3><p>'+p.problem+'</p><div class="case-tools">'+caseArt(i)+systemFlow(i,'h3')+'</div>'+caseText(i,'h3')+tags(p)+projectLink(p)+'</div>';
 if(i===2){all('.screens button').forEach((btn,n)=>btn.onclick=()=>chooseImage(n));chooseImage(0)}else featuredDemo(i,$('#featured-demo'))
 dialog.showModal();dialog.scrollTop=0
}
document.querySelectorAll('[data-project]').forEach(b=>{
 b.setAttribute('aria-haspopup','dialog');
 b.addEventListener('click',()=>openStudy(+b.dataset.project))
});
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
const menu=$('#menu'),nav=$('#nav');
function toggleMenu(on){menu.setAttribute('aria-expanded',on);nav.classList.toggle('open',on)}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
let notice;
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('.email a').textContent);$('#copied').textContent='Email copied'}
 catch{const sel=getSelection(),range=document.createRange();range.selectNodeContents($('.email a'));sel.removeAllRanges();sel.addRange(range);$('#copied').textContent='Email selected. Copy to your clipboard.'}
 clearTimeout(notice);notice=setTimeout(()=>$('#copied').textContent='',3500)
};
const icons=[
['Python','<path fill="#589ad6" d="M15 4Q16 1 25 1Q36 1 36 8V17Q36 23 30 23H18Q11 23 11 31V36H7Q1 36 1 24Q1 13 8 13H25V11H14V7Z"/><circle fill="#12132c" cx="20" cy="6" r="2"/><g transform="rotate(180 24 24)"><path fill="#ffdb61" d="M15 4Q16 1 25 1Q36 1 36 8V17Q36 23 30 23H18Q11 23 11 31V36H7Q1 36 1 24Q1 13 8 13H25V11H14V7Z"/><circle fill="#12132c" cx="20" cy="6" r="2"/></g>'],
['Java','<path fill="#ff7843" d="M27 0c5 10-22 13-4 24-9-10 14-15 4-24m10 10c-19 5-12 11-10 14 1 2 1 3-1 5 10-6-9-9 11-19"/><path fill="#7abbe2" d="M18 22c-14 3-3 5 17 3-12 5-38 1-17-3m-2 7c-7 5 13 6 18 2l-3-1c-9 2-20 0-15-1m2 6c-8 4 10 6 15 2l-4-2c-8 2-14 0-11 0m16-12c13-6 10 8-1 11 8-4 11-12 1-11M12 37C-8 43 31 46 41 39c-3 8-55 6-29-2m4 9c9 3 28 0 27-5-4 4-16 5-27 5"/>'],
['SQL','<g fill="none" stroke="#6ed2ff" stroke-width="3"><ellipse cx="24" cy="10" rx="17" ry="7"/><path d="M7 10v27a17 7 0 0 0 34 0V10M7 23a17 7 0 0 0 34 0"/></g>'],
['React','<g fill="none" stroke="#67d8ff" stroke-width="2.2"><ellipse cx="24" cy="24" rx="22" ry="8"/><ellipse cx="24" cy="24" rx="22" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="22" ry="8" transform="rotate(120 24 24)"/></g><circle fill="#67d8ff" cx="24" cy="24" r="4"/>'],
['JavaScript','<rect width="43" height="43" x="2.5" y="2.5" fill="#f8db46" rx="3"/><text x="12" y="39" font-family="Arial,sans-serif" font-weight="bold" font-size="23" fill="#131128">JS</text>'],
['AI engineering','<g fill="none" stroke="#cfadff" stroke-width="2.8"><rect x="8" y="8" width="32" height="32" rx="6"/><path d="M15 2v6m9-6v6m9-6v6M15 40v6m9-6v6m9-6v6M2 15h6m-6 9h6m-6 9h6m32-18h6m-6 9h6m-6 9h6M14 31l6-15h2l6 15m-12-5h10m6-10v15"/></g>']
];
const map=[0,0,3,2,0,1];
$('#logos').innerHTML=icons.map(([text,icon],i)=>'<button style="--i:'+i+'" aria-label="Show skills for '+text+'"><svg viewBox="0 0 48 48" aria-hidden="true">'+icon+'</svg>'+text+'</button>').join('');
const items=all('.skill-list article');
const skillExamples=[
 'Python · I prepared 17 telecom features with pandas for the churn study.',
 'Java · In AlgoForge, I can run Java submissions against test cases.',
 'SQL · GrowthTrack stores sleep and feeding records in PostgreSQL through Supabase.',
 'React · I connected a 13-input form to a FastAPI service in CardioPredict.',
 'JavaScript · The market dashboard connects news and price data to Chart.js.',
 'AI engineering · Chat with PDF retrieves passages with FAISS before generating an answer.'
];
const descriptions=items.map(item=>item.querySelector('p').textContent);
function chooseSkill(k,logo){

 items.forEach((item,i)=>{
  item.classList.toggle('chosen',i===k);
  item.querySelector('button').setAttribute('aria-expanded',i===k);
  const paragraph=item.querySelector('p');
  paragraph.hidden=i!==k;
  paragraph.textContent=i===k&&logo!==undefined?skillExamples[logo]:descriptions[i]
 });
 all('#logos button').forEach((b,i)=>b.classList.toggle('lit',logo===undefined?map[i]===k:i===logo))
}
items.forEach((item,i)=>{
 const h=item.querySelector('h3');h.innerHTML='<button aria-controls="stack-'+i+'">'+h.innerHTML+'</button>';item.querySelector('p').id='stack-'+i;
 h.firstChild.onclick=()=>chooseSkill(item.classList.contains('chosen')?-1:i)
});
all('#logos button').forEach((b,i)=>b.onclick=()=>{
 chooseSkill(map[i],i);
 const item=items[map[i]];
 if(item.getBoundingClientRect().top<70)item.scrollIntoView({block:'center',behavior:document.body.classList.contains('still')?'instant':'smooth'})
});
chooseSkill(0);
const reveals=all('.reveal');
const links=all('#nav a');
window.updateChapters=(reduce,H)=>{
 for(const section of reveals){
  const rect=section.getBoundingClientRect();
  if(rect.top<H*.96&&rect.bottom>0)section.classList.add('seen')
 }
 const r=work.getBoundingClientRect(),h=gal.offsetHeight;
 if(!reduce&&r.height>h){
 const t=Math.max(0,Math.min(1,-r.top/(r.height-h)));
 select(Math.min(3,Math.floor(t*4)));
 $('#artwork').style.translate='0 '+(t*4-active-.5)*-4+'%';
 }
 links.forEach(a=>{
 const b=$(a.hash).getBoundingClientRect();a.classList.toggle('current',b.top<=H*.42&&(a.hash==='#work'?$('#more').getBoundingClientRect().bottom:b.bottom)>H*.42)
 });
};

// The gallery shows illustrations only. Project screenshots are kept inside the case studies.
const cinema=$('#cinema');
let frame=0;
function showFrame(index){
 frame=(index+projects.length)%projects.length;
 $('#frame').classList.toggle('square',frame<4);
 $('#frame').innerHTML=`<div class="stillshot tile${frame}"></div>`;
 $('#art-title').textContent=projects[frame].title;
}
all('[data-art]').forEach(b=>b.onclick=()=>{
 if(opened)demos.rewind(opened);
 showFrame(Number(b.dataset.art));cinema.showModal()
});
$('#prev-art').onclick=()=>showFrame(frame-1);
$('#next-art').onclick=()=>showFrame(frame+1);
$('.close-art').onclick=()=>cinema.close();
cinema.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();showFrame(frame+(e.key==='ArrowRight'?1:-1))}
};
cinema.onclick=e=>{
 if(e.target===cinema){
  const r=cinema.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cinema.close()
 }
};
let finger;
cinema.addEventListener('touchstart',e=>finger=e.touches[0].clientX,{passive:true});
cinema.addEventListener('touchend',e=>{
 const dx=e.changedTouches[0].clientX-finger;
 if(Math.abs(dx)>60)showFrame(frame+(dx>0?-1:1))
},{passive:true});
function featuredDemo(i,box){
 const menus=[['Extract','Search','Answer'],['Inputs','Models','Explanation'],[],['Map','Plan route','Fly']];
 const notes=[
  ['Sample document · Drone navigation','Map each cell as free or occupied. Then search for the shortest route across free cells. The drone carries medical supplies.'],
  ['Passage match · Sample page 1','Try “cells”, “shortest” or “medical” to find a passage.'],
  ['Answer from the sample','']
 ];
 const heart=[
  ['13 clinical inputs','Age, sex, chest pain type, resting blood pressure, cholesterol, fasting blood sugar, resting ECG, maximum heart rate, exercise-induced angina, ST depression, ST slope, major vessel count and thalassemia.'],
  ['Browser implementation','Logistic regression, a decision tree, k-nearest neighbours, random forest and a support vector machine each produce a prediction. The ensemble combines their votes.'],
  ['Python implementation','SHAP attributes a prediction to individual features. LIME approximates the model near one example. Both help inspect model behaviour. Neither establishes a diagnosis.']
 ];
 box.innerHTML=`<div class="steps">${menus[i].map(name=>`<button>${name}</button>`).join('')}</div><div class="stage-result" aria-live="polite"></div>`;
 let alt=false,query='free';
 const passages=notes[0][1].split('. ').map(t=>t.replace(/\.$/,'')+'.');
 const answers=['The map distinguishes free cells from occupied ones.','The route follows the shortest path through free cells.','The drone carries medical supplies.'];
 const findPassages=()=>passages.map((t,i)=>query.trim()&&t.toLowerCase().includes(query.trim().toLowerCase())?i:-1).filter(i=>i!==-1);
 const algorithms={
  'Logistic regression':'Combines weighted inputs and maps the result to a probability.',
  'Decision tree':'Follows a sequence of feature thresholds to reach a leaf.',
  'K-nearest neighbours':'Looks up similar records and uses their labels to vote.',
  'Random forest':'Combines decisions from trees fitted to different samples.',
  'Support vector machine':'Separates classes using a boundary learned from training examples.',
  'Voting ensemble':'Combines votes from the individual classifiers into one result.'
 };
 const dest=box.querySelector('.stage-result');
 function set(k){
  box.querySelectorAll('.steps button').forEach((b,n)=>b.setAttribute('aria-pressed',k===n));
  if(i===3){
   const route=alt?'M26 90H79V148H315V90H379':'M26 90H103V32H298V90H379';
   dest.innerHTML=`<svg class="route-map" viewBox="0 0 410 180" role="img" aria-label="Simulated drone route around occupied cells">
   <defs><pattern id="cell-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 22V0H22" stroke="#a1c3de44" fill="none"/></pattern></defs>
   <rect width="410" height="180" fill="url(#cell-grid)"/><rect x="138" y="53" width="128" height="77" rx="6" fill="#e6743d52" stroke="#ffa46f"/>
   <text x="202" y="96" fill="white" text-anchor="middle">Blocked</text>
   <circle cx="26" cy="90" r="7" fill="#ffb06d"/><circle cx="379" cy="90" r="9" fill="#76efbb"/>
   ${k?`<path d="${route}" pathLength="1" class="stroke" fill="none" stroke="#a7cfee" stroke-width="3"/>`:''}
   ${k===2?`<circle r="7" class="flypoint" fill="white" style="--route:path('${route}')"></circle>`:''}</svg>
   <strong>${['Map the obstacles','A clear path','Delivery simulation'][k]}</strong>
   <div>${['The orange block marks occupied space between departure and arrival.','This example follows the '+(alt?'southern':'northern')+' corridor around the obstacle.','Follow the moving marker from the depot to the green drop point.'][k]}</div>
   <button class="do">${['Plan path','Switch corridor','Replay flight'][k]}</button>`;
   dest.querySelector('button').onclick=()=>{if(k===1)alt=!alt;set(k||1);dest.querySelector('button').focus({preventScroll:true})}
  }else{
   const [heading,text]=(i===0?notes:heart)[k];
   dest.innerHTML=`<strong>${heading}</strong><div>${text}</div>`;
   if(i===0&&k===1){
    dest.insertAdjacentHTML('beforeend','<label>Search sample text<input name="word" type="search" value="free" maxlength="30"></label><div class="matches"></div>');
    const word=dest.querySelector('input'),matches=dest.querySelector('.matches');
    word.value=query;
    word.oninput=()=>{
     query=word.value;
     const found=findPassages();
     matches.textContent=!query.trim()?'Enter a search term.':found.length?found.map(i=>passages[i]).join(' '):'No match in the sample. Try “cells”.'
    };word.oninput()
   }else if(i===0&&k===2){
    const found=findPassages();
    dest.querySelector('strong').textContent='Sample answer · '+(query.trim()||'No search term');
    dest.lastChild.textContent=found.length?found.map(i=>answers[i]).join(' '):'No supporting passage. Return to Search and try another word.';
    if(found.length)dest.insertAdjacentHTML('beforeend','<small>Source · Page 1, '+(found.length>1?'sentences ':'sentence ')+found.map(i=>i+1).join(', ')+'</small>')
   }else if(i===1&&k===1){
    dest.insertAdjacentHTML('beforeend','<label>Explore a model<select>'+Object.keys(algorithms).map(key=>'<option>'+key+'</option>').join('')+'</select></label><div class="matches"></div>');
    const model=dest.querySelector('select');
    model.oninput=()=>dest.querySelector('.matches').textContent=algorithms[model.value];model.oninput()
   }
  }
 }
 box.querySelectorAll('.steps button').forEach((btn,k)=>btn.onclick=()=>set(k));
 set(0)
}
