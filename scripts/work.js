import {loadJSON} from "/scripts/site.js";
const $ = id => document.getElementById(id);
const element=(tag,text,className)=>{const e=document.createElement(tag);e.textContent=text;if(className)e.className=className;return e};
try{
 const profile=await loadJSON("/content/profile.json");
 $("experience").replaceChildren(...profile.experience.map(item=>{const row=element("article","","work-row");row.append(element("h3",item.title),element("p",item.role,"role"),element("p",item.description));return row}));
 $("exploring").replaceChildren(...profile.currentlyExploring.map(t=>element("li",t)));
 $("process").replaceChildren(...profile.craftProcess.map(t=>element("li",t)));
}catch(error){$("experience").replaceChildren(element("p","Experience could not load. Please try refreshing or visit LinkedIn."));console.error(error)}
