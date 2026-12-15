
(()=>{"use strict";
const d=globalThis.FORMA07_SAVING_DATA;
if(!d)return;
const kinds={caja:"En caja",cashback:"Cashback posterior",saldo:"Vale futuro",limite:"Sin aplicar"};
const node=(tag,text,cls)=>{const a=document.createElement(tag);if(text!=null)a.textContent=text;if(cls)a.className=cls;return a;};
const link=(text,url)=>{const a=node("a",text);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;};
const euro=n=>new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR"}).format(n);
function current(e){return (!e.until||Date.now()<Date.parse(e.until))&&(!e.reviewAfter||Date.now()<Date.parse(e.reviewAfter));}
function rows(merchant,sku){return (d.shops[merchant]||[]).filter(e=>current(e)&&(!e.sku||sku===undefined||e.sku===sku));}
function row(item,price){
 const card=node("article",null,"saving-entry");
 const a=node("div",null,"saving-entry-header");
 a.append(node("span",kinds[item.tag],"saving-chip saving-"+item.tag),node("strong",item.title));
 card.append(a,node("p",item.detail));
 if(item.min&&Number.isFinite(price)&&price<item.min)card.append(node("p","El precio publicado de este par no alcanza el mínimo de "+euro(item.min)+".","saving-note"));
 if(item.until)card.append(node("p","Hasta "+new Intl.DateTimeFormat("es-ES",{dateStyle:"medium",timeZone:"Europe/Madrid"}).format(new Date(item.until))+".","saving-note"));
 card.append(link("Ver condiciones ↗",item.href));
 return card;
}
function offer(merchant,sku,price){
 const entries=rows(merchant,sku);if(!entries.length)return null;
 const block=node("details",null,"offer-saving"),summary=node("summary"),main=node("span","Ahorro extra"),types=node("span",null,"saving-summary-types");
 const tags=[...new Set(entries.map(e=>e.tag))];
 tags.forEach(t=>types.append(node("span",kinds[t],"saving-chip saving-"+t)));
 summary.append(main,types);
 const list=node("div",null,"saving-entry-list");
 entries.forEach(e=>list.append(row(e,price)));
 block.append(summary,list,node("p","Salvo precio ya rebajado en tienda, estas opciones no se restan del total mostrado.","saving-note"));
 return block;
}
globalThis.FORMA07_SAVINGS={offer};
const byId=id=>document.getElementById(id);
function guide(){
 const target=byId("saving-merchants");if(!target)return;
 const provider=byId("saving-providers");
 for(const p of d.providers){
  const card=node("article",null,"saving-provider");
  card.append(node("h3",p.brand),node("p",p.amount||"Sin cifra verificada","saving-bonus"),node("span",p.state,"saving-chip saving-saldo"),node("p",p.rule),link("Ver condiciones ↗",p.href));
  if(p.provision)card.append(document.createTextNode(" · "),link("Cómo retirar ↗",p.provision));
  provider.append(card);
 }
 byId("saving-checked").textContent=new Intl.DateTimeFormat("es-ES",{dateStyle:"long",timeZone:"UTC"}).format(new Date(d.date+"T12:00:00Z"));
 const selector=byId("saving-store-filter"),shops=Object.keys(d.shops);
 shops.forEach(name=>selector.add(new Option(name,name)));
 const requested=new URLSearchParams(location.search).get("tienda");if(shops.includes(requested))selector.value=requested;
 function draw(){
  target.replaceChildren();
  const names=selector.value?[selector.value]:shops;
  for(const name of names){
   const b=node("section",null,"saving-merchant"), heading=node("h3",name);
   b.append(heading);const entries=rows(name);
   if(entries.length){const items=node("div",null,"saving-entry-list");entries.forEach(e=>items.append(row(e)));b.append(items);}
   else b.append(node("p","Sin descuento adicional comprobado para los pares del catálogo.","saving-note"));
   target.append(b);
  }
 }
 selector.addEventListener("change",draw);draw();
}
guide();
})();
