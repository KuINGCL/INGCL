"use strict";
const content = window.INGCL_CONTENT || {};
const el = (tag, cls, value) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (value !== undefined) node.textContent = value;
  return node;
};
const mount = (id, children) => document.getElementById(id).replaceChildren(...children);
const safeURL = (url) => {
  try {
    const parsed = new URL(url, document.baseURI);
    return ["http:", "https:", "file:"].includes(parsed.protocol) ? parsed.href : null;
  } catch { return null; }
};
function link(text, url) {
  const a = el("a", "", text);
  const approved = safeURL(url);
  if (approved) { a.href = approved; a.target = "_blank"; a.rel = "noopener noreferrer"; }
  return a;
}
function mail(email) {
  const a = el("a", "", email);
  a.href = "mailto:" + email;
  return a;
}
function photo(src, alt) {
  const box = el("div", "portrait");
  const fallback = () => box.replaceChildren(el("span","portrait-placeholder"));
  if (!src || !safeURL(src)) { fallback(); return box; }
  const img = el("img"); img.src = safeURL(src); img.alt = alt; img.loading = "lazy";
  img.addEventListener("error",fallback); box.append(img); return box;
}
function line(label,value,isEmail=false) {
  const p=el("p"); p.append(el("b","",label+" — "), isEmail && value ? mail(value) : document.createTextNode(value || "To be added")); return p;
}
function person(p, faculty) {
  const card=el("article","person"), info=el("div","person-info");
  card.append(photo(p.photo,p.name ? p.name+" portrait" : "Profile photo"),info);
  info.append(el("h4","",p.name||"Name"),el("div","role",p.role||(faculty?"Professor":"Lab member")));
  info.append(line("Research",p.research));
  if(faculty) info.append(line("Biography",p.biography));
  info.append(line("Email",p.email,true));
  return card;
}
mount("faculty-list",(content.faculty||[]).map(p=>person(p,true)));
mount("member-list",(content.members||[]).map(p=>person(p,false)));
mount("research-list",(content.research||[]).map(r=>{
  const card=el("article","research-card"), image=el("div","research-image"), body=el("div","research-body");
  const fallback=()=>image.replaceChildren(el("span","","Research image"));
  fallback();
  if(r.image&&safeURL(r.image)){const img=el("img");img.src=safeURL(r.image);img.alt=r.title;img.loading="lazy";img.onerror=fallback;image.replaceChildren(img);}
  body.append(el("h3","",r.title),el("p","korean",r.korean||""),el("p","description",r.description||"Research description to be added."));
  card.append(image,body);return card;
}));
let type="all";
const search=document.getElementById("publication-search");
function renderPublications(){
  const query=search.value.trim().toLowerCase();
  const rows=(content.publications||[]).filter(p=>(type==="all"||p.type===type)&&Object.values(p).join(" ").toLowerCase().includes(query)).sort((a,b)=>Number(b.year)-Number(a.year));
  mount("publication-list",rows.length?rows.map(p=>{
    const row=el("article","publication"), detail=el("div");
    row.append(el("div","pub-year",p.year||""),detail);
    detail.append(el("div","pub-type",p.type==="conference"?"Conference":"Journal"),el("h3","pub-title",p.title),el("p","pub-meta",[p.authors,p.venue].filter(Boolean).join(" · ")));
    if(p.url&&safeURL(p.url)){const a=link("View publication ↗",p.url);a.className="pub-link";detail.append(a);}
    return row;
  }):[el("div","empty",query?"No matching publications.":"Publications will be added.")]);
}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{
  type=b.dataset.type;document.querySelectorAll(".tab").forEach(t=>{const active=t===b;t.classList.toggle("active",active);t.setAttribute("aria-pressed",String(active));});renderPublications();
}));
search.addEventListener("input",renderPublications);renderPublications();
const c=content.contact||{},dl=el("dl");
for(const [label,value] of [["Email",c.email],["Phone",c.phone],["Address",c.address]]){
  const dd=el("dd");dd.append(label==="Email"&&value?mail(value):document.createTextNode(value||"To be added"));dl.append(el("dt","",label),dd);
}
mount("contact-details",[el("h3","","INGCL"),el("p","","Intelligent Navigation Guidance Control Lab"),dl]);
const map=document.getElementById("location-frame");
if(c.mapImage&&safeURL(c.mapImage)){const img=el("img");img.src=safeURL(c.mapImage);img.alt="Research lab location";map.replaceChildren(img);}
if(c.mapUrl&&safeURL(c.mapUrl))map.append(link("Open map ↗",c.mapUrl));
const menu=document.querySelector(".menu-toggle"),nav=document.getElementById("nav");
function close(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.querySelectorAll("a").forEach(n=>n.classList.toggle("active",n===a));close();}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
if("IntersectionObserver" in window){
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){nav.querySelectorAll("a").forEach(a=>a.classList.toggle("active",a.hash==="#"+entry.target.id));}}},{rootMargin:"-20% 0px -60% 0px"});
 document.querySelectorAll("main section[id]").forEach(s=>observer.observe(s));
}
const logo=document.querySelector(".logo"),brand=document.querySelector(".brand-name");
function showLogo(){if(logo.naturalWidth){logo.hidden=false;brand.hidden=true;}}
logo.addEventListener("load",showLogo);
logo.addEventListener("error",()=>{logo.hidden=true;brand.hidden=false;});
if(logo.complete)showLogo();
