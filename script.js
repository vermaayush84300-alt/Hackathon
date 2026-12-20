const products = [
 {id:1,name:"Solstice Halo Ring",cat:"Rings",price:28900,tag:"BEST LOVED",img:"assets/halo-ring.jpg"},
 {id:2,name:"Heritage Necklace Set",cat:"Necklaces",price:82400,tag:"HERITAGE EDIT",img:"assets/heritage-necklace.jpg"},
 {id:3,name:"Astra Pavé Hoops",cat:"Earrings",price:17600,tag:"NEW ARRIVAL",img:"assets/diamond-hoops.jpg"},
 {id:4,name:"Celeste Diamond Ring",cat:"Rings",price:38900,tag:"SIGNATURE",img:"assets/diamond-ring.jpg"},
 {id:5,name:"Golden Hour Bangles",cat:"Bracelets",price:31900,tag:"THE GOLD EDIT",img:"assets/gold-collection.jpg"},
 {id:6,name:"Solstice Signet",cat:"Rings",price:28900,tag:"BEST LOVED",img:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=88"},
 {id:7,name:"Serein Pendant",cat:"Necklaces",price:22400,tag:"NEW ARRIVAL",img:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=88"},
 {id:8,name:"Astra Sculpted Hoops",cat:"Earrings",price:17600,tag:"",img:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=88"},
 {id:9,name:"Mira Pearl Drops",cat:"Earrings",price:19800,tag:"LIMITED",img:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=88"},
 {id:10,name:"The Line Necklace",cat:"Necklaces",price:31900,tag:"EDITOR'S PICK",img:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=88"},
 {id:11,name:"Forma Eternity Band",cat:"Rings",price:26500,tag:"",img:"https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=88"},
 {id:12,name:"Solara Chain",cat:"Necklaces",price:24700,tag:"NEW ARRIVAL",img:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=88"},
 {id:13,name:"Noa Statement Ring",cat:"Rings",price:34200,tag:"",img:"https://images.unsplash.com/photo-1608042314453-ae338d80c427?auto=format&fit=crop&w=900&q=88"},
 {id:14,name:"Celeste Diamond Band",cat:"Rings",price:38900,tag:"SIGNATURE",img:"https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=88"},
 {id:15,name:"Gold Locket Necklace Set",cat:"Necklaces",price:29500,tag:"TIMELESS",img:"assets/gold-locket-necklaces.webp"},
 {id:16,name:"Orla Gold Drops",cat:"Earrings",price:21200,tag:"JUST IN",img:"https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=88"},
 {id:17,name:"Élan Cuff",cat:"Bracelets",price:26900,tag:"",img:"https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=88"},
 {id:18,name:"Nocturne Silver Set",cat:"Necklaces",price:36800,tag:"NEW ARRIVAL",img:"assets/silver-ornament-set.png"},
 {id:19,name:"Ivory Filigree Set",cat:"Necklaces",price:42500,tag:"NEW ARRIVAL",img:"assets/silver-filigree-set.png"},
 {id:20,name:"Temple Gold Bridal Set",cat:"Necklaces",price:98500,tag:"HERITAGE EDIT",img:"assets/temple-gold-set.png"}
];
// Clear catalogue names and descriptions for the product details panel.
const productDetails=[
 ["Gold-Tone Halo Ring","A gold-tone ring with a round cluster of sparkling stones and curved band details."],
 ["Purple Accent Heritage Necklace Set","Layered statement necklaces with purple accents and coordinating earrings."],
 ["Pavé Hoop Earrings","Sculptural gold-tone hoops with rows of sparkling pavé stones."],
 ["Diamond-Style Twist Ring","A statement ring featuring a bright centre stone and intertwined band details."],
 ["Gold-Tone Bangle Collection","A selection of gold-tone bangles styled with coordinating jewellery."],
 ["Classic Signet Ring","A signet-style ring with a bold, polished silhouette."],
 ["Gold Pendant Necklace","A pendant necklace with a delicate chain, styled for everyday wear."],
 ["Sculpted Hoop Earrings","A pair of sculptural hoop earrings with a smooth curved profile."],
 ["Pearl Drop Earrings","Drop earrings with pearl-inspired accents and an elegant finish."],
 ["Minimal Line Necklace","A streamlined necklace designed around a simple linear silhouette."],
 ["Eternity-Style Ring Band","A continuous band design with repeating decorative details."],
 ["Gold-Tone Chain Necklace","A chain necklace with a warm gold-tone finish."],
 ["Statement Ring","A bold ring designed to stand out with its sculptural setting."],
 ["Diamond-Style Ring Band","A sparkling ring band with prominent stone and metal details."],
 ["Gold Locket Necklace Set","Gold-tone pendant necklaces featuring round lockets and a blue stone accent."],
 ["Blue Drop Earrings","A pair of blue drop earrings suspended from gold-tone hooks."],
 ["Sculpted Cuff Bracelet","A cuff-style bracelet with a sculptural finish."],
 ["Silver-Tone Ornament Set","An ornate silver-tone set with repeating leaf and polished bead motifs."],
 ["Silver Filigree Necklace Set","An intricate silver-tone filigree necklace with coordinating drop earrings."],
 ["Temple-Style Bridal Jewellery Set","An ornate gold-tone temple-style necklace with matching jhumka earrings and decorative accents."]
];
products.forEach((p,i)=>{[p.name,p.description]=productDetails[i]});
const fmt=n=>"₹"+n.toLocaleString("en-IN");
function readSaved(key){
 try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return []}
}
function saveItems(key,items){try{localStorage.setItem(key,JSON.stringify(items))}catch{}}
const wishes=new Set(readSaved("elvera-wishes"));
let bag=readSaved("elvera-bag").map(id=>products.find(p=>p.id===id)).filter(Boolean), observer;
const grid=document.getElementById("productGrid");
let currentFilter="All",currentQuery="",sortMode="featured";
function observe(){if(observer)observer.disconnect();observer=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");observer.unobserve(en.target)}}),{threshold:.08});document.querySelectorAll(".reveal-section,.product-card.reveal").forEach(el=>observer.observe(el));}
function render(filter="All",q=""){
 currentFilter=filter;currentQuery=q;
 const list=products.filter(p=>(filter==="All"||p.cat===filter)&&(p.name+" "+p.cat).toLowerCase().includes(q.toLowerCase()));
 if(sortMode==="price-low")list.sort((a,b)=>a.price-b.price);
 if(sortMode==="price-high")list.sort((a,b)=>b.price-a.price);
 if(sortMode==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
 grid.innerHTML=list.length?list.map(p=>`<article class="product-card reveal"><div class="product-image"><button class="product-open" data-preview="${p.id}" aria-label="View details for ${p.name}"><img loading="lazy" src="${p.img}" alt="${p.name}" onerror="this.style.display='none';this.parentElement.parentElement.classList.add('image-fallback')"></button><span class="product-tag">${p.tag||"ELVÉRA ATELIER"}</span><button class="wish ${wishes.has(p.id)?"liked":""}" aria-pressed="${wishes.has(p.id)}" data-wish="${p.id}" aria-label="Save ${p.name} to wishlist">${wishes.has(p.id)?"♥":"♡"}</button></div><div class="product-info"><div class="p-cat">${p.cat.toUpperCase()}</div><div class="p-name">${p.name}</div><div class="product-bottom"><span class="p-price">${fmt(p.price)}</span><button class="card-add" data-preview="${p.id}">ADD TO BAG +</button></div></div></article>`).join(""):`<p class="empty-results">No pieces found. Try another search.</p>`;
 observe();
}
render();
function selectCategory(category){
 document.querySelectorAll(".filters button").forEach(b=>b.classList.toggle("active",b.dataset.filter===category));
 render(category);
}
document.querySelectorAll(".filters button").forEach(b=>b.onclick=()=>selectCategory(b.dataset.filter));
document.querySelectorAll("[data-category]").forEach(a=>a.addEventListener("click",()=>selectCategory(a.dataset.category)));
const bagPanel=document.getElementById("bagPanel"),searchPanel=document.getElementById("searchPanel"),scrim=document.getElementById("scrim");
function open(el){el.classList.add("open");scrim.classList.add("show")}function close(){bagPanel.classList.remove("open");searchPanel.classList.remove("open");scrim.classList.remove("show")}
document.getElementById("bagOpen").onclick=()=>open(bagPanel);document.getElementById("searchOpen").onclick=()=>open(searchPanel);document.querySelectorAll("[data-close]").forEach(b=>b.onclick=close);scrim.onclick=close;
function updateBag(){saveItems("elvera-bag",bag.map(p=>p.id));document.getElementById("bagCount").textContent=bag.length;document.getElementById("bagItems").innerHTML=bag.length?bag.map((p,i)=>`<div class="bag-line"><span>${p.name} <button data-remove="${i}" aria-label="Remove">×</button></span><b>${fmt(p.price)}</b></div>`).join(""):"Your bag is waiting for a favourite.";document.getElementById("bagTotal").textContent=fmt(bag.reduce((s,p)=>s+p.price,0))}
document.addEventListener("click",e=>{let a=e.target.closest("[data-add]");if(a){let p=products.find(x=>x.id===+a.dataset.add);bag.push(p);updateBag();toast(p.name+" added to your bag")}let r=e.target.closest("[data-remove]");if(r){bag.splice(+r.dataset.remove,1);updateBag()}let w=e.target.closest("[data-wish]");if(w){const id=Number(w.dataset.wish);
 if(wishes.has(id))wishes.delete(id);else wishes.add(id);
 saveItems("elvera-wishes",[...wishes]);
 w.classList.toggle("liked",wishes.has(id));w.setAttribute("aria-pressed",String(wishes.has(id)));w.textContent=wishes.has(id)?"♥":"♡";toast(w.classList.contains("liked")?"Saved to your wishlist":"Removed from wishlist")}});
const toastEl=document.getElementById("toast");let timer;function toast(s){toastEl.textContent=s;toastEl.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toastEl.classList.remove("show"),2200)}

document.querySelector(".hamb").onclick=()=>document.querySelector(".nav-a").classList.toggle("open");document.querySelectorAll(".nav-a a").forEach(a=>a.onclick=()=>document.querySelector(".nav-a").classList.remove("open"));
document.getElementById("newsletter").onsubmit=e=>{e.preventDefault();document.getElementById("formMessage").textContent="Thank you — you're on the list.";e.target.reset()};

// Shopping previews
const preview=document.createElement("dialog");
preview.id="previewDialog";
preview.setAttribute("aria-label","Product preview");
document.body.append(preview);
let previewQuantity=1;
function showPreview(id){
 previewQuantity=1;
 const p=products.find(item=>item.id===Number(id));
 if(!p)return;
 preview.innerHTML=`<button class="close" aria-label="Close preview">×</button><div class="preview-layout"><img src="${p.img}" alt="${p.name}"><div class="preview-copy"><p class="kicker">${p.cat.toUpperCase()} · ELVÉRA</p><h2>${p.name}</h2><p class="preview-price">${fmt(p.price)}</p><p class="preview-description">${p.description}</p><div class="preview-quantity"><span>Quantity</span><button data-quantity="-1" aria-label="Decrease quantity">−</button><span class="quantity-count">1</span><button data-quantity="1" aria-label="Increase quantity">+</button></div><button data-preview-add="${p.id}">ADD TO BAG +</button></div></div>`;
 preview.querySelector(".close").onclick=()=>preview.close();
 preview.showModal();
}
document.addEventListener("click",e=>{
 const view=e.target.closest("[data-preview]");
 if(view)showPreview(view.dataset.preview);
 const step=e.target.closest("[data-quantity]");
 if(step){
   previewQuantity=Math.min(10,Math.max(1,previewQuantity+Number(step.dataset.quantity)));
   preview.querySelector(".quantity-count").textContent=previewQuantity;
 }
 const add=e.target.closest("[data-preview-add]");
 if(add){const p=products.find(item=>item.id===Number(add.dataset.previewAdd));if(p){for(let i=0;i<previewQuantity;i++)bag.push(p);updateBag();preview.close();toast(p.name+" added to your bag")}}
});
preview.addEventListener("click",e=>{if(e.target===preview)preview.close()});
const progress=document.createElement("div");
progress.id="readingProgress";
progress.setAttribute("aria-hidden","true");
document.body.append(progress);
function updateProgress(){
 const max=document.documentElement.scrollHeight-window.innerHeight;
 progress.style.transform="scaleX("+(max>0?window.scrollY/max:0)+")";
}
window.addEventListener("scroll",updateProgress,{passive:true});
window.addEventListener("resize",updateProgress);
updateProgress();
const searchInput=document.getElementById("searchInput");
const searchResults=document.createElement("div");
searchResults.className="search-results";
searchResults.setAttribute("aria-live","polite");
searchPanel.append(searchResults);
document.getElementById("searchOpen").onclick=()=>{open(searchPanel);searchInput.focus()};
searchInput.addEventListener("input",()=>{
 const q=searchInput.value.trim().toLowerCase();
 const matches=q?products.filter(p=>(p.name+" "+p.cat).toLowerCase().includes(q)).slice(0,6):[];
 searchResults.innerHTML=q?(matches.length?matches.map(p=>`<button data-search-result="${p.id}"><img src="${p.img}" alt=""><span>${p.name}</span><small>${fmt(p.price)}</small></button>`).join(""):"<p>No matching pieces.</p>"):"";
});
searchResults.addEventListener("click",e=>{const b=e.target.closest("[data-search-result]");if(b){close();showPreview(b.dataset.searchResult)}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});

updateBag();

document.getElementById("productSort").addEventListener("change",e=>{
 sortMode=e.target.value;
 render(currentFilter,currentQuery);
});
