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
 $("route-detail").textContent=blocked?"The simulated gate stops downstream stages.":"The simulated gate passes; classification and reflection stages can proceed.";
}
$("scenario").addEventListener("change",renderRoute);renderRoute();

const element=(tag,text,className)=>{const e=document.createElement(tag);e.textContent=text;if(className)e.className=className;return e};
try{
 const profile=await loadJSON("/content/profile.json");
 $("experience").replaceChildren(...profile.experience.map(item=>{const row=element("article","","work-row");row.append(element("h3",item.title),element("p",item.role,"role"),element("p",item.description));return row}));
 $("exploring").replaceChildren(...profile.currentlyExploring.map(t=>element("li",t)));
 $("process").replaceChildren(...profile.craftProcess.map(t=>element("li",t)));
 $("socials").replaceChildren(...profile.socials.map(s=>{const a=element("a",s.label+" ↗");a.href=s.href;return a}));
}catch(error){$("experience").replaceChildren(element("p","Experience could not load. Please try refreshing or visit LinkedIn."));console.error(error)}
