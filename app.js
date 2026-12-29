/* P6 Math Manipulatives: home page, chapter pages and journals.
   To add a chapter: add a line to SITE, then chapters/<id>.css, chapters/<id>.js, journals/<id>.js (HP), journals/original/<id>.js, journals/mp/<id>.js, journals/lp/<id>.js and tasks/<id>.js (rich task).
   In the journals, answers have the class "an" and show when the body has the class "key".
   After any change to the site, change the number after ?v= in index.html (3 places). */
const SITE=[
 {"n": 1, "id": "fractions", "t": "Fractions", "tools": [["share-a-fraction", "Share a fraction"], ["groups-in-whole-numbers", "Groups in whole numbers"], ["groups-in-a-fraction", "Groups in a fraction"], ["fraction-strips", "Fraction strips"], ["turn-the-divisor-over", "Turn the divisor over"], ["word-problems", "Word problems"], ["quick-questions", "Quick questions"]], "journals": ["A Fraction ÷ whole", "B Whole ÷ fraction", "C Fraction ÷ fraction", "D Word problems"], "task": ["No Ribbon Left", "B", "Which piece lengths use up a 3 m ribbon exactly?"]},
 {"n": 2, "id": "ratio", "t": "Ratio", "tools": [["compare-quantities", "Compare quantities"], ["equivalent-ratios", "Equivalent ratios"], ["ratio-table", "Ratio table"], ["missing-numbers", "Missing numbers"], ["join-two-ratios", "Join two ratios"], ["ratio-and-fraction", "Ratio and fraction"], ["length-and-area", "Length and area"], ["word-problems", "Word problems"], ["quick-questions", "Quick questions"]], "journals": ["A Equivalent ratios", "B Joining two ratios", "C Ratio and fraction", "D Word problems"], "task": ["In-Between Drinks", "A", "Mix two drinks. Which new tastes can you make?"]},
 {"n": 3, "id": "percentage", "t": "Percentage", "tools": [["hundred-square", "Hundred square"], ["percentage-of-an-amount", "Percentage of an amount"], ["find-the-whole", "Find the whole"], ["percentage-change", "Percentage change"], ["two-changes-in-a-row", "Two changes in a row"], ["percentage-of-the-remainder", "Percentage of the remainder"], ["word-problems", "Word problems"], ["quick-questions", "Quick questions"]], "journals": ["A Finding the whole", "B Increase and decrease", "C Which whole", "D Word problems"], "task": ["Two Changes, One Price", "B", "A $100 price changes twice and ends at $120. How?"]},
 {"n": 4, "id": "angles", "t": "Angles", "tools": [["angles-on-a-line", "Angles on a line or at a point"], ["vertically-opposite-angles", "Vertically opposite angles"], ["angles-in-a-triangle", "Angles in a triangle"], ["isosceles-triangle", "Isosceles triangle"], ["parallelogram-and-rhombus", "Parallelogram and rhombus"], ["trapezium", "Trapezium"], ["angles-in-polygons", "Angles in polygons"], ["many-step-figures", "Many-step figures"], ["quick-questions", "Quick questions"]], "journals": ["A Lines and triangles", "B 4-sided figures", "C Many-step figures", "D Polygons and proof"], "task": ["One Cut", "A", "Cut a triangle into two isosceles triangles with one line."]},
 {"n": 5, "id": "circles", "t": "Circles", "tools": [["parts-of-a-circle", "Parts of a circle"], ["roll-the-circle", "Roll the circle"], ["circumference", "Circumference"], ["estimate-the-area", "Estimate the area"], ["cut-and-rearrange", "Cut and rearrange"], ["area-of-a-circle", "Area of a circle"], ["semicircle-and-quarter-circle", "Semicircle and quarter circle"], ["change-the-radius", "Change the radius"], ["composite-figures", "Composite figures"], ["quick-questions", "Quick questions"]], "journals": ["A Circumference", "B Area of a circle", "C Fractions of a circle", "D Composite figures"], "task": ["Quarter-Circle Tiles", "D", "Turn four tiles. Which perimeters can you make?"]},
 {"n": 6, "id": "volume", "t": "Volume", "tools": [["build-with-cubes", "Build with 1-cm cubes"], ["find-an-edge", "Find an edge"], ["edge-of-a-cube", "Edge of a cube"], ["edge-from-a-face", "Edge from a face"], ["area-of-a-face", "Area of a face"], ["water-in-a-tank", "Water in a tank"], ["change-the-edges", "Change the edges"], ["pack-the-box", "Pack the box"], ["word-problems", "Word problems"], ["quick-questions", "Quick questions"]], "journals": ["A Finding an edge", "B Cube and square roots", "C Area of one face", "D Water in tanks"], "task": ["One Block, Three Ways", "D", "Put the same block in water in three ways. What happens?"]},
 {"n": 7, "id": "average", "t": "Average", "tools": [["even-out-the-cubes", "Even out the cubes"], ["even-out-the-water", "Even out the water"], ["find-the-average", "Find the average"], ["average-from-a-graph", "Average from a graph"], ["numbers-in-a-pattern", "Numbers in a pattern"], ["total-average-and-number", "Total, average and number"], ["one-joins-or-leaves", "One joins or leaves"], ["two-groups", "Two groups"], ["word-problems", "Word problems"], ["quick-questions", "Quick questions"]], "journals": ["A What average means", "B Total, average and number", "C One joins or leaves", "D Two groups"], "task": ["Keep It Whole", "C", "Add one card at a time. Keep the average a whole number."]},
 {"n": 8, "id": "algebra", "t": "Algebra", "tools": [["what-is-in-the-box", "What is in the box?"], ["words-to-expressions", "Words to expressions"], ["simplify-with-tiles", "Simplify with tiles"], ["find-the-value", "Find the value"], ["balance-the-equation", "Balance the equation"], ["solve-with-a-bar-model", "Solve with a bar model"], ["cash-register", "Cash register"], ["magic-square", "Magic square"], ["word-problems", "Word problems"], ["quick-questions", "Quick questions"]], "journals": ["A Write expressions", "B Simplify", "C Find the value", "D Solve equations"], "task": ["Paths Around Ponds", "B", "How many slabs go around a row of ponds?"]}
];
const CHAPTERS={},JOURNALS={},JOURNALS1={},JOURNALS2={},JOURNALS3={},TASKS={};
const SETS=[['','HP'],['2','MP'],['3','LP']],OLD=['1','Original']; /* OLD: the first journals, reached from a link under the list */
const $id=i=>document.getElementById(i),view=$id('view');
const PANEL=`<main id="stage" aria-live="polite"></main>
<aside id="panel" aria-label="Settings">
 <div class="ph"><b>Settings</b><button class="icon" id="hidePanel" aria-label="Hide settings" title="Hide settings">⟩</button></div>
 <div class="grid2"><a class="btn ghost" id="goHome" href="#chapters">All chapters</a><a class="btn ghost" id="goJournal">Journals</a></div>
 <div class="menu">
  <label class="f"><span>Chapter</span><select id="chap"></select></label>
  <label class="f"><span>Manipulative</span><select id="tool"></select></label>
 </div>
 <div id="pane"></div>
 <div class="sh">Steps</div>
 <div class="grid2"><button class="btn ghost" data-act="back">Back</button><button class="btn" data-act="next">Next step</button></div>
 <div class="grid2"><button class="btn ghost" id="toEnd">Show answer</button><button class="btn ghost" id="toStart">Start again</button></div>
 <label class="chk" title="Tap “?” to reveal"><input type="checkbox" id="oBlank"> Blanks in the steps (tap “?”)</label>
 <div class="f"><span>Animation</span><div class="seg2" id="spd"><button data-v="slow">Slow</button><button data-v="normal">Normal</button><button data-v="off">Off</button></div></div>
 <div class="pf"><p class="tip" title="After the last step, → opens the next activity.">Keys: → or Space for next, ← for back</p></div>
</aside>
<div id="edge"><button id="fs" aria-label="Full screen"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/></svg><span>Full screen</span></button><button id="openTab" aria-label="Show settings">Settings ⟨</button></div>`;

