/* ================= UPLOADED EXAMPLES =================
   The 9 example websites exactly as sent, unchanged inside the frame.
   They load only on click, so the main page opens fast. */
var EXAMPLES = [
 {name:"IRONFORGE", sub:"Elite Strength & Conditioning Studio", color:"#111111", file:"examples/ironforge.html"},
 {name:"Stillwater", sub:"A Yoga Studio in Cobble Hill", color:"#5b7a6e", file:"examples/stillwater.html"},
 {name:"SEVERIN HALBE", sub:"A Monograph, Vol. III", color:"#3f3f46", file:"examples/severin-halbe.html"},
 {name:"Forge", sub:"A serial publication for working programmers", color:"#9a3412", file:"examples/forge.html"},
 {name:"AXIOMA", sub:"Living Mathematics", color:"#1e3a8a", file:"examples/axioma.html"},
 {name:"Calculus", sub:"A Visual Field Guide", color:"#065f46", file:"examples/calculus.html"},
 {name:"KILBURN", sub:"Tech Reviews Without the Marketing Filter", color:"#7c2d12", file:"examples/kilburn.html"},
 {name:"retro.sh", sub:"~/blog", color:"#14532d", file:"examples/retro-sh.html"},
 {name:"/dev/log", sub:"Notes from a Programmer's Desk", color:"#312e81", file:"examples/dev-log.html"}
];
var EX_T = {
en:{small:"Examples",title:"Look at These Examples",sub:"These are real example websites — click any one and it opens right here inside. A website just like it can be made for you, for only Rs 5,000."}
};
var exUpGrid = document.getElementById("exUpGrid");
var exampleOverlay = document.getElementById("exampleOverlay");
var exampleFrame = document.getElementById("exampleFrame");
var currentExample = null;

function renderExamples(){
  var t = dt(), x = EX_T.en;
  document.getElementById("exUpSmall").textContent = x.small;
  document.getElementById("exUpTitle").textContent = x.title;
  document.getElementById("exUpSub").textContent = x.sub;
  while (exUpGrid.firstChild) exUpGrid.removeChild(exUpGrid.firstChild);
  EXAMPLES.forEach(function(ex){
    var card = el("button", "ex-up-card");
    card.type = "button";
    card.setAttribute("aria-label", ex.name + " — " + t.open);
    var top = el("div", "dc-top");
    top.style.background = ex.color;
    top.setAttribute("data-word", ex.name.replace(/[^A-Za-z]/g, "").slice(0, 8) || "WEB");
    var big = el("div", "dc-big", ex.name); big.setAttribute("dir", "ltr");
    top.appendChild(big);
    var tag = el("div", "dc-tag", ex.sub); tag.setAttribute("dir", "ltr");
    top.appendChild(tag);
    card.appendChild(top);
    var body = el("div", "dc-body");
    body.appendChild(el("span", "dc-live", t.live));
    body.appendChild(el("span", "dc-open", t.open));
    card.appendChild(body);
    card.addEventListener("click", function(){ openExample(ex); });
    exUpGrid.appendChild(card);
  });
}
function openExample(ex){
  currentExample = ex;
  var t = dt();
  document.getElementById("exampleBack").textContent = t.back;
  document.getElementById("exampleWant").textContent = t.want;
  document.getElementById("exampleTitle").textContent = ex.name + " — " + ex.sub;
  exampleFrame.src = ex.file;
  exampleOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeExample(){
  exampleOverlay.hidden = true;
  exampleFrame.removeAttribute("src");
  document.body.style.overflow = "";
  currentExample = null;
}
document.getElementById("exampleBack").addEventListener("click", closeExample);
document.getElementById("exampleWant").addEventListener("click", function(){
  var name = currentExample ? currentExample.name : "";
  closeExample();
  var detail = document.getElementById("detail");
  if (name && detail.value.indexOf(name) === -1)
    detail.value = ("I want a website like the " + name + " example. " + detail.value).slice(0, 500);
  document.getElementById("order").scrollIntoView({behavior:"smooth"});
});
document.addEventListener("keydown", function(e){
  if (e.key === "Escape" && !exampleOverlay.hidden) closeExample();
});
/* Right-click / F12 / Ctrl+U blocked inside examples too.
   Typing and paste still work there. */
exampleFrame.addEventListener("load", function(){
  try {
    var doc = exampleFrame.contentDocument;
    if (!doc) return;
    doc.addEventListener("contextmenu", function(e){ e.preventDefault(); }, true);
    doc.addEventListener("keydown", function(e){
      var k = (e.key || "").toLowerCase();
      if (e.key === "F12") { e.preventDefault(); return; }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (k === "i" || k === "j" || k === "c")) { e.preventDefault(); return; }
      if ((e.ctrlKey || e.metaKey) && k === "u") { e.preventDefault(); }
    }, true);
  } catch (err) { /* frame closed: nothing to do */ }
});
renderExamples();
