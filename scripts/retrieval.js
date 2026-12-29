// A small, transparent comparison of weighted word overlap and hand-authored concept matching.
export const snippets=[
 {title:"Semantic retrieval",text:"Embeddings represent meaning so that similar passages can be retrieved even when their vocabulary differs."},
 {title:"Personalised drafting",text:"Adapt writing style and recommend relevant examples while preserving the original facts."},
 {title:"Deterministic constraints",text:"Validate merchandise compatibility with software rules before confirming a design."},
 {title:"Agent orchestration",text:"Separate classification and execution into inspectable stages, and stop risky workflows early."},
 {title:"Experimentation",text:"Compare a baseline against a new approach on a fixed evaluation set to measure performance."}
];
const stop=new Set("a an and are as at be by can do even for from how i if in is it of on or so that the their to when with while".split(" "));
const groups=[
 ["find","search","retrieval","retrieve","retrieved","related","similar","similarity"],
 ["text","sentence","sentences","passage","passages","vocabulary","word","words","language","meaning","semantic","embeddings"],
 ["personalisation","personalization","personalised","personalized","adapt","style","personal"],
 ["suggestion","suggestions","recommend","recommendation","examples","drafting","writing"],
 ["valid","validate","validation","check","rules","constraints","constraint","compatibility","compatible"],
 ["product","products","merchandise","design","choice","shopping"],
 ["agent","agents","workflow","workflows","orchestration","stages","execution","classification"],
 ["experiment","experimentation","test","testing","evaluation","baseline","measure","performance"]
];
const vocabulary=new Map(groups.flatMap((group,i)=>group.map(word=>[word,"concept-"+i])));
export function tokens(text,method){
 return (text.toLowerCase().match(/[a-z]+/g)||[]).filter(w=>!stop.has(w)).map(w=>method==="concept"?(vocabulary.get(w)||w):w);
}
function vector(words,idf){
 const counts=new Map();
 for(const w of words)counts.set(w,(counts.get(w)||0)+1);
 return new Map([...counts].map(([w,n])=>[w,n*idf(w)]));
}
function cosine(a,b){
 let dot=0,na=0,nb=0;
 for(const [w,n] of a){dot+=n*(b.get(w)||0);na+=n*n}
 for(const n of b.values())nb+=n*n;
 return na&&nb?Math.min(1,dot/Math.sqrt(na*nb)):0;
}
export function rank(query,method){
 const documents=snippets.map(d=>tokens(d.title+" "+d.text,method));
 const idf=w=>Math.log((1+documents.length)/(1+documents.filter(doc=>doc.includes(w)).length))+1;
 const q=vector(tokens(query,method),idf);
 return snippets.map((s,i)=>({...s,score:cosine(q,vector(documents[i],idf)),i})).sort((a,b)=>b.score-a.score||a.i-b.i);
}
if(typeof document!=="undefined"){
 const input=document.getElementById("retrieval-query");
 const results=document.getElementById("retrieval-ranking");
 if(input&&results){
 function render(){
  const mode=document.querySelector('input[name="retrieval-method"]:checked').value;
  document.getElementById("retrieval-explanation").textContent=mode==="lexical"?"TF-IDF gives rarer terms more weight; a query without shared words may miss relevant material.":"This toy model maps known synonyms to shared features before calculating similarity. It demonstrates the intuition, not learned semantic embeddings.";
  const ranking=rank(input.value,mode);
  if(input.value.trim()&&ranking[0].score===0){
   document.getElementById("retrieval-explanation").textContent=mode==="lexical"?"No shared words, so TF-IDF finds nothing, even if a snippet means the same thing. Now try concept matching.":"None of these words belong to a synonym group this toy model knows.";
  }
  if(!input.value.trim()){results.replaceChildren();const li=document.createElement("li");li.textContent="Enter a query to compare the snippets.";li.className="rank-item";results.append(li);return}
  results.replaceChildren(...ranking.map(item=>{
   const li=document.createElement("li");li.className="rank-item";
   const title=document.createElement("strong");title.textContent=item.title;
   const val=document.createElement("span");val.className="rank-value";val.textContent=item.score.toFixed(2);
   const p=document.createElement("p");p.textContent=item.text;
   const bar=document.createElement("div");bar.className="rank-bar";bar.setAttribute("aria-hidden","true");const fill=document.createElement("span");fill.style.width=(100*item.score)+"%";bar.append(fill);
   li.append(title,val,p,bar);return li;
  }));
 }
 input.addEventListener("input",render);
 document.querySelectorAll('input[name="retrieval-method"]').forEach(r=>r.addEventListener("change",render));
 document.querySelectorAll("[data-query]").forEach(b=>b.addEventListener("click",()=>{input.value=b.dataset.query;render()}));
 render();
 }
}
