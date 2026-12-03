const demoEntries = [
  {date:"2026-12-03",title:"Starting Again",excerpt:"It’s been a while. Not much has changed, but maybe that’s the point.\nJust trying to show up, one day at a time.",tags:["life","mental health","journal"]},
  {date:"2026-11-28",title:"On Reading Again",excerpt:"Picked up the same book I left midway. Don’t know why I feel like\nI should finish it this time.",tags:["reading","thoughts"]},
  {date:"2026-11-24",title:"A Day in My Life",excerpt:"Woke up late, ate something decent, and did a little bit of work.\nNot much, but it’s something.",tags:["daily","health","progress"]}
];
const state={entries:[],view:"home",filter:"",query:""};
const $=(s)=>document.querySelector(s);
const safe=(s)=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function fmtDate(value){const d=new Date(value+"T12:00:00");return new Intl.DateTimeFormat("en",{month:"short",day:"numeric",year:"numeric"}).format(d)}
function counts(){const map={};state.entries.forEach(e=>(e.tags||[]).forEach(t=>map[t]=(map[t]||0)+1));return map}
function visible(){return state.entries.filter(e=>{const text=[e.title,e.excerpt,...(e.tags||[])].join(" ").toLowerCase();return (!state.filter||(e.tags||[]).includes(state.filter))&&(!state.query||text.includes(state.query.toLowerCase()))})}
function card(e){return `<article class="entry-card" tabindex="0" role="button" aria-label="Open ${safe(e.title)}"><div class="entry-meta"><span class="calendar" aria-hidden="true">▦</span><time datetime="${safe(e.date)}">${safe(fmtDate(e.date))}</time></div><h3>${safe(e.title)}</h3><p>${safe(e.excerpt)}</p><div class="entry-tags">${(e.tags||[]).map(t=>`<button class="tag" data-tag="${safe(t)}">${safe(t)}</button>`).join("")}</div><span class="entry-arrow" aria-hidden="true">→</span></article>`}
function renderTags(){const c=counts();$("#tag-cloud").innerHTML=Object.entries(c).sort((a,b)=>b[1]-a[1]).map(([t,n])=>`<button class="tag ${state.filter===t?"selected":""}" data-tag="${safe(t)}">${safe(t)} <span class="tag-count">${n}</span></button>`).join("");$("#large-tags").innerHTML=Object.entries(c).sort((a,b)=>b[1]-a[1]).map(([t,n])=>`<button class="tag ${state.filter===t?"selected":""}" data-tag="${safe(t)}">${safe(t)} <span class="tag-count">${n}</span></button>`).join("")}
function render(){renderTags();const entries=visible();$("#entries").innerHTML=entries.map(card).join("");$("#archive-entries").innerHTML=[...entries].sort((a,b)=>b.date.localeCompare(a.date)).map(card).join("");$("#tag-entries").innerHTML=state.filter?entries.map(card).join(""):"";$("#entry-count").textContent=state.filter?`# ${state.filter}`: `${entries.length} entries`;$("#empty-state").hidden=entries.length>0;document.querySelectorAll(".view").forEach(v=>v.hidden=v.id!==state.view+"-view");document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===state.view))}
function load(){fetch("entries.json").then(r=>r.ok?r.json():Promise.reject()).then(data=>{state.entries=data}).catch(()=>{state.entries=demoEntries}).finally(render)}
document.addEventListener("click",e=>{const tag=e.target.closest("[data-tag]");if(tag){state.filter=state.filter===tag.dataset.tag?"":tag.dataset.tag;state.view="home";render();return}const nav=e.target.closest("[data-view]");if(nav){state.view=nav.dataset.view;state.filter="";render();$("#sidebar").classList.remove("open");$("#mobile-menu").setAttribute("aria-expanded","false")}});
$("#search-trigger").addEventListener("click",()=>{$("#search-dialog").showModal();$("#search-input").focus()});
$("#search-input").addEventListener("input",e=>{state.query=e.target.value;render()});
$("#search-input").addEventListener("keydown",e=>{if(e.key==="Enter"){$("#search-dialog").close();state.view="home";render()}});
$("#mobile-menu").addEventListener("click",()=>{const open=$("#sidebar").classList.toggle("open");$("#mobile-menu").setAttribute("aria-expanded",String(open))});
load();