/* settings bar: use the largest size that fits on the screen; the full screen button is outside the bar */
function fitPanel(signal){
 const p=document.getElementById('panel'),fs=document.getElementById('fs');if(!p)return;
 let top=document;try{if(parent.document&&parent.document.documentElement)top=parent.document}catch(e){}
 const label=()=>{const t=top.fullscreenElement?'Exit full screen':'Full screen';fs.querySelector('span').textContent=t;fs.setAttribute('aria-label',t);fs.title=t};
 fs.hidden=!top.fullscreenEnabled;top.addEventListener('fullscreenchange',label,signal?{signal}:undefined);label();
 let n=0;
 const fit=()=>{n=0;if(!p.clientHeight)return;
  p.querySelectorAll('.f').forEach(f=>{const s=f.querySelector(':scope>.seg,:scope>.seg2');f.classList.toggle('up',!!s&&[...s.children].some(b=>b.textContent.length*6.4>168/s.children.length-8))});
  p.querySelectorAll('.chk').forEach(c=>{const o=[c.previousElementSibling,c.nextElementSibling].find(x=>x&&x.matches('.chk'));c.classList.toggle('half',!!o&&c.textContent.trim().length<20&&o.textContent.trim().length<20)});
  const fits=()=>p.scrollHeight<=p.clientHeight;delete p.dataset.l;
  for(let d=0;d<5;d++){p.dataset.d=d;if(fits())break}
  if(p.querySelector('textarea')&&fits()){for(let l=1;l<5;l++){p.dataset.l=l;if(fits())return}delete p.dataset.l}};
 const ask=()=>{n=n||requestAnimationFrame(fit)};
 new MutationObserver(ask).observe(p,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['style','hidden']});
 new ResizeObserver(ask).observe(p);fit();document.fonts&&document.fonts.ready.then(ask);
}

