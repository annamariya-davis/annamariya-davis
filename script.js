// Personalize these values before publishing. Empty values keep the relevant link inactive.
const PROFILE = {
  github: "",       // e.g. https://github.com/your-username
  linkedin: "",     // e.g. https://www.linkedin.com/in/your-profile/
  email: ""         // e.g. name@example.com
};

const roles = ["Aspiring Cybersecurity Professional", "Cybersecurity Learner", "Exploring Network & AD Security"];
let roleIndex = 0, charIndex = 0, deleting = false;
const roleNode = document.getElementById("typedRole");
function typeRole(){
  if(!roleNode) return;
  const current = roles[roleIndex];
  roleNode.textContent = current.substring(0, charIndex);
  if(!deleting && charIndex < current.length){charIndex++;setTimeout(typeRole,65);}
  else if(!deleting){deleting=true;setTimeout(typeRole,1500);}
  else if(charIndex>0){charIndex--;setTimeout(typeRole,28);}
  else{deleting=false;roleIndex=(roleIndex+1)%roles.length;setTimeout(typeRole,350);}
}
typeRole();

document.getElementById("year").textContent = new Date().getFullYear();
const nav = document.getElementById("mainNav");
document.getElementById("menuToggle").addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded",String(open));
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("themeToggle").addEventListener("click",()=>{
  document.body.classList.toggle("light");
  localStorage.setItem("anna-theme",document.body.classList.contains("light")?"light":"dark");
});
if(localStorage.getItem("anna-theme")==="light") document.body.classList.add("light");

const revealObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target);}});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

const sections=[...document.querySelectorAll("main section[id]")];
const navLinks=[...nav.querySelectorAll("a")];
const activeObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));}});
},{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(section=>activeObserver.observe(section));

// Matrix rain canvas, scaled for high-density screens and kept subtle behind content.
const canvas=document.getElementById("matrix"),ctx=canvas.getContext("2d");
let drops=[],fontSize=15,columns=0;
function resizeMatrix(){const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);columns=Math.ceil(innerWidth/fontSize);drops=Array(columns).fill(1);}
window.addEventListener("resize",resizeMatrix);resizeMatrix();
function drawMatrix(){ctx.fillStyle="rgba(7,11,16,.075)";ctx.fillRect(0,0,innerWidth,innerHeight);ctx.fillStyle=document.body.classList.contains("light")?"rgba(50,135,30,.55)":"rgba(166,255,95,.62)";ctx.font=fontSize+"px monospace";for(let i=0;i<drops.length;i++){const char=String.fromCharCode(0x30A0+Math.random()*96);ctx.fillText(char,i*fontSize,drops[i]*fontSize);if(drops[i]*fontSize>innerHeight&&Math.random()>.975)drops[i]=0;drops[i]++;}requestAnimationFrame(drawMatrix);}
drawMatrix();

const modal=document.getElementById("infoModal"),modalTitle=document.getElementById("modalTitle"),modalKicker=document.getElementById("modalKicker"),modalContent=document.getElementById("modalContent");
function openModal(title,kicker,html){modalTitle.textContent=title;modalKicker.textContent=kicker;modalContent.innerHTML=html;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
modal.querySelectorAll("[data-close]").forEach(el=>el.addEventListener("click",closeModal));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});

