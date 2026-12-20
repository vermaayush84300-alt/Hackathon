(() => {
 const root=document.querySelector(".craft-studio");
 if(!root)return;
 const buttons=[...root.querySelectorAll("[data-craft]")];
 const pieces=[
  {id:20,image:"assets/temple-gold-set.png",alt:"Gold-tone temple necklace and earrings",text:"Discover the intricate motifs and layered silhouettes of our bridal jewellery edit."},
  {id:1,image:"assets/halo-ring.jpg",alt:"Gold-tone halo ring",text:"Explore the curved band and sparkling halo setting of this statement ring."},
  {id:15,image:"assets/gold-locket-necklaces.webp",alt:"Gold-tone locket necklaces",text:"Discover round pendant lockets with a polished finish and a blue stone accent."}
 ];
 buttons.forEach((button,i)=>button.onclick=()=>{
   const p=pieces[i];
   buttons.forEach((b,n)=>b.setAttribute("aria-pressed",String(i===n)));
   const image=root.querySelector(".craft-visual img");
   image.src=p.image;image.alt=p.alt;
   root.querySelector(".craft-description").textContent=p.text;
   root.querySelector(".craft-preview").dataset.preview=p.id;
 });
})();