/* The address after # says what to show: #home, #chapters, #tour, #start and #guide (parts of the home page), #journals, #journals-mp, #circles-menu, #circles, #circles-area-of-a-circle, #circles-journal-b, #circles-journal2-b (MP), #circles-journal3-b (LP), #tasks, #circles-task */
function route(){
 let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}
 const c=SITE.find(c=>h===c.id||h.startsWith(c.id+'-'));
 if(!c){
  const x=[...SETS,OLD].find(x=>h==='journals-'+x[1].toLowerCase()),p=SITE.find(c=>h==='home-'+c.id);
  if(x)level=x;
  return h==='journals'||x?{v:'journals'}:h==='tasks'?{v:'tasks'}:p?{v:'menu',c:p}:{v:'home',at:/^(chapters|tour|start|guide)$/.test(h)?h:''};
 }
 const rest=h.slice(c.id.length+1)
 ,j=/^journal([123])?(?:-([a-d]))?$/.exec(rest);
 if(rest==='menu'||rest==='task')return{v:rest,c};
 return j?{v:'journal',c,s:j[1]||'',l:j[2]||''}:{v:'chapter',c,tool:rest};
}
/* every file is asked for with the version of app.js in index.html, so a browser cannot mix old and new files */
const V=(document.currentScript.src.split('?')[1]||'');
const ver=f=>V?f+'?'+V:f;
const loaded={};
const addScript=src=>loaded[src]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=ver(src);s.onload=ok;s.onerror=()=>{delete loaded[src];s.remove();no(new Error(src))};document.body.append(s)});
/* one style sheet at a time, swapped only when the new one has arrived */
let sheet=$id('sheet');
const addSheet=href=>new Promise((ok,no)=>{const l=document.createElement('link');l.rel='stylesheet';l.href=ver(href);l.media='not all';l.onload=()=>ok(l);l.onerror=()=>{l.remove();no(new Error(href))};document.head.append(l)});
const useSheet=l=>{l.media='all';sheet.remove();sheet=l};

