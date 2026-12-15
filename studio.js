"use strict";
const q=s=>document.querySelector(s);
const nike='https://www.nike.com/es/t/air-force-1-07-zapatillas-n8juM1H2/';
const models=[
 {title:'Blanco / Blanco',edition:'white',art:'edition-white.webp',swatch:'linear-gradient(135deg,#fcfbf2,#d5dbca)',sku:'CW2288-111',shops:[['Nike','NI',119.99,nike+'CW2288-111'],['Foot Locker','FL',119.99,'https://www.footlocker.es/es/product/~/314101996404.html']]},
 {title:'Negro / Negro',edition:'black',art:'edition-black.webp',swatch:'linear-gradient(135deg,#544940,#0a0909)',sku:'CW2288-001',shops:[['Nike','NI',119.99,nike+'CW2288-001'],['Foot Locker','FL',119.99,'https://www.footlocker.es/product/model/nike-air-force-1-low-hombre-zapatillas/174087.html']]},
 {title:'Blanco / Negro',edition:'contrast',art:'edition-contrast.webp',swatch:'linear-gradient(135deg,#f7f5eb 0 52%,#28233c 53%)',sku:'CT2302-100',shops:[['Nike','NI',119.99,nike+'CT2302-100']]}
];
const euro=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'});
const photo=q('#render'), view=q('#toggle-view'), size=q('#size');
let active=0,chosenDetail='';
const safeURL=x=>{try {const u=new URL(x);return u.protocol==='https:'?u.href:'#';}catch{return '#';}};
function el(tag,txt,cls){const node=document.createElement(tag);if(txt)node.textContent=txt;if(cls)node.className=cls;return node;}
const details={
  toe:['Puntera','Perforaciones en la puntera','Los pequeños orificios forman el patrón de la puntera. Fíjate en cómo contrastan con el borde de piel cosida.'],
  lace:['Cordones','El pequeño detalle metálico','La placa de los cordones distingue el frontal de muchas ’07. El acabado puede variar entre referencias.'],
  sole:['Suela','La base que define el perfil','La banda de goma gruesa y la línea de costura hacen que se reconozca de lado, incluso en los colores monocromos.']
};
const frame=q('#visual'),pins=q('#pins'),controls=q('#stage-controls'),buttonText=view.querySelector('span');
const zoomButtons=[...controls.querySelectorAll('button')];
function showDetail(key,focusTarget=null){
 chosenDetail=key;
 const content=details[key]||['De cerca','La zapatilla, no la ficha.','Toca un punto para ampliar la puntera, los cordones o la suela.'];
 ['label','title','text'].forEach((part,i)=>q('#detail-'+part).textContent=content[i]);
 frame.dataset.closeup=key;
 controls.hidden=!key;pins.hidden=!!key;
 for(const b of zoomButtons)b.setAttribute('aria-pressed',String(b.dataset.zoom===key));
 view.setAttribute('aria-pressed',String(!!key));
 buttonText.textContent=key?'Vista completa':'Ver de cerca';
 q('#stage-note').textContent=key?'Detalle editorial: '+content[0].toLowerCase():'Imagen editorial · No oficial';
 if(focusTarget===true)zoomButtons.find(b=>b.dataset.zoom===key)?.focus({preventScroll:true});
 if(focusTarget===false)view.focus({preventScroll:true});
}
for(const button of pins.children)button.addEventListener('click',()=>showDetail(button.dataset.detail,true));
for(const button of zoomButtons)button.addEventListener('click',()=>showDetail(button.dataset.zoom));
view.addEventListener('click',()=>showDetail(chosenDetail?'':'toe'));
frame.addEventListener('keydown',e=>{if(e.key==='Escape'&&chosenDetail){e.preventDefault();showDetail('',false);}});
const cards=models.map((m,i)=>{
 const b=el('button',null,'model');b.type='button';b.setAttribute('aria-pressed','false');
 const swatch=el('span',null,'swatch');swatch.setAttribute('aria-hidden','true');swatch.style.setProperty('--sw',m.swatch);
 const label=el('span');label.append(el('strong',m.title),el('code',m.sku));
 b.append(swatch,label);b.addEventListener('click',()=>selectModel(i));
 q('#models').append(b);return b;
});
['38.5','39','40','40.5','41','42','42.5','43','44','44.5','45','45.5','46','47','47.5','48.5'].forEach(v=>size.add(new Option(v.replace('.',','),v)));
function renderOffers(){
 const m=models[active],wanted=size.value;q('#price-title').textContent=m.title;q('#price-sku').textContent=m.sku;
 q('#price-note').textContent=wanted?'Talla EU '+wanted.replace('.',',')+': stock no verificado. Compruébalo en la ficha de cada tienda.':m.shops.length===1?'Una tienda consultada para esta referencia. Aún no hay otro precio con el que compararla.':'Mismo código de producto en todas las tiendas. Stock por talla no verificado.';
 const list=q('#offers');list.replaceChildren();
 [...m.shops].sort((a,b)=>a[2]-b[2]).forEach(([name,initials,price,url])=>{
  const li=el('li',null,'offer'),merchant=el('div',null,'merchant'),icon=el('span',initials);icon.setAttribute('aria-hidden','true');merchant.append(icon,el('span',name));
  const link=el('a',wanted?'Ver talla':'Ver en tienda');link.href=safeURL(url);link.target='_blank';link.rel='noopener noreferrer';
  link.setAttribute('aria-label',(wanted?'Comprobar talla '+wanted.replace('.',',')+' en ':'Ver en ')+name+' (abre otra pestaña)');
  li.append(merchant,el('strong',euro.format(price)),link);list.append(li);
 });
}
function selectModel(i){
 active=i;
 const m=models[i];document.documentElement.dataset.edition=m.edition;
 cards.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));q('#hero-sku').textContent=m.sku;
 q('#stage-color').textContent=m.title;
 photo.alt='Air Force 1 ’07 en '+m.title.toLocaleLowerCase('es-ES')+', imagen editorial';
 if(!photo.src.endsWith('/'+m.art))photo.src=m.art;
 renderOffers();
}
size.addEventListener('change',renderOffers);
photo.addEventListener('error',()=>{photo.hidden=true;showDetail('');view.disabled=true;pins.hidden=true;q('#stage-note').textContent='Imagen no disponible';});
photo.addEventListener('load',()=>{photo.hidden=false;view.disabled=false;showDetail(chosenDetail);});
selectModel(0);showDetail('');
