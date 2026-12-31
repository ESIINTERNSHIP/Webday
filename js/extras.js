/* ===== V3 extras: menu, ticker, stats, quiz, filters, faq search,
   copy order number, confetti, progress. English only, no storage. ===== */
(function(){
  "use strict";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(id){ return document.getElementById(id); }
  function mk(tag, cls, text){ var e=document.createElement(tag); if(cls)e.className=cls; if(text!=null)e.textContent=text; return e; }

  /* mobile menu */
  var hamb=$("hambBtn"), menu=$("mobileMenu");
  if(hamb&&menu){
    hamb.addEventListener("click",function(){
      var open=menu.classList.toggle("open");
      hamb.setAttribute("aria-expanded",open?"true":"false");
      hamb.setAttribute("aria-label",open?"Close menu":"Open menu");
    });
    menu.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){
      menu.classList.remove("open");hamb.setAttribute("aria-expanded","false");hamb.setAttribute("aria-label","Open menu");
    });});
  }

  /* scroll progress + topbar shadow + back to top */
  var bar=$("mwProgress"), topBtn=$("topBtn"), topbar=document.querySelector(".topbar");
  function onScroll(){
    var h=document.documentElement;
    var max=h.scrollHeight-h.clientHeight;
    if(bar) bar.style.width=(max>0?(h.scrollTop/max*100):0)+"%";
    if(topbar) topbar.classList.toggle("scrolled",h.scrollTop>8);
    if(topBtn) topBtn.hidden=h.scrollTop<=700;
  }
  window.addEventListener("scroll",onScroll,{passive:true}); onScroll();
  if(topBtn) topBtn.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduceMotion?"auto":"smooth"});});

  /* ticker from demo names (textContent only) */
  var track=$("tickerTrack");
  if(track && typeof DEMOS!=="undefined"){
    for(var r=0;r<2;r++){
      DEMOS.forEach(function(d){
        var sp=mk("span"); sp.appendChild(mk("i",null,"✦"));
        sp.appendChild(document.createTextNode(/website$/i.test(d.name)?d.name:d.name+" Website"));
        track.appendChild(sp);
      });
      var tail=mk("span"); tail.appendChild(mk("i",null,"✦"));
      tail.appendChild(document.createTextNode("Any website — Rs 5,000"));
      track.appendChild(tail);
    }
  }

  /* animated stats */
  function fmt(n){return Math.round(n).toLocaleString("en-PK");}
  var stats=document.querySelectorAll(".stat b[data-count]");
  if(stats.length && "IntersectionObserver" in window && !reduceMotion){
    var io2=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting) return; io2.unobserve(en.target);
        var el=en.target, end=parseInt(el.getAttribute("data-count"),10)||0;
        var pre=el.getAttribute("data-prefix")||"", t0=null;
        function step(ts){
          if(!t0)t0=ts; var k=Math.min((ts-t0)/1100,1);
          el.textContent=pre+fmt(end*(1-Math.pow(1-k,3)));
          if(k<1)requestAnimationFrame(step); else el.textContent=pre+fmt(end);
        }
        requestAnimationFrame(step);
      });
    },{threshold:.4});
    stats.forEach(function(el){io2.observe(el);});
  }

  /* confetti (milky palette) */
  var busy=false;
  function burst(){
    if(reduceMotion||busy) return;
    var c=$("confetti"); if(!c||!c.getContext) return;
    busy=true; c.width=window.innerWidth; c.height=window.innerHeight;
    var ctx=c.getContext("2d");
    var colors=["#96876e","#c9bda6","#26231f","#1d7a4c","#e9dfc9"];
    var parts=[];
    for(var i=0;i<90;i++) parts.push({
      x:c.width/2+(Math.random()-.5)*Math.min(520,c.width*.8), y:c.height*.32,
      vx:(Math.random()-.5)*9, vy:-(Math.random()*8+4),
      w:Math.random()*8+4, h:Math.random()*5+3,
      rot:Math.random()*Math.PI, vr:(Math.random()-.5)*.25,
      col:colors[i%colors.length]
    });
    var frames=0;
    (function frame(){
      ctx.clearRect(0,0,c.width,c.height); frames++;
      parts.forEach(function(pt){
        pt.x+=pt.vx; pt.y+=pt.vy; pt.vy+=.32; pt.vx*=.99; pt.rot+=pt.vr;
        ctx.save(); ctx.translate(pt.x,pt.y); ctx.rotate(pt.rot);
        ctx.fillStyle=pt.col; ctx.globalAlpha=Math.max(0,1-frames/110);
        ctx.fillRect(-pt.w/2,-pt.h/2,pt.w,pt.h); ctx.restore();
      });
      if(frames<115) requestAnimationFrame(frame);
      else { ctx.clearRect(0,0,c.width,c.height); busy=false; }
    })();
  }
  window.mwBurst=burst;
  if(typeof showConfirmation==="function"){
    var origShow=showConfirmation;
    showConfirmation=function(ok,timedOut){ origShow(ok,timedOut); if(ok) setTimeout(burst,350); };
  }

  /* toast */
  var toastEl=$("mwToast"), toastTimer=null;
  function toast(msg){
    if(!toastEl) return;
    toastEl.textContent=msg; toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){toastEl.classList.remove("show");},2400);
  }

  /* copy order number */
  var copyBtn=$("copyOrderBtn");
  if(copyBtn) copyBtn.addEventListener("click",function(){
    var ono=($("orderNo")||{}).textContent||"";
    ono=ono.replace(/^Order Number:\s*/i,"").trim();
    if(!ono){ toast("Order number will appear after you order."); return; }
    function done(){ copyBtn.textContent="Copied ✓"; toast("Order number copied: "+ono);
      setTimeout(function(){copyBtn.textContent="Copy Order Number";},2200); }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(ono).then(done,function(){fallback();});
    } else fallback();
    function fallback(){
      var ta=document.createElement("textarea"); ta.value=ono;
      ta.style.position="fixed"; ta.style.opacity="0";
      document.body.appendChild(ta); ta.select();
      try{ document.execCommand("copy"); done(); }
      catch(e){ toast("Your order number is: "+ono); }
      document.body.removeChild(ta);
    }
  });

  /* demo category chips + show more */
  var chips=$("demoChips");
  if(chips) chips.querySelectorAll(".chip").forEach(function(chip){
    chip.addEventListener("click",function(){
      chips.querySelectorAll(".chip").forEach(function(c){c.classList.remove("on");});
      chip.classList.add("on");
      activeCat=chip.getAttribute("data-cat");
      if(typeof filterDemos==="function") filterDemos();
    });
  });
  var moreBtn=$("demoMore");
  if(moreBtn) moreBtn.addEventListener("click",function(){
    showAllDemos=true;
    if(typeof filterDemos==="function") filterDemos();
  });

  /* FAQ search */
  var faqSearch=$("faqSearch");
  if(faqSearch) faqSearch.addEventListener("input",function(){
    var q=faqSearch.value.trim().toLowerCase().slice(0,60), shown=0;
    document.querySelectorAll("#faqList details").forEach(function(d){
      var hit=!q||d.textContent.toLowerCase().indexOf(q)!==-1;
      d.style.display=hit?"":"none"; if(hit)shown++;
    });
    var none=$("faqNone"); if(none) none.classList.toggle("show",shown===0);
  });

  /* quiz */
  var quiz={step:1,a:{}};
  var PICK={
    food:{order:"restaurant",book:"hotel",browse:"coffee"},
    shop:{order:"ecommerce",book:"mobile",browse:"clothing"},
    beauty:{order:"beauty",book:"salon",browse:"gym"},
    other:{order:"portfolio",book:"academy",browse:"realestate"}
  };
  function showStep(n){
    quiz.step=n;
    document.querySelectorAll("#quizBox .quiz-step").forEach(function(st){
      st.classList.toggle("on",parseInt(st.getAttribute("data-step"),10)===n);
    });
    var prog=$("quizProg"); if(prog) prog.style.width=(n/4*100)+"%";
    var back=$("quizBack"); if(back) back.hidden=!(n>1&&n<4);
    if(n===4){ paintResult(); setTimeout(burst,250); }
  }
  function paintResult(){
    var box=$("quizRes"); if(!box) return;
    while(box.firstChild) box.removeChild(box.firstChild);
    var id=(PICK[quiz.a.q1]||PICK.other)[quiz.a.q2]||"restaurant";
    var d=(typeof demoById==="function")?demoById(id):{id:id,name:id,tag:""};
    var look={fresh:"Fresh & Bright",bold:"Bold & Premium",clean:"Clean & Simple"}[quiz.a.q3]||"Clean & Simple";
    box.appendChild(mk("p",null,"Your perfect match — "+look+" look:"));
    box.appendChild(mk("div","qr-name",d.name+" Website"));
    box.appendChild(mk("p",null,(d.tag?d.tag+". ":"")+"Open the live demo, try the cart or booking, then order yours for a fixed Rs 5,000 — only Rs 500 first."));
    var btns=mk("div","qr-btns");
    var open=mk("button","btn btn-black","Open This Demo"); open.type="button";
    open.addEventListener("click",function(){ if(typeof openDemo==="function") openDemo(d.id); });
    var order=mk("button","btn btn-white","Order This Website"); order.type="button";
    order.addEventListener("click",function(){
      var detail=$("detail");
      if(detail&&detail.value.indexOf(d.name)===-1)
        detail.value=("I want a website like the "+d.name+" demo ("+look+" look). "+detail.value).slice(0,500);
      var target=$("order"); if(target) target.scrollIntoView({behavior:reduceMotion?"auto":"smooth"});
    });
    btns.appendChild(open); btns.appendChild(order); box.appendChild(btns);
    var again=mk("button","quiz-back","Try the quiz again"); again.type="button";
    again.addEventListener("click",function(){ quiz={step:1,a:{}}; showStep(1); });
    box.appendChild(document.createElement("br")); box.appendChild(again);
  }
  document.querySelectorAll("#quizBox .quiz-opt").forEach(function(b){
    b.addEventListener("click",function(){
      var stepEl=b.closest(".quiz-step");
      var n=parseInt(stepEl.getAttribute("data-step"),10);
      quiz.a["q"+n]=b.getAttribute("data-a");
      showStep(n+1);
    });
  });
  var qBack=$("quizBack");
  if(qBack) qBack.addEventListener("click",function(){ if(quiz.step>1&&quiz.step<4) showStep(quiz.step-1); });
})();