let answers=false; /* stays on from one journal to the next */
let was='',now='',ticket=0,ctl=new AbortController();
async function show(){
 const r=route(),key=r.v+(r.c?r.c.n:'')+(r.s?'s'+r.s:'');
 if(key===now){if(r.v==='journal')drawJournal(r);if(r.v==='journals')drawHome(r);if(r.v==='home'&&!r.at)scrollTo(0,0);return}
 const t=++ticket;let l;
 try{
  const files=/^(home|menu|journals|tasks)$/.test(r.v)?['home.css']:r.v==='task'?['journal.css',`tasks/${r.c.id}.js`]:r.v==='journal'?['journal.css',`journals/${{1:'original/',2:'mp/',3:'lp/'}[r.s]||''}${r.c.id}.js`]:[`chapters/${r.c.id}.css`,`chapters/${r.c.id}.js`];
  [l]=await Promise.all([addSheet(files[0]),files[1]&&addScript(files[1])]);
 }catch(e){if(t===ticket)$id('note').textContent='This part did not load. Check the internet connection and reload the page.';return}
 if(t!==ticket){l.remove();return}
 ctl.abort();ctl=new AbortController();now=key;$id('note').textContent='';
 if(r.v!=='journal'&&r.v!=='task'||r.v==='task'&&was!=='task'||r.v==='journal'&&was==='task')answers=false;was=r.v;
 document.body.className=r.v;document.body.classList.toggle('key',answers);useSheet(l);scrollTo(0,0);
 document.title=(r.c?r.c.t+(r.v==='journal'?' journals':r.v==='task'?' rich task':'')+' · ':r.v==='tasks'?'Rich tasks · ':r.v==='journals'?'Journals · ':'')+'P6 Math Manipulatives';
 if(r.v==='journal')openJournal(r);
 else if(r.v==='task')openTask(r);
 else if(r.v==='chapter')openChapter(r.c);
 else drawHome(r);
}
function openChapter(c){
 view.innerHTML=PANEL;$id('goJournal').href=`#${c.id}-journal`;
 const signal=ctl.signal;
 CHAPTERS[c.n]({
  chapters:SITE,
  tool:()=>{const r=route();return r.v==='chapter'&&r.c===c?r.tool:''},
  setTool:t=>{location.hash=`${c.id}-${t}`},
  /* what comes after the activity on the screen: {href, label} */
  next:t=>{const i=c.tools.findIndex(([s])=>s===t)+1,d=SITE[SITE.indexOf(c)+1];
   return i<c.tools.length?{href:`#${c.id}-${c.tools[i][0]}`,label:c.tools[i][1]}:d?{href:`#${d.id}-${d.tools[0][0]}`,label:`Chapter ${d.n}, ${d.t}`}:null},
  open:n=>{location.hash=SITE.find(x=>x.n===n).id},
  on:(target,type,fn)=>target.addEventListener(type,fn,{signal}), /* removed when the chapter closes */
 });
 fitPanel(signal);
 if(!route().tool)location.replace(`#${c.id}-${$id('tool').value}`); /* so the Back button returns here */
}
/* The home page, the menu of one chapter and the list of journals */
const pic=c=>`<div class="pic" data-c="${c.id}" aria-hidden="true">${$id('pics').content.querySelector(`[data-c="${c.id}"]`).innerHTML}</div>`;
const site=(on,body)=>`<header class="site"><div class="wrap"><a class="brand" href="#home"><img src="icons/icon-192.png" alt="" width="40" height="40">P6 Math</a>
 <nav aria-label="Main">${[['chapters','Chapters'],['journals','Journals'],['tasks','Rich tasks'],['guide','Guide']].map(([h,t])=>`<a href="#${h}"${h===on?' aria-current="page"':''}>${t}</a>`).join('')}</nav><a class="b1" href="#chapters">Choose a chapter</a></div></header>${body}
 <footer><div class="wrap"><span>© 2027 Jasper Ang · P6 Math Manipulatives</span><a href="https://redswastikaschool.github.io/ClassNest/">ClassNest, the classroom app</a></div></footer>`;
const page=(on,body)=>site(on,`<main class="sub"><div class="wrap">${body}</div></main>`);
const cards=()=>`<ul class="cards">${SITE.map(c=>`<li><a href="#${c.id}-menu">${pic(c)}<small>Chapter ${c.n}</small><strong>${c.t}</strong></a></li>`).join('')}</ul>`;
const head=(e,h,t)=>`<div class="sh"><span class="eyebrow">${e}</span><h2>${h}</h2><p>${t}</p></div>`;
/* pictures in shots/ are photographs of this site */
const TOUR=[['🧩','Manipulatives','circles','Cut, drag and shade figures on the board. Move one step at a time, with random numbers or your own.','The Cut and rearrange activity: a circle cut into equal parts'],
 ['💡','Steps and answers','algebra','Press Next step to build the solution with your class. Hide parts of it as blanks, then tap to show them.','The Balance the equation activity with its steps'],
 ['📝','Journals','journal','Printable pages for HP, MP and LP. Show the answers on the screen, or print them as an answer key.','An MP Ratio journal with the answers showing'],
 ['🔎','Rich tasks','task','One open task for each chapter that every pupil can start, with teacher notes.','The Quarter-Circle Tiles rich task']];
