(() => {
 const root=document.querySelector(".showcase");
 if(!root)return;
 const track=root.querySelector(".showcase-track");
 const slides=[...root.querySelectorAll(".showcase-slide")];
 const dots=[...root.querySelectorAll(".showcase-dots button")];
 const pause=root.querySelector(".slide-pause");
 const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
 let index=0, timer, paused=motion.matches, hovering=false, focused=false;
 root.querySelectorAll("[data-fallback]").forEach(img=>{
   const fallback=()=>{img.src=img.dataset.fallback};
   img.addEventListener("error",fallback,{once:true});
   if(img.complete && !img.naturalWidth)fallback();
 });
 function display(next){
   index=(next+slides.length)%slides.length;
   slides.forEach((slide,i)=>{
     slide.hidden=i!==index;
     slide.classList.toggle("is-current",i===index);
     slide.inert=i!==index;
     slide.setAttribute("aria-hidden",String(i!==index));
   });
   dots.forEach((dot,i)=>dot.setAttribute("aria-current",String(i===index)));
 }
 function schedule(){
   clearInterval(timer);
   if(!paused&&!hovering&&!focused&&!document.hidden){
     timer=setInterval(()=>display(index+1),5000);
   }
   pause.textContent=paused?"Play":"Pause";
   pause.setAttribute("aria-label",paused?"Play slideshow":"Pause slideshow");
 }
 function go(next){display(next);schedule()}
 root.querySelector(".slide-prev").onclick=()=>go(index-1);
 root.querySelector(".slide-next").onclick=()=>go(index+1);
 dots.forEach((dot,i)=>dot.onclick=()=>go(i));
 pause.onclick=()=>{paused=!paused;schedule()};
 root.addEventListener("mouseenter",()=>{hovering=true;schedule()});
 root.addEventListener("mouseleave",()=>{hovering=false;schedule()});
 root.addEventListener("focusin",()=>{focused=true;schedule()});
 root.addEventListener("focusout",e=>{if(!root.contains(e.relatedTarget)){focused=false;schedule()}});
 document.addEventListener("visibilitychange",schedule);
 motion.addEventListener("change",e=>{paused=e.matches;schedule()});
 let start;
 root.addEventListener("touchstart",e=>{start=e.changedTouches[0].screenX},{passive:true});
 root.addEventListener("touchend",e=>{
   const distance=e.changedTouches[0].screenX-start;
   if(Math.abs(distance)>50)go(index+(distance<0?1:-1));
 },{passive:true});
 display(0);
 schedule();
})();



(() => {
 const hero=document.querySelector(".hero-carousel");
 if(!hero)return;
 const slides=[...hero.querySelectorAll(".hero-slide")];
 const dots=[...hero.querySelectorAll(".hero-dots button")];
 const play=hero.querySelector(".hero-play");
 const progress=hero.querySelector(".hero-progress span");
 const names=["Temple Gold Bridal Set","Signature Ring Edit","Earrings Edit","Oxidised Silver Edit","Silver Filigree Set"];
 let index=0,timer,hover=false,focus=false,paused=false;
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
 function show(n){
   index=(n+slides.length)%slides.length;
   slides.forEach((slide,i)=>{slide.hidden=i!==index;slide.classList.toggle("is-active",i===index)});
   dots.forEach((dot,i)=>dot.setAttribute("aria-current",String(i===index)));
   hero.querySelector(".hero-number").textContent=String(index+1).padStart(2,"0")+" / "+String(slides.length).padStart(2,"0");
   hero.querySelector(".hero-feature-name").textContent=names[index];
   hero.querySelector(".hero-feature-link").dataset.category=["Necklaces","Rings","Earrings","Necklaces","Necklaces"][index];
 }
 function schedule(){
   clearTimeout(timer);
   const running=!paused&&!hover&&!focus&&!document.hidden&&!reduced.matches;
   play.textContent=paused?"▶":"Ⅱ";
   play.setAttribute("aria-label",paused?"Play featured slideshow":"Pause featured slideshow");
   progress.style.animation="none";
   void progress.offsetWidth;
   if(running){
     progress.style.animation="heroProgress 5s linear forwards";
     timer=setTimeout(()=>{show(index+1);schedule()},5000);
   }
 }
 function go(n){show(n);schedule()}
 dots.forEach((dot,i)=>dot.onclick=()=>go(i));
 hero.querySelector(".hero-prev").onclick=()=>go(index-1);
 hero.querySelector(".hero-next").onclick=()=>go(index+1);
 play.onclick=()=>{paused=!paused;schedule()};
 hero.addEventListener("mouseenter",()=>{hover=true;schedule()});
 hero.addEventListener("mouseleave",()=>{hover=false;schedule()});
 hero.addEventListener("focusin",()=>{focus=true;schedule()});
 hero.addEventListener("focusout",e=>{if(!hero.contains(e.relatedTarget)){focus=false;schedule()}});
 hero.addEventListener("keydown",e=>{
   if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();go(index+(e.key==="ArrowRight"?1:-1))}
 });
 let start;
 hero.addEventListener("touchstart",e=>{start=e.changedTouches[0].screenX},{passive:true});
 hero.addEventListener("touchend",e=>{
   const delta=e.changedTouches[0].screenX-start;
   if(Math.abs(delta)>45)go(index+(delta<0?1:-1));
 },{passive:true});
 document.addEventListener("visibilitychange",schedule);
 reduced.addEventListener("change",schedule);
 show(0);schedule();
})();


