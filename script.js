/* ===== EDIT YOUR CONTENT HERE ===== */
const CONFIG={
 email:"parsekarshravani@gmail.com",          // TODO: replace with your real email
 github:"https://github.com/parsekarshravani-droid",                // e.g. "https://github.com/parsekarshravani-droid"
 linkedin:"https://www.linkedin.com/in/parsekarshravani/",         // e.g. "https://www.linkedin.com/in/parsekarshravani/"
 facts:[["7","featured projects"],["6","skill areas"],["2025–26","Joint Secretary"]],
 timeline:[
  ["Foundations","Programming in Python, Java and C++, and the fundamentals of computer engineering."],
  ["Web development","Frontend with HTML, CSS, JavaScript and React; backend with Flask, Spring Boot and Express."],
  ["AI & machine learning","Exploring NLP, computer vision and agentic AI with scikit-learn, face-api.js and Google ADK."],
  ["Now","Combining all of it into full-stack projects that solve real problems."]],
 skills:{
  "Programming":["Python","Java","C++"],"Frontend":["HTML","CSS","JavaScript","React","Tailwind CSS"],"Backend":["Flask","Spring Boot","Node.js & Express"],
  "Databases":["MySQL","PostgreSQL","Supabase","MongoDB"],"AI / ML":["scikit-learn","NLP","Computer vision","TF-IDF","Agentic AI (Google ADK)","Gemini",
  "Logistic Regression",
  "Kaggle Dataset (ISOT)"],"Tools":["Figma","Git","GitHub","VS Code","Node.js","npm","Netlify","Cloudinary","Render"]},
 experience:[ // docs: [label, url]. Empty url = button hidden until you add the link.
  {org:"Ascent Labs",role:"Web Development & Designing Intern",date:"Nov 2026",
   docs:[["Offer letter","https://drive.google.com/file/d/1RpL9Xvv0ziZpCUfq49LkCWCW7dOEBO06/view?usp=sharing"],["Certificate","https://drive.google.com/file/d/1M42wcRqZ8J37-c7EFwl3zrYnuiMj_3W3/view?usp=sharing"]]},
  {org:"Thiranex",role:"Full Stack Development Intern",date:"Nov 2026",
   docs:[["Offer letter","https://drive.google.com/file/d/1P2HTaQ5znunRdOWVFjMfQlsaWHM5nO0R/view?usp=sharing"],["Certificate","https://drive.google.com/file/d/1vtO4y8VJX0bb3m3Dz-61eL0gfGGhCgjD/view?usp=sharing"],["Letter of recommendation","https://drive.google.com/file/d/1pUxPvYty3wHxEVOCTeJatgzUK5cZsb4c/view?usp=sharing"]]}],
 certs:[
  {title:"Complete Figma Course: Web & Mobile Projects from Scratch",tag:"Design",
   course:"https://www.udemy.com/course/figma-practical-design/",cert:"https://www.udemy.com/certificate/UC-cc428fd3-5846-4cc0-82af-4cfe9b08fba5/"},
  {title:"Java Bootcamp: Learn Java with 100+ Java Projects",tag:"Programming",
   course:"https://www.udemy.com/course/the-complete-java-development-bootcamp/",cert:"https://www.udemy.com/certificate/UC-692d9f1e-d25d-424d-b082-e0be4d089b49/"},
  {title:"AI-Agents: Automation & Business with LangChain & LLM Apps",tag:"AI",
   course:"https://www.udemy.com/course/ai-agents-automation-business-with-langchain-llm-apps/",cert:"https://www.udemy.com/certificate/UC-71077aee-eb32-4a3b-84a5-d30861acd412/"}],
 projects:[ // Leave live/source empty until you have real links; buttons show as unavailable.
  {key:"A",title:"SpendWise AI",sub:"Personal expense analyzer",
   desc:"A finance dashboard that helps users manage expenses, analyze spending patterns, track budgets, and explore AI-powered financial insights.",
   tech:["Python","Flask","HTML","CSS","JavaScript","PostgreSQL (Supabase)","Vite","React.js"],live:"https://spenvise.netlify.app/",source:"https://github.com/parsekarshravani-droid/spendwise"},
  {key:"B",title:"AI Driver Monitoring System",sub:"Computer vision for road safety",
   desc:"A computer vision project designed to monitor driver attention and detect potential signs of drowsiness.",
   tech:["JavaScript","face-api.js","HTML","CSS","Vite","Node.js & npm","React"],live:"https://driver-monitor.netlify.app/",source:"https://github.com/parsekarshravani-droid/driver-monitor"},
  {key:"C",title:"Fake News Detection",sub:"NLP text classifier",
   desc:"A machine learning application that classifies news text using natural language processing and displays prediction confidence.",
   tech:["Python","Flask","scikit-learn","TF-IDF","React.js","Vite","Kaggle Fake and Real News Dataset (ISOT)"],live:"https://fake-news-detectorz.netlify.app/",source:"https://github.com/parsekarshravani-droid/fake-news-detector",dataset: "https://www.kaggle.com/datasets/clmentbisaillon/fake-and-real-news-dataset"},
  {key:"D",title:"Campus Cart",sub:"A Smart Marketplace Built for College Students",
   desc:"A full-stack, college-exclusive marketplace where students buy and sell textbooks, laptops, bicycles and hostel essentials. Includes search and filters, wishlists, private buyer–seller messaging, a seller dashboard and an admin moderation console.",
   tech:["React","Vite","Node.js","Express","MongoDB","JWT Auth","Cloudinary","REST API"],live:"https://campus-cartz.netlify.app/",source:"https://github.com/parsekarshravani-droid/campus-cart"},
  {key:"E",title:"BlogSphere",sub:"Full-stack blogging platform",
   desc:"An editorial blogging platform where writers register, draft and publish articles in a rich text editor, then discuss them through threaded comments. Includes likes, bookmarks, search and category filters, author dashboards and a light/dark theme.",
   tech:["React","Vite","Tailwind CSS","Tiptap","Node.js","Express","MongoDB","JWT Auth","Cloudinary"],live:"https://blogspherez.netlify.app/",source:"https://github.com/parsekarshravani-droid/BlogSphere"},
  {key:"F",title:"TaskFlow",sub:"Task management workspace",
   desc:"A task workspace with list, drag-and-drop Kanban and calendar views, plus live productivity analytics, colour-coded categories and in-app reminders. Each user's data is isolated and sessions use secure HTTP-only cookies.",
   tech:["React","Vite","Node.js","Express","MongoDB","JWT Auth","Recharts","dnd-kit"],live:"https://taskflow-shravani.onrender.com/",source:"https://github.com/parsekarshravani-droid/TaskFlow"},
  {key:"H",title:"CareerPilot AI",sub:"AI career & placement assistant",
   desc:"A multi-agent career platform for students and early-career job seekers. It analyses resumes, matches them to job descriptions with explainable scores, builds weekly skill-gap roadmaps, runs scored mock interviews and tracks applications on a Kanban board. The AI writes the language; deterministic Python decides every score.",
   tech:["Python","Flask","Google ADK","Gemini","PostgreSQL","React","Vite","Tailwind CSS","Pydantic"],live:"https://careerpilotz-ai.netlify.app/",source:"https://github.com/parsekarshravani-droid/CareerPilot-AI"}]
};
/* ================================== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mock={
 H:`<div class="mockup mH"><div class="cp-ring"><b>86%</b></div><div class="cp-bars"><span>Skill match</span><i style="--w:86%"></i><span>Role fit</span><i style="--w:72%"></i><span>Resume score</span><i style="--w:91%"></i></div></div>`,
 E:`<div class="mockup mE"><div class="bs-page"><small>FEATURED STORY</small><b>The quiet craft of good typography</b><i></i><i style="width:78%"></i><div class="bs-row"><span>♥ 128</span><span>💬 14</span></div></div></div>`,
 F:`<div class="mockup mF"><div class="tf-cols"><div><small>To Do</small><i style="--c:#e8806c"></i><i style="--c:#e3a92f"></i></div><div><small>In Progress</small><i style="--c:#8a93e0"></i></div><div><small>Done</small><i style="--c:#5fbf7a"></i><i style="--c:#8a93e0"></i></div></div></div>`,
 D:`<div class="mockup mD"><div class="mk-top"><b>Campus Cart</b><span>Buy smart. Sell easy.</span></div><div class="mk-grid"><div><i></i><span>Calculator</span><b>₹650</b></div><div><i></i><span>Textbook</span><b>₹250</b></div><div><i></i><span>Bicycle</span><b>₹2,500</b></div></div></div>`,
 A:`<div class="mockup mA"><div class="kpi">₹ 24,380<small>spent this month</small></div><div class="donut"></div><div class="bars"><i style="height:45%"></i><i style="height:70%"></i><i style="height:38%"></i><i style="height:90%"></i><i style="height:60%"></i><i style="height:76%"></i></div></div>`,
 B:`<div class="mockup mB"><div class="face"><div class="eyes"><i></i><i></i></div></div><div class="ear"><i></i></div></div>`,
 C:`<div class="mockup mC"><div class="news"><i></i><i></i><i></i><i style="width:60%"></i><div class="verdict"><span>Likely real</span><span>87%</span></div><div class="meter"><i></i></div></div></div>`};
const link=(href,t,cls="")=>href?`<a class="btn ${cls}" href="${href}" target="_blank" rel="noopener">${t}</a>`:`<a class="btn ${cls}" aria-disabled="true" role="link" title="Add this link in CONFIG">${t} (soon)</a>`;
const acts = p => `
  <div class="acts">
    ${link(p.live, "View project")}
    ${link(p.source, "View source", "ghost")}
    ${p.dataset ? link(p.dataset, "View dataset", "ghost") : ""}
  </div>
`;

$('#projects').innerHTML=CONFIG.projects.map((p,i)=>`<article class="proj rv">
 <button class="shot" data-i="${i}" aria-label="Open details for ${p.title}">${mock[p.key].replace('class="mockup','style="position:absolute;inset:0" class="mockup')}</button>
 <div><h3>${p.title}</h3><p class="sub">${p.sub}</p><p>${p.desc}</p><ul class="tags">${p.tech.map(t=>`<li>${t}</li>`).join("")}</ul>${acts(p)}</div></article>`).join("");
const doc=(href,t,cls="")=>href?link(href,t,cls):"";
$('#xp').innerHTML=CONFIG.experience.map(x=>`<article class="xcard rv"><time>${x.date}</time><h3>${x.org}</h3><p class="role">${x.role}</p><div class="acts">${x.docs.map(([t,h],i)=>doc(h,t,i?"ghost":"")).join("")}</div></article>`).join("");
$('#cert').innerHTML=CONFIG.certs.map(c=>`<article class="ccard rv"><small>${c.tag} · Udemy</small><h3>${c.title}</h3><div class="acts">${link(c.cert,"View certificate")}${link(c.course,"View course","ghost")}</div></article>`).join("");
const dlg=$('#dlg');
$('#projects').addEventListener('click',e=>{const b=e.target.closest('.shot');if(!b)return;const p=CONFIG.projects[b.dataset.i];
 $('#dbody').innerHTML=`<h3 id="dt">${p.title}</h3><p>${p.desc}</p><ul class="tags">${p.tech.map(t=>`<li>${t}</li>`).join("")}</ul>${acts(p)}`;dlg.showModal();});
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.x'))dlg.close()});
$('#facts').innerHTML=CONFIG.facts.map(([n,l])=>`<div><b>${n}</b><span>${l}</span></div>`).join("");
$('#tl').innerHTML=CONFIG.timeline.map(([h,t])=>`<li><h3>${h}</h3><p>${t}</p></li>`).join("");
const cols=['var(--coral)','var(--mustard)','var(--periwinkle)'];
$('#sk').innerHTML=Object.entries(CONFIG.skills).map(([g,a],gi)=>`<div class="rv"><h3>${g}</h3><div class="chips">${a.map(s=>`<span class="chip" style="--c:${cols[(gi)%3]}">${s}</span>`).join("")}</div></div>`).join("");
const mail=$('#mail');mail.href="mailto:"+CONFIG.email;mail.textContent=CONFIG.email;
$('#soc').innerHTML=[["GitHub",CONFIG.github],["LinkedIn",CONFIG.linkedin]].map(([t,h])=>link(h,t,"ghost")).join("");
$$('#soc .btn').forEach(b=>b.style.color='var(--cream)');
$('#yr').textContent=new Date().getFullYear();
/* contact form: validates, then opens the visitor's email app */
$('#f').addEventListener('submit',e=>{e.preventDefault();let ok=true;
 [['n','en','Please enter your name.'],['e','ee','Enter a valid email, like name@example.com.'],['m','em','Write a short message.']].forEach(([i,er,msg])=>{
  const el=$('#'+i),bad=!el.value.trim()||(i==='e'&&!el.validity.valid&&!/^\S+@\S+\.\S+$/.test(el.value));
  el.setAttribute('aria-invalid',bad);$('#'+er).textContent=bad?msg:"";if(bad)ok=false;});
 const st=$('#st');if(!ok){st.textContent="Fix the highlighted fields and try again.";st.style.color='var(--coral)';return}
 location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent("Hello from "+$('#n').value)}&body=${encodeURIComponent($('#m').value+"\n\n"+$('#e').value)}`;
 st.textContent="Your email app should open with the message ready to send.";st.style.color='#7ddf8a';});
/* loader */
addEventListener('load',()=>setTimeout(()=>{$('#loader').classList.add('out');document.body.classList.add('ready')},reduce?0:1200));
setTimeout(()=>document.body.classList.add('ready'),3500);
/* flip layer: clone hero, reveal under a soft lens */
const hero=$('#top'),alt=document.createElement('div');alt.className='alt';alt.setAttribute('aria-hidden','true');
const cl=$('#heroInner').cloneNode(true);cl.removeAttribute('id');cl.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));cl.querySelectorAll('a,button').forEach(n=>n.tabIndex=-1);alt.appendChild(cl);hero.appendChild(alt);
let tx=0,ty=0,x=0,y=0,r=0,tr=0,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,t0=0;
const hb=()=>hero.getBoundingClientRect();
function move(cx,cy){const b=hb();tx=cx-b.left;ty=cy-b.top;tr=Math.min(240,innerWidth*.32)}
hero.addEventListener('pointermove',e=>{if(reduce)return;move(e.clientX,e.clientY)});
hero.addEventListener('pointerleave',()=>{if(fine)tr=0});
hero.addEventListener('pointerdown',e=>{if(!fine&&!reduce)move(e.clientX,e.clientY)});
(function loop(t){const b=hb();
 if(!fine&&!reduce&&tr===0||(!fine&&!reduce&&t-t0>4000&&t0===0)){} 
 if(!fine&&!reduce&&!loop.touched){tx=b.width*(.5+.35*Math.sin(t/1800));ty=b.height*(.45+.25*Math.cos(t/2300));tr=Math.min(150,innerWidth*.28)}
 x+=(tx-x)*.14;y+=(ty-y)*.14;r+=(tr-r)*.1;
 alt.style.setProperty('--x',x+'px');alt.style.setProperty('--y',y+'px');alt.style.setProperty('--r',r+'px');
 if(b.bottom>0)requestAnimationFrame(loop);else setTimeout(()=>requestAnimationFrame(loop),300)})(0);
hero.addEventListener('touchstart',()=>{},{passive:true});
/* cursor + magnetic buttons */
const cur=$('#cur');
if(fine&&!reduce){addEventListener('pointermove',e=>{cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;cur.classList.toggle('big',!!e.target.closest('a,button,.chip'))});
 $$('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')})}
/* reveals, count-in, nav indicator */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.15});
$$('.rv').forEach(n=>io.observe(n));
const links=$$('#nl a'),pill=$('#pill');
function setPill(a){if(!a)return;links.forEach(l=>l.classList.toggle('on',l===a));pill.style.left=a.offsetLeft+'px';pill.style.width=a.offsetWidth+'px';pill.style.opacity=1}
pill.style.opacity=0;
const so=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const a=links.find(l=>l.getAttribute('href')==='#'+en.target.id);if(a)setPill(a);else{links.forEach(l=>l.classList.remove('on'));pill.style.opacity=0}}}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section').forEach(s=>so.observe(s));
addEventListener('resize',()=>setPill(links.find(l=>l.classList.contains('on'))));
const menu=$('#menu');menu.onclick=()=>{const o=$('#nl').classList.toggle('open');menu.setAttribute('aria-expanded',o)};
links.forEach(l=>l.addEventListener('click',()=>{$('#nl').classList.remove('open');menu.setAttribute('aria-expanded',false)}));