const projectData={
 ad:{title:"Active Directory Security Assessment",kicker:"FEATURED SECURITY PROJECT",html:`<p><strong>Overview:</strong> An authorized lab-based review of an Active Directory environment, focusing on identity exposure, configuration review, and security posture.</p><h3>Methodology</h3><ol><li>Scope definition and environment familiarization.</li><li>Domain and account enumeration in the lab.</li><li>User and group relationship review.</li><li>BloodHound analysis to understand directory relationships and potential risk paths.</li><li>Evidence documentation, risk discussion, and remediation recommendations.</li></ol><h3>Security focus areas</h3><ul><li>Account configuration and exposure review.</li><li>Privileged group membership and delegation concepts.</li><li>Least-privilege and account hygiene recommendations.</li><li>Clear evidence capture and responsible reporting.</li></ul><h3>Evidence gallery</h3><p>Replace the sample gallery images with your own sanitized screenshots. Remove hostnames, usernames, IP addresses, tokens, and other sensitive lab information before publishing.</p><div class="gallery"><img src="assets/ad-evidence-1.svg" alt="Illustrative Active Directory evidence placeholder"><img src="assets/ad-evidence-2.svg" alt="Illustrative analysis evidence placeholder"></div><h3>Recommendations</h3><ul><li>Apply least privilege and review privileged group membership regularly.</li><li>Use strong authentication controls and monitor unusual account activity.</li><li>Review service accounts, delegation settings, and stale identities.</li><li>Maintain patching, logging, and periodic security assessments.</li></ul><p><em>Note: This page is a project summary. Add only findings and screenshots that you personally verified in an authorized environment.</em></p>`},
 women:{title:"Women Safety Application",kicker:"ACADEMIC PROJECT",html:`<p>A student application project focused on making safety-oriented support features easier to access.</p><h3>Project highlights</h3><ul><li>Designed as an academic project exploring user-focused safety workflows.</li><li>Opportunity to apply software engineering, interface planning, and problem-solving skills.</li><li>Update this section with the exact features, technology stack, and your individual contribution.</li></ul>`},
 crypto:{title:"Cryptocurrency Price Prediction",kicker:"ACADEMIC PROJECT",html:`<p>An academic project exploring historical cryptocurrency data and prediction approaches.</p><h3>Project highlights</h3><ul><li>Worked with the concept of historical market data and trend analysis.</li><li>Explored prediction as a data-oriented problem.</li><li>Add your actual model, dataset, evaluation metrics, and tools before publishing.</li></ul>`},
 leave:{title:"College Leave Management Application",kicker:"ACADEMIC PROJECT",html:`<p>A college application project intended to organize leave requests and approval workflows.</p><h3>Project highlights</h3><ul><li>Project developed using Java and Firebase, with VS Code as the development environment (update if your final implementation differs).</li><li>Focused on structuring leave submission and review workflows.</li><li>Add verified screenshots and a concise description of your own contribution.</li></ul>`}
};
document.querySelectorAll("[data-project]").forEach(button=>button.addEventListener("click",()=>{const data=projectData[button.dataset.project];if(data)openModal(data.title,data.kicker,data.html);}));
const toolDescriptions={
"Nmap":"A network discovery and security auditing utility. In a permitted lab, it helps build an inventory of hosts and understand exposed services.",
"Burp Suite":"A web application security testing platform used to inspect HTTP requests and responses and support authorized application assessments.",
"Metasploit":"A penetration-testing framework used by security professionals to validate vulnerabilities in controlled, authorized environments.",
"Wireshark":"A network protocol analyzer that helps inspect traffic and understand communication patterns, protocols, and troubleshooting evidence.",
"WPScan":"A WordPress security scanner used to assess WordPress installations for known issues and configuration concerns with permission.",
"Splunk":"A platform for searching and analyzing machine-generated data, useful for security monitoring and log investigation.",
"BloodHound":"A directory relationship analysis tool that helps visualize Active Directory permissions and identity relationships.",
"Impacket":"A collection of Python classes for working with network protocols, often used in security testing and protocol analysis."
};
document.querySelectorAll("[data-tool]").forEach(card=>card.addEventListener("click",()=>{const name=card.dataset.tool;openModal(name,"SECURITY TOOL",`<p>${toolDescriptions[name]}</p><p><strong>Learning note:</strong> Use tools only on systems you own or are explicitly authorized to assess.</p>`);}));

const terminal=document.getElementById("terminalBody");
function runCommand(command){
 const commands={
  help:"Available commands: whoami, skills, focus, clear, contact",
  whoami:"Anna Mariya — Aspiring Cybersecurity Professional",
  skills:"Penetration Testing · Vulnerability Assessment · Network Security · Active Directory · SOC Fundamentals · Linux · Web Security",
  focus:"Current focus: authorized security labs, Active Directory security, network analysis, and clear technical reporting.",
  contact:"Use the Contact section below to connect. Add your email and profile URLs in script.js before publishing.",
  clear:""
 };
 const output=commands[command]??`Command not found: ${command}. Type 'help' to list available commands.`;
 if(command==="clear"){terminal.innerHTML="";return;}
 terminal.innerHTML+=`<p><span class="term-green">anna@portfolio</span>:<span class="term-blue">~</span>$ ${escapeHTML(command)}</p><p class="term-output">${escapeHTML(output)}</p><p><span class="term-green">anna@portfolio</span>:<span class="term-blue">~</span>$ <span class="terminal-caret">█</span></p>`;
 terminal.scrollTop=terminal.scrollHeight;
}
function escapeHTML(str){return String(str).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.querySelectorAll("[data-command]").forEach(button=>button.addEventListener("click",()=>runCommand(button.dataset.command)));
terminal.addEventListener("click",()=>{});
document.addEventListener("keydown",e=>{if(e.target===document.body&&e.key==="/"){e.preventDefault();showToast("Try the terminal command: help");}});

function showToast(message){const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600);}
document.querySelectorAll("[data-config-link]").forEach(link=>{
 const type=link.dataset.configLink,value=PROFILE[type];
 if(value){link.href=type==="email"?"mailto:"+value:value;link.target=type==="email"?"_self":"_blank";if(type!=="email")link.rel="noopener noreferrer";}
 else{link.href="#";link.addEventListener("click",e=>{e.preventDefault();showToast(`Add your ${type} in the PROFILE settings in script.js.`);});}
});
