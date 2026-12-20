(() => {
 const form=document.getElementById("curatorForm");
 const results=document.getElementById("curatorResults");
 if(!form||!results)return;
 // Styling suggestions for each catalogue piece.
 const profiles={
  1:["wedding gift","classic bold"],
  2:["wedding festival","bold classic"],
  3:["festival everyday gift","bold delicate"],
  4:["wedding gift","bold classic"],
  5:["festival wedding","bold classic"],
  6:["work everyday gift","classic minimal"],
  7:["everyday work gift","minimal delicate"],
  8:["everyday festival","bold minimal"],
  9:["wedding work gift","delicate classic"],
  10:["work everyday","minimal"],
  11:["wedding gift work","classic minimal"],
  12:["everyday gift work","minimal classic"],
  13:["festival wedding","bold"],
  14:["wedding work gift","classic bold"],
  15:["wedding work gift","classic delicate"],
  16:["everyday festival gift","delicate bold"],
  17:["work everyday festival","minimal bold"],
  18:["festival wedding","bold classic"],
  19:["wedding festival gift","delicate classic"],
  20:["wedding festival","bold classic"]
 };
 function inBudget(price,budget){
   if(budget==="under")return price<20000;
   if(budget==="mid")return price>=20000&&price<50000;
   if(budget==="high")return price>=50000;
   return true;
 }
 function curate(){
   const occasion=document.getElementById("curatorOccasion").value;
   const style=document.getElementById("curatorStyle").value;
   const budget=document.getElementById("curatorBudget").value;
   const picks=products.filter(p=>inBudget(p.price,budget)).map(p=>{
     const [occasions,styles]=profiles[p.id]||["",""];
     const score=(occasions.split(" ").includes(occasion)?2:0)+(styles.split(" ").includes(style)?1:0);
     return {p,score};
   }).filter(item=>item.score>0).sort((a,b)=>b.score-a.score||a.p.id-b.p.id).slice(0,3);
   if(!picks.length){
     results.innerHTML='<p class="curator-empty">No pieces match these choices within your budget. Try another style or budget.</p>';
     return;
   }
   results.innerHTML='<p class="curator-result-label">YOUR RECOMMENDED PIECES</p><div class="curator-grid">'+picks.map(({p})=>
     `<article class="curator-card"><button class="curator-image" data-preview="${p.id}" aria-label="View ${p.name} details"><img src="${p.img}" alt="${p.name}" loading="lazy"></button><div class="curator-card-copy"><h3>${p.name}</h3><div><span>${fmt(p.price)}</span><button class="card-add" data-preview="${p.id}">ADD TO BAG +</button></div></div></article>`
   ).join("")+'</div>';
 }
 form.addEventListener("submit",e=>{e.preventDefault();curate()});
 curate();
})();
