(() => {
 const root=document.querySelector(".philosophy-explorer");
 if(!root)return;
 const tabs=[...root.querySelectorAll("[role=tab]")];
 const panel=root.querySelector("[role=tabpanel]");
 const stories=[
  {title:"Sculptural design",description:"Discover curved bands and sparkling settings designed to make a ring feel distinctly yours.",image:"assets/halo-ring.jpg",alt:"Gold-tone halo ring",category:"Rings"},
  {title:"Details worth a closer look",description:"Explore pavé details and polished curves that catch the light in a pair of hoops.",image:"assets/diamond-hoops.jpg",alt:"Pavé hoop earrings",category:"Earrings"},
  {title:"Celebrate in layers",description:"Pair a statement ring with coordinating bangles for a celebration-ready look.",image:"assets/gold-collection.jpg",alt:"Gold-tone jewellery assortment",category:"Bracelets"}
 ];
 function select(i,focus=false){
   const story=stories[i];
   tabs.forEach((tab,n)=>{tab.setAttribute("aria-selected",String(n===i));tab.tabIndex=n===i?0:-1});
   panel.setAttribute("aria-labelledby",tabs[i].id);
   const image=panel.querySelector("img");
   image.src=story.image;image.alt=story.alt;
   panel.querySelector(".philosophy-title").textContent=story.title;
   panel.querySelector(".philosophy-description").textContent=story.description;
   const link=panel.querySelector(".philosophy-link");
   link.dataset.category=story.category;
   link.textContent="Explore "+story.category.toLowerCase()+" ↗";
   panel.classList.remove("story-enter");
   void panel.offsetWidth;
   panel.classList.add("story-enter");
   if(focus)tabs[i].focus();
 }
 tabs.forEach((tab,i)=>{
   tab.onclick=()=>select(i);
   tab.onkeydown=e=>{
     if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
       e.preventDefault();select((i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length,true);
     }
     if(e.key==="Home"||e.key==="End"){e.preventDefault();select(e.key==="Home"?0:tabs.length-1,true)}
   };
 });
})();
