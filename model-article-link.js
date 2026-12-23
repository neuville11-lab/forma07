"use strict";
(()=>{
 const grid=document.querySelector('#catalog-items');
 if(!grid)return;
 const addLinks=()=>{
  grid.querySelectorAll('.catalog-card').forEach(card=>{
   if(card.querySelector('.model-article-link'))return;
   const sku=card.querySelector('.catalog-code code')?.textContent?.trim();
   if(!sku||!/^[A-Z0-9]+-[A-Z0-9]+$/i.test(sku))return;
   const link=document.createElement('a');
   link.className='model-article-link';
   link.textContent='Conoce este modelo';
   link.href='./modelo/?'+new URLSearchParams({sku}).toString();
   link.setAttribute('aria-label','Conoce este modelo: '+sku);
   const cover=card.querySelector('.catalog-real-cover');
   if(cover){card.classList.add('model-article-card');cover.after(link);}else{card.prepend(link);}
  });
 };
 addLinks();
 new MutationObserver(addLinks).observe(grid,{childList:true});
})();