const ASK=[['How do I use an activity in class?','<p>Choose a chapter, then a manipulative. Press <b>Next step</b> to go through it. You can also use the → and ← keys. The settings on the right change the numbers.</p><p>Press <b>Full screen</b> for the projector, or hide the settings to give the figure more room.</p>'],
 ['How do I use my own numbers?','<p>Type them in the settings and press <b>Show these numbers</b>. Many activities also have <b>Random numbers</b>.</p>'],
 ['Which journal set should I choose?','<p><b>HP</b> has worked examples and harder guided steps, then challenge pages. <b>MP</b> has worked examples and guided steps, then practice. <b>LP</b> has a warm-up, small steps and examples done for you.</p><p>All three sets cover the same lessons, so you can use them together in one class.</p>'],
 ['How do I print or save a journal?','<p>Open the journal and choose one journal or <b>All 4 journals</b>.</p><p>On an iPad, tap <b>Print or save</b>, then <b>Print</b> or <b>Save to Files</b>. On a computer, press <b>Print</b> or <b>Export PDF</b>.</p>'],
 ['Where are the answers?','<p>Press <b>Show answers</b> in a journal, or <b>Show teacher notes</b> in a rich task. If you print while they are showing, you get the answer key. Pupils who open this site can use these buttons too.</p>'],
 ['Can I use it on my iPad or phone?','<p>Yes. On an iPad or iPhone, open this page in Safari, tap <b>Share</b>, then <b>Add to Home Screen</b> to open it like an app.</p>'],
 ['Something looks old or does not load. What should I try?','<p>Reload the page once. If you use the Home Screen icon, close the app fully and open it again. The site needs an internet connection.</p>']];
