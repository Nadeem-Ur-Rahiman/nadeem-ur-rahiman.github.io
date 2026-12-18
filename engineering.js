// Each node is a step or component in the project, followed by its role and output.
const engineering = [
{
 challenge:'Scanned pages can have no text layer. A keyword search can also miss a passage when the question uses different wording.',
 decision:'OCR recovers text from images. FAISS lets me retrieve related passages by meaning and send a small selection to Gemini.',
 limit:'Answer quality depends on the scan and the passages retrieved.',
 nodes:[
 ['PDF','A reader uploads a document through Streamlit. The file can include text, scans or both.','Document pages'],
 ['Extract','PyPDF2 reads selectable text. OCR handles text captured in an image.','Searchable text'],
 ['Retrieve','FAISS searches the indexed passages for text related to the question.','Relevant passages'],
 ['Answer','LangChain supplies the question and retrieved context to Gemini. Streamlit presents the answer.','Document-based response']]
},{
 challenge:'A single score gives no indication of which inputs influenced it. The explanation also needs to refer to the same prediction the user sees.',
 decision:'I used FastAPI to validate the inputs and kept prediction and explanation in Python so both could use the same feature values.',
 nodes:[
 ['Form','The React form collects the 13 inputs expected by the Python model.','Feature values'],
 ['API','FastAPI checks the submitted fields before passing the data to the classifier.','Validated input'],
 ['Model','The scikit-learn classifier evaluates the input. The reported accuracy belongs to this project evaluation.','Model prediction'],
 ['Explain','SHAP attributes a prediction to its features. LIME approximates behaviour near an example.','Feature explanation']]
},{
 challenge:'News arrives at irregular times. A price chart and a separate list of headlines make timing difficult to compare.',
 decision:'I put both signals on a shared timeline in Chart.js and cached responses in Firebase so the dashboard could reuse fetched data.',
 limit:'The charts show timing and association. They cannot establish that a headline caused a price change.',
 nodes:[
 ['Sources','Yahoo Finance supplies prices. News feeds provide headlines about the selected company.','Prices and stories'],
 ['Flask','The backend gathers data for the stock and organises sentiment and price observations by time.','Time series'],
 ['Cache','The application stores retrieved results in Firebase for reuse across dashboard views.','Reusable results'],
 ['Charts','Chart.js displays sentiment, price, volume and source comparisons. The screenshot tabs show the original output.','Seven chart views']]
},{
 challenge:'The direct path can cross an obstacle. The planner needs a way to distinguish open cells from blocked ones.',
 decision:'An occupancy grid gives the A* planner a clear search space. Gazebo lets us inspect routes in simulation before considering hardware.',
 limit:'The demo illustrates the route logic. It does not operate an aircraft.',
 nodes:[
 ['Sense','The design uses camera observations and OpenCV to detect obstructions.','Obstacle observations'],
 ['Map','Simultaneous localisation and mapping places the drone and its surroundings in a common grid.','Free and occupied cells'],
 ['Plan','A* searches connected free cells from the starting position to the delivery point.','Route waypoints'],
 ['Fly','ROS Noetic coordinates simulated movement in Gazebo. Switch corridors in the demo to see a different path.','Simulated delivery']]
},{
 challenge:'A feed is a quantity at one time. A nap spans two times, sometimes across midnight. A milestone is an event to remember.',
 decision:'Separate activity forms collect the right fields for each record. A shared Supabase backend keeps the history available to caregivers.',
 limit:'This portfolio keeps sample entries only until the page reloads.',
 nodes:[
 ['Capture','A caregiver chooses an activity in the React Native app built with Expo.','Activity type'],
 ['Record','Feeds capture volume and time. Sleep uses start and end times. Milestones store a memory and its time.','Structured entry'],
 ['Store','The app uses Supabase and PostgreSQL to persist the child’s activity records.','Activity history'],
 ['Review','Caregivers review records and vaccination reminders. The project also includes a Gemini chatbot.','Daily care timeline']]
},{
 challenge:'A program can pass the visible example while failing an edge case. It is hard to revisit that mistake if the attempt disappears.',
 decision:'A local Node.js service can invoke both language toolchains. SQLite keeps attempt history in one local database.',
 limit:'The portfolio illustrates binary search without executing visitor code.',
 nodes:[
 ['Editor','The learner chooses a problem, a language and test cases.','Java or Python solution'],
 ['Run','The local Node.js service passes the submission to the installed compiler or interpreter.','Program output'],
 ['Check','The runner compares the result with the expected output for each test case.','Pass or fail by case'],
 ['Review','SQLite stores attempts so the learner can revisit problems and compare progress.','Revision history']]
},{
 challenge:'The three models needed a common baseline. The later grid search used different folds, which affects how the scores can be compared.',
 decision:'I compared all three classifiers first, then focused the grid search on random forest, the strongest baseline.',
 nodes:[
 ['Prepare','The notebook uses pandas to turn 3,333 telecom records into 17 predictor columns and a churn label.','Feature matrix'],
 ['Compare','Five-fold cross-validation gave SVM 91.7%, random forest 95.4% and KNN 89.4% accuracy.','Baseline scores'],
 ['Tune','GridSearchCV evaluated 108 random forest configurations across five folds, for 540 fits.','Selected parameters'],
 ['Inspect','The saved notebook reports a best cross-validation score of 95.7%. The ROC and feature plots provide separate views of the model.','Evaluation and plots']]
},{
 challenge:'A last-known map position is too coarse to locate a keyring inside a room. A buzzer alone is useful only when the tag is reachable.',
 decision:'I paired phone location history with a nearby Bluetooth connection so the user could switch from a map to an audible signal.',
 limit:'The demo simulates distance and plays a local recording.',
 nodes:[
 ['Tag','A Bluetooth Low Energy tag travels with the keys. The phone can detect it nearby.','Tag signal'],
 ['Location','The phone supplies location context for the last known sighting.','Map position'],
 ['Connect','The Android app looks for the nearby tag and connects over Bluetooth.','Local connection'],
 ['Ring','The app sends a command to the tag so the user can listen for the buzzer.','Audible cue']]
},{
 contribution:'I connected transcript retrieval to Gemini in a Streamlit app and added translated notes, word clouds and downloadable summaries.',
 challenge:'Some videos lack accessible captions. Without the source text there is no transcript to search or summarise.',
 decision:'I reused the same transcript for summaries and follow-up questions. gTTS made it possible to listen to the notes away from the screen.',
 nodes:[
 ['URL','Streamlit takes the YouTube link and identifies the video.','Video ID'],
 ['Captions','The app requests available captions and assembles the text. A video without accessible captions cannot proceed.','Transcript'],
 ['Gemini','The app passes the transcript to Gemini for condensed notes or a question about the video.','Summary or answer'],
 ['Export','The reader can download notes as a PDF or listen to a spoken version produced with gTTS.','Document or audio']]
},{
 challenge:'A warm surface or an isolated sound can be ambiguous. A reviewer needs context from the other channels.',
 decision:'A CNN fits spatial patterns in thermal images. An RNN can use a sequence of sounds over time. The Raspberry Pi brings those signals together.',
 nodes:[
 ['Sensors','Thermal images, audio and methane readings capture complementary signals.','Three sensor streams'],
 ['Models','The CNN examines thermal patterns while the RNN evaluates sound sequences.','Image and audio flags'],
 ['Combine','The Raspberry Pi gathers the two model outputs alongside the gas sensor reading.','Combined observation'],
 ['Relay','A GSM link sends the observation to a team for human review.','Prototype alert']]
},{
 challenge:'A vintage listing represents a particular item. The buyer must be able to recognise the same item at every step of checkout.',
 decision:'React handles changes in the basket while Express keeps account and order operations on the server. MongoDB stores the listing data.',
 limit:'The demo uses an illustrative camera and prices. It processes no payments.',
 nodes:[
 ['Browse','The React storefront shows a listing, condition and price.','Selected item'],
 ['Basket','The interface carries the selected listing into the basket for review.','Order details'],
 ['Account','Express and Node.js handle authentication and access the stored application data in MongoDB.','Buyer and listing'],
 ['Checkout','The order flow connects the reviewed purchase to payment processing. The portfolio uses a local simulation.','Order confirmation']]
},{
 challenge:'Removing an item changes both the subtotal and the tax. A stale value could leave the receipt inconsistent with the order.',
 decision:'I used Tkinter for the desktop form and calculated the receipt from item quantities so the cashier could revise an order in one place.',
 limit:'Prices and the 5% tax in the example are illustrative.',
 nodes:[
 ['Order','The cashier selects items and quantities in the Tkinter interface.','Order lines'],
 ['Prices','The Python logic multiplies each item’s unit price by its quantity and adds the line totals.','Subtotal'],
 ['Tax','The calculation applies the tax rate to the revised subtotal. The example uses 5%.','Amount due'],
 ['Receipt','The invoice lists the selected items, tax and total for the cashier to review.','Itemised receipt']]
},{
 contribution:'I took part in the team design study tracing heat collection, conversion, storage and the final LED load.',
 challenge:'The source of heat and the time of use may differ. The design also needs to account for current flowing back into the conversion circuit.',
 decision:'The proposed design combines a voltage booster, a blocking diode and battery storage. An LED gives the team a visible output to illustrate.',
 nodes:[
 ['Collect','The proposed panel collects heat from the waste stream.','Thermal input'],
 ['Convert','The conversion stage supplies electrical output to the voltage booster.','Conditioned output'],
 ['Store','A blocking diode limits reverse current and the battery stores energy for later use.','Stored charge'],
 ['Load','Closing the switch connects the LED to the storage circuit. This is a design illustration.','LED output']]
},{
 contribution:'I worked with the EXSEL team on a literature review of thermal, chemical and direct recovery methods.',
 challenge:'Cell designs vary, which complicates separation and makes automated disassembly difficult.',
 decision:'We compared the routes by energy demand, separation requirements and what each preserves. The three methods are alternatives.',
 nodes:[
 ['Scope','We reviewed how cell construction and sorting affect the choice of recovery process.','Comparison criteria'],
 ['Routes','We considered smelting, solution-based recovery and direct reconditioning as separate options.','Three alternatives'],
 ['Compare','We compared energy needs, separation complexity and the value of the recovered material.','Trade-offs'],
 ['Findings','The review highlighted inconsistent cell design and limited automation. Extraction was left for a later phase.','Research priorities']]
}
];

