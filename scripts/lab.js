import {loadJSON} from "/scripts/site.js";
const $ = id => document.getElementById(id);
const voiceExamples = {
  update: ["Please provide an update on the project and any current blockers.", "Hey, how are we looking on the project? Anything blocking us?"],
  meeting: ["Would it be possible to reschedule our meeting?", "Could we move our meeting? Let me know what works for you."],
  feedback: ["Please review this proposal and provide your feedback.", "Would love your thoughts on this proposal. Anything you'd change?"]
};
let tone = "plain";
function renderVoice(){
  $("voice-output").textContent=voiceExamples[$("voice-prompt").value][tone==="adapted"?1:0];
  document.querySelectorAll("[data-tone]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.tone===tone)));
}
$("voice-prompt").addEventListener("change",renderVoice);
document.querySelectorAll("[data-tone]").forEach(b=>b.addEventListener("click",()=>{tone=b.dataset.tone;renderVoice()}));
renderVoice();

const catalog = {"T-shirt":["Print","Embroidery"],"Mug":["Print"],"Tote bag":["Print","Embroidery"]};
function renderMerch(){
 const product=$("product").value, technique=$("technique").value;
 const valid=catalog[product].includes(technique);
 $("merch-result").textContent=valid?"✓ Valid combination":"× Constraint violation";
 $("merch-detail").textContent=valid?product+" + "+technique+" passes the sample compatibility rules.":"Choose "+catalog[product].join(" or ").toLowerCase()+" for "+product.toLowerCase()+".";
 $("validation-step").textContent=valid?"Accepted":"Rejected";
 $("merch-result").closest(".demo-output").classList.toggle("invalid",!valid);
}
["product","technique"].forEach(id=>$(id).addEventListener("change",renderMerch));renderMerch();

function renderRoute(){
 const blocked=$("scenario").value==="blocked";
 document.querySelectorAll("[data-stage]").forEach(el=>{
  const gate=el.dataset.stage==="gate";
  el.className=blocked?(gate?"stopped":"skipped"):"active";
  el.textContent=gate?(blocked?"Gate · stop":"Gate · pass"):el.dataset.stage==="classify"?(blocked?"Classify · skipped":"Classify · run"):(blocked?"Reflect · skipped":"Reflect · run");
 });
 $("route-result").textContent=blocked?"Early exit":"Workflow continues";
 $("route-detail").textContent=blocked?"The simulated gate stops downstream stages. Real classifiers and post-generation checks would require independent evaluation.":"The simulated gate passes; classification and reflection stages can proceed.";
}
$("scenario").addEventListener("change",renderRoute);renderRoute();

const topics={
 strategy:{title:"Product strategy",copy:"Define the real decision, make the constraints visible, and work with engineering and data science to turn uncertainty into testable outcomes.",link:"#work",label:"Professional experience"},
 vision:{title:"Computer vision",copy:"Applied AI product development at Avantgarde / xPAI: translating computer vision and data science into practical product decisions alongside technical teams.",link:"#work",label:"Applied AI experience"},
 systems:{title:"LLM systems",copy:"MyVoice explores data preparation, QLoRA adaptation, local inference and a proposed comparison with retrieval-based personalisation.",link:"/projects/myvoice/",label:"Explore MyVoice"},
 agents:{title:"Agent workflows",copy:"Mother Load Agent and MerchForge explore separable responsibilities, structured outputs and the boundaries between probabilistic models and deterministic software.",link:"#experiments",label:"Explore the experiments"},
 decision:{title:"Decision systems",copy:"Commercial incentives, pricing and promotions intersect with experimentation. Reinforcement learning and adaptive decision-making are ongoing areas of exploration.",link:"#notebook",label:"Read the notebook"}
};
function renderTopic(key){
 const item=topics[key]; $("atlas-title").textContent=item.title; $("atlas-copy").textContent=item.copy; $("atlas-link").href=item.link; $("atlas-link").textContent=item.label+" ↗";
 document.querySelectorAll("[data-topic]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.topic===key)));
}
document.querySelectorAll("[data-topic]").forEach(b=>b.addEventListener("click",()=>renderTopic(b.dataset.topic)));renderTopic("strategy");

const element=(tag,text,className)=>{const e=document.createElement(tag);e.textContent=text;if(className)e.className=className;return e};
try{
 const profile=await loadJSON("/content/profile.json");
 $("experience").replaceChildren(...profile.experience.map(item=>{const row=element("article","","work-row");row.append(element("h3",item.title),element("p",item.role,"role"),element("p",item.description));return row}));
 $("exploring").replaceChildren(...profile.currentlyExploring.map(t=>element("li",t)));
 $("process").replaceChildren(...profile.craftProcess.map(t=>element("li",t)));
 $("socials").replaceChildren(...profile.socials.map(s=>{const a=element("a",s.label+" ↗");a.href=s.href;return a}));
}catch(error){$("experience").replaceChildren(element("p","Experience could not load. Please try refreshing or visit LinkedIn."));console.error(error)}