const skip={get:()=>{try{return localStorage.getItem('p6-skip-intro')==='1'}catch(e){return false}},set:on=>{try{on?localStorage.setItem('p6-skip-intro','1'):localStorage.removeItem('p6-skip-intro')}catch(e){}}};
const landing=()=>site('home',`<main>
<div class="hero"><div class="wrap"><div>
 <span class="pill"><b>PRIMARY 6</b> Built for Singapore classrooms</span>
 <h1>P6 maths your class <em>can see and move.</em></h1>
 <p class="lead">Digital manipulatives for the board, journals for every ability, and a rich task for each chapter. Pick a chapter and start teaching.</p>
 <div class="cta"><a class="b1" href="#chapters">Choose a chapter</a><a class="b2" href="#tour">Take the tour</a></div>
 <p class="fine">Nothing to install and no sign-in. It works on school laptops, iPads and phones.</p>
 <label class="skip"><input type="checkbox" id="skip"${skip.get()?' checked':''}> Go straight to the chapters next time</label>
</div><div class="shots">
 <div class="laptop"><div aria-hidden="true"><i></i><i></i><i></i></div><img src="${ver('shots/average.jpg')}" width="1400" height="875" alt="The Even out the cubes activity: four towers of coloured cubes"></div>
 <div class="phone"><img src="${ver('shots/phone.jpg')}" width="520" height="960" alt="An activity on a phone"></div>
</div></div></div>
<div class="strip"><div class="wrap">
 <div><span style="background:#e6fbf8">🧩</span>${SITE.reduce((n,c)=>n+c.tools.length,0)} manipulatives for the board</div>
 <div><span style="background:#f1ebff">📝</span>Journals for HP, MP and LP</div>
 <div><span style="background:#fff5d6">💡</span>Answers when you want them</div>
 <div><span style="background:#ffe8f1">📱</span>Laptop, iPad and phone</div>
</div></div>
<section id="chapters"><div class="wrap">${head('Chapters','What are you teaching today?','Eight chapters, each with activities for the board.')}${cards()}</div></section>
<section id="tour" class="white"><div class="wrap">${head('Tour','See it in action','From the board to the worksheet.')}
 <div class="tour"><div class="ttabs" role="tablist" aria-label="Tour">${TOUR.map((t,i)=>`<button class="ttab" role="tab" id="tt${i}" aria-controls="tp" aria-selected="${!i}" tabindex="${i?-1:0}"><b><span aria-hidden="true">${t[0]}</span>${t[1]}</b><p>${t[3]}</p></button>`).join('')}</div>
 <div class="tview" role="tabpanel" id="tp" aria-labelledby="tt0"><img id="ti" src="${ver(`shots/${TOUR[0][2]}.jpg`)}" width="1400" height="875" alt="${TOUR[0][4]}"></div></div></div></section>
<section><div class="wrap">${head('Journals','One lesson, three levels','The same ideas for every pupil, with the right amount of help.')}
 <div class="three">${[['HP','#fff5d6','Worked examples and harder guided steps, then challenge pages.'],['MP','#e6fbf8','Worked examples and guided steps, then practice.'],['LP','#f1ebff','A warm-up and small steps, with examples done for you.']].map(([n,c,t])=>`<a class="feat" href="#journals-${n.toLowerCase()}"><div class="ic" style="background:${c}">${n}</div><h3>${n} journals</h3><p>${t}</p><span>See the ${n} journals</span></a>`).join('')}</div></div></section>
<section id="start" class="white"><div class="wrap">${head('Get started','Ready in a minute','No accounts and no set-up.')}
 <div class="steps"><div class="step"><h3>Choose a chapter</h3><p>Pick the chapter and the activity for your lesson.</p></div><div class="step"><h3>Teach on the board</h3><p>Go one step at a time and let pupils drag, cut and shade.</p></div><div class="step"><h3>Give out the journals</h3><p>Print the HP, MP or LP pages that go with the lesson.</p></div><div class="step"><h3>Go deeper</h3><p>End the chapter with its rich task.</p></div></div></div></section>
<section id="guide"><div class="wrap">${head('How-to guide','Quick answers','The most common questions from teachers.')}<div class="guide">${ASK.map(([q,a],i)=>`<details${i?'':' open'}><summary>${q}</summary><div>${a}</div></details>`).join('')}</div></div></section>
<div class="final" style="padding-top:0"><div class="wrap"><div class="band"><h2>Ready for your next lesson?</h2><p>Pick a chapter and put it on the board.</p><a class="b1" href="#chapters">Choose a chapter</a></div></div></div></main>`);
function openLanding(at){
 view.innerHTML=landing();$id('skip').addEventListener('change',e=>skip.set(e.target.checked));
 const tabs=[...view.querySelectorAll('.ttab')],pick=i=>{tabs.forEach((t,n)=>{t.setAttribute('aria-selected',n===i);t.tabIndex=n===i?0:-1});$id('ti').src=ver(`shots/${TOUR[i][2]}.jpg`);$id('ti').alt=TOUR[i][4];$id('tp').setAttribute('aria-labelledby','tt'+i)};
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>pick(i));t.addEventListener('keydown',e=>{const d=/ArrowDown|ArrowRight/.test(e.key)?1:/ArrowUp|ArrowLeft/.test(e.key)?-1:0;if(d){e.preventDefault();const n=(i+d+tabs.length)%tabs.length;pick(n);tabs[n].focus()}})});
 if(at)$id(at).scrollIntoView({behavior:'instant'});
}
let level=SETS[0]; /* the set that was chosen last in the list of journals */
const ABOUT={HP:'Worked examples and harder guided steps, then challenge pages.',Original:'The first set, with open exploration and a challenge page.',MP:'Worked examples and guided steps, then practice.',LP:'A warm-up and small steps, with examples done for you.'};
function drawHome(r){
 if(r.v==='home')return openLanding(r.at);
 view.innerHTML=r.v==='menu'?page('chapters',`<a class="back" href="#chapters">‹ All chapters</a>
  <div class="title"><div><h1>${r.c.t}</h1><p>Chapter ${r.c.n}</p></div><div class="go"><a class="b2" href="#${r.c.id}-task">Rich task</a><a class="b1" href="#journals">Journals to print</a></div></div>
  <div class="detail">${pic(r.c)}<ul class="list">${r.c.tools.map(([s,l])=>`<li><a href="#${r.c.id}-${s}">${l}</a></li>`).join('')}</ul></div>`)
 :r.v==='journals'?page('journals',`<div class="title"><div><h1>Journals to print</h1><p>${level[1]}: ${ABOUT[level[1]]}</p></div>
  <div class="sets" role="group" aria-label="Journal set">${SETS.map(x=>`<a href="#journals-${x[1].toLowerCase()}"${x===level?' aria-current="true"':''}>${x[1]}</a>`).join('')}</div></div>
  <table><thead><tr><th scope="col">Chapter</th>${['A','B','C','D'].map(l=>`<th scope="col">Journal ${l}</th>`).join('')}</tr></thead>
  <tbody>${SITE.map(c=>`<tr><th scope="row">${c.n}. ${c.t}</th>${c.journals.map(j=>`<td><a href="#${c.id}-journal${level[0]}-${j[0].toLowerCase()}"><b>${j[0]}</b>${j.slice(2)}</a></td>`).join('')}</tr>`).join('')}</tbody></table>${level===OLD?'':'<p class="old"><a href="#journals-original">Original journals</a></p>'}`)
 :r.v==='tasks'?page('tasks',`<div class="title"><div><h1>Rich tasks</h1><p>One open task for each chapter, for HP, MP and LP. Two pages to print, with teacher notes.</p></div></div>
  <ul class="cards tlist">${SITE.map(c=>`<li><a href="#${c.id}-task">${pic(c)}<small>${c.n}. ${c.t}</small><strong>${c.task[0]}</strong><p>${c.task[2]}</p><em>Use after Journal ${c.task[1]}</em></a></li>`).join('')}</ul>`)
 :'';
}
/* Printing uses the ready-made PDFs in pdf/, and the page itself never changes to a PDF, because the Home Screen app has no Back button.
   iPad, iPhone, Android: one button opens the share menu (Print, Save to Files). Computers: Print opens the print window, Export downloads.
   "Open in new tab" is left out of the Home Screen app, where a new tab would replace the page. */
