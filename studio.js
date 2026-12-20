(() => {
 const root=document.querySelector(".gold-studio");
 if(!root)return;
 const tabs=[...root.querySelectorAll("[role=tab]")];
 const panel=root.querySelector("[role=tabpanel]");
 const data={
   18:{percent:75,label:"75% gold",description:"18K contains 75% gold. Other metals make up the remaining 25%."},
   22:{percent:91.7,label:"91.7% gold",description:"22K contains approximately 91.7% gold. The remaining portion consists of other metals."},
   24:{percent:100,label:"Pure gold",description:"24K denotes pure gold in the karat scale. Actual product fineness can vary."}
 };
 function select(index,focus=false){
   const tab=tabs[index],karat=tab.dataset.karat,item=data[karat];
   tabs.forEach((t,i)=>{t.setAttribute("aria-selected",String(i===index));t.tabIndex=i===index?0:-1});
   panel.setAttribute("aria-labelledby",tab.id);
   panel.querySelector(".karat-medallion span").textContent=karat+"K";
   panel.querySelector(".karat-title").textContent=item.label;
   panel.querySelector(".karat-description").textContent=item.description;
   panel.querySelector(".purity-bar span").style.width=item.percent+"%";
   if(focus)tab.focus();
 }
 tabs.forEach((tab,i)=>{
   tab.onclick=()=>select(i);
   tab.onkeydown=e=>{
     if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
       e.preventDefault();select((i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length,true);
     }
   };
 });
})();