function systemFlow(i,heading='h4'){
 const m=engineering[i],p=projects[i];
 const icons=['M4 4h16v16H4zM8 9h8M8 14h5','M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-6 2v4','M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3','M3 4h18v13H3zM9 21h6m-3-4v4M8 10l3 3 5-5'];
 return `<section class="flow" data-index="${i}" aria-label="${p.title} architecture">
 <${heading}>Architecture</${heading}><div class="process">${m.nodes.map(([name],n)=>`<button type="button" aria-pressed="${!n}" data-node="${n}"><span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[n]}"/></svg></span>${name}</button>`).join('')}</div>
 <div class="inspect" aria-live="polite" aria-atomic="true">${nodeInfo(i,0)}</div>
 <button type="button" class="next-node">Next · ${m.nodes[1][0]} <span aria-hidden="true">→</span></button>
 </section>`
}
function nodeInfo(i,n){
 const [name,detail,output]=engineering[i].nodes[n];
 return `<div><b>0${n+1} / 04 &nbsp; ${name}</b><p>${detail}</p><small>${output}</small></div>`
}
document.addEventListener('click',e=>{
 const button=e.target.closest('.flow button');
 if(!button)return;
 const flow=button.closest('.flow'),i=Number(flow.dataset.index);
 const active=Number(flow.querySelector('[aria-pressed=true]').dataset.node);
 const index=button.dataset.node!==undefined?Number(button.dataset.node):(active+1)%4;
 flow.querySelectorAll('[data-node]').forEach((el,n)=>el.setAttribute('aria-pressed',n===index));
 flow.querySelector('.process').style.setProperty('--index',index);
 flow.querySelector('.inspect').innerHTML=nodeInfo(i,index);
 flow.querySelector('.next-node').innerHTML=(index===3?'Restart':'Next')+' · '+engineering[i].nodes[(index+1)%4][0]+' <span aria-hidden="true">→</span>';
});
function caseText(i,heading='h4'){
 const m=engineering[i],p=projects[i];
 const sections=[['My contribution',m.contribution||p.build],['Challenges',m.challenge],['Decisions',m.decision],['Results',p.result+(m.limit?' '+m.limit:'')]];
 return sections.map(([name,body])=>`<${heading}>${name}</${heading}><p>${body}</p>`).join('')
}
