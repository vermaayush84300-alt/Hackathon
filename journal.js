(() => {
 const root=document.querySelector(".journal-stories");
 if(!root)return;
 const buttons=[...root.querySelectorAll("[data-journal]")];
 const feature=root.querySelector(".journal-feature");
 const stories=[
  ["The most beautiful things are the ones that ","become yours.","Find a ring that feels personal, from subtle settings to statement silhouettes.","Rings"],
  ["A necklace can tell ","your story.","Discover delicate chains and ornate sets to layer for celebrations or everyday wear.","Necklaces"],
  ["A little sparkle can change ","the whole look.","Explore hoops and drops to finish your outfit with a touch of jewellery.","Earrings"]
 ];
 function select(i){
   const [quote,emphasis,description,category]=stories[i];
   buttons.forEach((b,n)=>b.setAttribute("aria-pressed",String(n===i)));
   feature.querySelector(".journal-quote").textContent=quote;
   feature.querySelector(".journal-emphasis").textContent=emphasis;
   feature.querySelector(".journal-description").textContent=description;
   const link=feature.querySelector(".journal-link");
   link.dataset.category=category;
   link.textContent="Explore "+category.toLowerCase()+" ↗";
   feature.classList.remove("story-enter");
   void feature.offsetWidth;
   feature.classList.add("story-enter");
 }
 buttons.forEach((button,i)=>button.onclick=()=>select(i));
})();