const apple=/apple/i.test(navigator.vendor),tablet=apple&&navigator.maxTouchPoints>0||/android/i.test(navigator.userAgent);
const installed=!!navigator.standalone||matchMedia('(display-mode: standalone)').matches;
let allFour=false,doc=null;
const paperBar=pick=>`<span class="pr">${pick?'<select id="pw" aria-label="What to print"><option value=""></option><option value="all">All 4 journals</option></select>':''}
 <button class="b go" id="pp">${tablet?'Print or save':'Print'}</button>${tablet?'':'<a class="b" id="px">Export PDF</a>'}${tablet&&installed?'':'<a class="b" id="po" target="_blank" rel="noopener">Open in new tab</a>'}</span><span id="pm" role="status"></span>`;
const say=t=>{const m=$id('pm');if(m)m.innerHTML=t};
/* the PDF that matches what is on the screen */
function paper(r){
 if(!$id('pp')||r.v!=='journal'&&r.v!=='task')return;
 const l=(r.l||'a'),set={1:'original',2:'mp',3:'lp'}[r.s]||'hp',end=answers?'-answers':'';
 if($id('pw')){$id('pw').options[0].textContent='Journal '+l.toUpperCase();$id('pw').value=allFour?'all':''}
 const f=r.v==='task'?r.c.id+'-task':`${r.c.id}-${set}-${allFour?'all':l}`,url=`pdf/${f}${end}.pdf?${V}`;
 const name=`P6 ${r.c.t} ${r.v==='task'?'Rich task':(set==='original'?'Original':set.toUpperCase())+(allFour?' Journals A to D':' Journal '+l.toUpperCase())}${answers?' answers':''}.pdf`;
 say('');if($id('po'))$id('po').href=url;if($id('px')){$id('px').href=url;$id('px').download=name}
 if(doc&&doc.url===url)return;
 doc={url,name};if(tablet)load(doc).catch(()=>{});
}
/* fetched before the tap, so that the share menu opens at once */
const load=d=>d.get=d.get||fetch(d.url).then(x=>{if(!x.ok)throw Error(x.status);return x.blob()}).then(b=>d.file=new File([b],d.name,{type:'application/pdf'})).catch(e=>{d.get=null;throw e});
function paperOn(){
 if($id('pw'))$id('pw').addEventListener('change',e=>{allFour=e.target.value==='all';paper(route())});
 $id('pp').addEventListener('click',()=>tablet?share(doc):printPdf(doc));
}
async function share(d){
 const other=installed?'Please open this site in Safari to print.':`<a href="${d.url}" target="_blank" rel="noopener">Open the PDF in a new tab</a>`;
 try{
  if(!d.file){say('Getting the PDF…');await load(d);say('')}
  if(!navigator.canShare||!navigator.canShare({files:[d.file]})){say(other);return}
  await navigator.share({files:[d.file]});
 }catch(e){
  if(e.name==='AbortError')return;
  say(e.name==='NotAllowedError'&&d.file?'Ready. Tap the button again.':d.file?other:'The PDF did not load. Check the internet connection and tap again.');
 }
}
function printPdf(d){
 if(framed||apple){open(d.url,'_blank','noopener');return}
 document.querySelectorAll('.pf').forEach(f=>f.remove());
 const f=document.createElement('iframe');f.className='pf';f.title='PDF to print';f.src=d.url;
 f.onload=()=>setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){say(`<a href="${d.url}" target="_blank" rel="noopener">Open the PDF in a new tab</a>`)}},300);
 document.body.append(f);
}
if(/apple/i.test(navigator.vendor))document.documentElement.classList.add('apple'); /* Safari and iPad: see the print rules in journal.css */
const framed=(()=>{try{return self!==top}catch(e){return true}})();
function openJournal(r){
 const jn='journal'+r.s;
 view.innerHTML=`<header class="bar"><a class="b" href="#journals">All journals</a><a class="b" href="#${r.c.id}-menu">Manipulatives</a>
 <label>Chapter <select id="jc">${SITE.map(c=>`<option value="${c.id}"${c===r.c?' selected':''}>${c.n}: ${c.t}</option>`).join('')}</select></label>
 <span class="sets" role="group" aria-label="Journal set">${SETS.map(([s,t])=>`<a class="b" data-s="${s}" href="#${r.c.id}-journal${s}-${r.l||'a'}"${s===r.s?' aria-current="true"':''}>${t}</a>`).join('')}</span>
 <nav aria-label="Journals">${r.c.journals.map(j=>`<a class="b" data-l="${j[0].toLowerCase()}" href="#${r.c.id}-${jn}-${j[0].toLowerCase()}">${j}</a>`).join('')}</nav>
 <button class="b" id="key"></button>
 ${paperBar(true)}</header><main id="sheets"></main>`;
 $id('jc').addEventListener('change',e=>{location.hash=e.target.value+'-'+jn});
 const key=$id('key'),draw=()=>{document.body.classList.toggle('key',answers);key.setAttribute('aria-pressed',answers);key.textContent=answers?'Hide answers':'Show answers';paper(route())};
 paperOn();key.addEventListener('click',()=>{answers=!answers;draw()});draw();
 drawJournal(r);
}
/* a rich task: two pages for pupils; the answers and the page of teacher notes show together */
function openTask(r){
 view.innerHTML=`<header class="bar"><a class="b" href="#tasks">All rich tasks</a><a class="b" href="#${r.c.id}-menu">Manipulatives</a>
 <label>Chapter <select id="jc">${SITE.map(c=>`<option value="${c.id}"${c===r.c?' selected':''}>${c.n}: ${c.t}</option>`).join('')}</select></label>
 <button class="b" id="key"></button>${paperBar(false)}</header><main id="sheets"></main>`;
 $id('jc').addEventListener('change',e=>{location.hash=e.target.value+'-task'});
 const key=$id('key'),draw=()=>{document.body.classList.toggle('key',answers);key.setAttribute('aria-pressed',answers);key.textContent=answers?'Hide teacher notes':'Show teacher notes';paper(r);
  $id('sheets').innerHTML=TASKS[r.c.n].slice(0,answers?3:2).map(p=>`<section class="sheet"><div>${p}</div></section>`).join('')};
 paperOn();key.addEventListener('click',()=>{answers=!answers;draw()});draw();
}
const put=(c,l,s)=>{$id('sheets').innerHTML=({1:JOURNALS1,2:JOURNALS2,3:JOURNALS3}[s]||JOURNALS)[c.n].filter(j=>!l||j.name[0].toLowerCase()===l).flatMap(j=>j.pages).map(p=>`<section class="sheet"><div>${p}</div></section>`).join('')};
function drawJournal(r){
 if(r.v!=='journal'||!$id('sheets'))return;
 const l=r.l||'a';put(r.c,l,r.s);scrollTo(0,0);
 document.querySelectorAll('.bar nav a').forEach(a=>a.dataset.l===l?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.querySelectorAll('.sets a').forEach(a=>{a.href=`#${r.c.id}-journal${a.dataset.s}-${l}`});
 paper(r);
}
if(!location.hash&&skip.get())history.replaceState(null,'','#chapters'); /* the tick box on the home page */
addEventListener('hashchange',show);
show();
