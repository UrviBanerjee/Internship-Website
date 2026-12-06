const pages=[["index.html","Home"],["about.html","About Me"],["internship.html","Internship"],["journal.html","Journal"],["work.html","Work & Code"]];
const here=location.pathname.split("/").pop()||"index.html";
document.body.insertAdjacentHTML("afterbegin",'<header><b>U. Banerjee</b>'+pages.map(p=>`<a href="${p[0]}" class="${p[0]==here?"on":""}">${p[1]}</a>`).join("")+"</header>");
document.body.insertAdjacentHTML("beforeend","<footer>&copy; 2026 Urvi Banerjee &middot; Senior Internship, The Grainger College of Engineering, University of Illinois Urbana-Champaign</footer>");
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("on");io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll(".rv,.tl li,.code").forEach(el=>io.observe(el));

/* HOME: falling hex "hash" stream */
const cv=document.getElementById("rain");
if(cv){const c=cv.getContext("2d");let w,h,cols,drops;
 const fit=()=>{w=cv.width=cv.offsetWidth;h=cv.height=cv.offsetHeight;cols=Math.floor(w/22);drops=Array.from({length:cols},()=>Math.random()*h/20)};
 fit();addEventListener("resize",fit);
 setInterval(()=>{c.fillStyle="rgba(11,26,51,.12)";c.fillRect(0,0,w,h);c.font="14px IBM Plex Mono";
  drops.forEach((d,i)=>{c.fillStyle=Math.random()<.04?"#e84a27":"#2f4f85";c.fillText("0123456789abcdef"[Math.random()*16|0],i*22,d*20);
   if(d*20>h&&Math.random()>.97)drops[i]=0;drops[i]+=.5})},60)}

/* WORK: live hash demo */
const hin=document.getElementById("hin");
if(hin){const out=document.getElementById("hout");
 async function go(){const t=new TextEncoder().encode(hin.value);
  let hex;try{const b=await crypto.subtle.digest("SHA-256",t);hex=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
  catch(e){let s=5381;for(const x of t)s=(s*33^x)>>>0;hex=s.toString(16).padStart(8,"0").repeat(8)}
  out.textContent=hex}
 hin.addEventListener("input",go);go()}

/* JOURNAL: week picker */
const wl=document.getElementById("weeks");
if(wl){const W=[
["Week 0","Sept 7-11","Attended orientation and learned the responsibilities of the internship.","What the program expects and how my research experience would be structured."],
["Week 1","Sept 14-18","Met my professor and planned my weekly schedule.","How the Grainger research labs are organized."],
["Week 2","Sept 21-25","Started learning code and cryptography.","Python basics, and how to take notes in a college class."],
["Week 3","Sept 28-Oct 2","Attended class and practiced code.","How hash functions work."],
["Week 4","Oct 5-9","Went to cryptography class and completed several coding labs.","More about hash functions, plus Beaver functions."],
["Week 5","Oct 12-16","Used new tools to build new skills.","Different hacking techniques and how defenders respond to them."],
["Week 6","Oct 19-23","Worked on real applications.","How to create new programs from scratch."],
["Week 7","Oct 26-30","Started my MCP project.","How to put MCP into actual applications."],
["Week 8","Nov 2-6","Proposed an application where MCP could work.","How to write a project proposal."],
["Week 9","Nov 9-13","Created an application where my MCP could run.","How to compile C++ on my own computer."],
["Week 10","Nov 16-20","Fixed problems in my EMP project.","How to download and install the software a project depends on."],
["Week 11","Nov 23-27","Continued my project over the holiday week without attending class.","How to download and set up MCP servers."]];
 const d=document.getElementById("detail");
 W.forEach((w,i)=>{const b=document.createElement("button");b.innerHTML=`<span>${w[0]}</span>${w[1]}`;b.onclick=()=>show(i);wl.appendChild(b)});
 function show(i){[...wl.children].forEach((b,j)=>b.classList.toggle("on",i==j));const w=W[i];
  d.classList.remove("in");void d.offsetWidth;
  d.innerHTML=`<p class="mono">${w[0]} &middot; ${w[1]}</p><h2>${w[2]}</h2><h3>What I learned</h3><p>${w[3]}</p><h3>Challenge &amp; teamwork</h3><p><span class="fill">[Add one sentence about a challenge, how you handled it, and who you worked with.]</span></p><h3>What I would do differently</h3><p><span class="fill">[Add one sentence.]</span></p>`;
  d.classList.add("in")}
 show(W.length-1)}