
(()=>{"use strict";
const d=globalThis.FORMA07_SAVING_DATA;
if(!d)return;
const kinds={caja:"En caja",posible:"Descuento posible",cashback:"Cashback posterior",saldo:"Vale futuro",limite:"Sin aplicar"};
const node=(tag,text,cls)=>{const a=document.createElement(tag);if(text!=null)a.textContent=text;if(cls)a.className=cls;return a;};
const link=(text,url)=>{const a=node("a",text);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;};
const euro=n=>new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR"}).format(n);
function current(e){return (!e.until||Date.now()<Date.parse(e.until))&&(!e.reviewAfter||Date.now()<Date.parse(e.reviewAfter));}
function rows(merchant,sku){return (d.shops[merchant]||[]).filter(e=>current(e)&&(!e.sku||sku===undefined||e.sku===sku));}
const cents=n=>Math.round(n*100)/100;
function estimate(item,price){
 if(!Number.isFinite(price)||price<=0||(item.min&&price<item.min))return null;
 const box=node("div",null,"saving-estimate");
 const metric=(label,value)=>{const a=node("div");a.append(node("span",label),node("strong",euro(value)));box.append(a);};
 if(item.shippingFree){metric("Total estimado con FLX y envío estándar",price);return box;}
 const c=item.calc;if(!c)return null;
 if(c.rates){
  for(const {rate,label} of c.rates){
   const cashback=cents(price/1.21*rate/100);
   metric(label+" · podrías recuperar",cashback);
   metric(label+" · coste tras cashback",cents(price-cashback));
  }
  box.append(node("small","Simulación del producto sin portes, sobre base sin IVA (21 %). Solo si el portal valida la compra; pagas el precio completo en caja."));
  return box;
 }
 const discount=c.fixed??cents(price*c.percent/100);
 if(discount>=price)return null;
 metric("Producto si la cesta aplica el descuento",cents(price-discount));
 box.append(node("small","Estimación sin portes. No se aplica al precio anunciado ni se suma a otros cupones o cashback."));
 return box;
}
function row(item,price){
 const card=node("article",null,"saving-entry");
 const a=node("div",null,"saving-entry-header");
 a.append(node("span",item.flag||kinds[item.tag],"saving-chip saving-"+(item.flag?"limite":item.tag)),node("strong",item.brand?item.brand+" · "+item.title:item.title));
 card.append(a,node("p",item.detail));
 if(item.min&&Number.isFinite(price)&&price<item.min)card.append(node("p","El precio publicado de este par no alcanza el mínimo de "+euro(item.min)+".","saving-note"));
 if(item.until)card.append(node("p","Hasta "+new Intl.DateTimeFormat("es-ES",{dateStyle:"medium",timeZone:"Europe/Madrid"}).format(new Date(item.until))+".","saving-note"));
 const scenario=estimate(item,price);if(scenario)card.append(scenario);
 card.append(link("Ver condiciones ↗",item.href));
 return card;
}
function grouped(entries,price){
 const known=entries.filter(e=>e.brand&&e.rate).sort((a,b)=>b.rate-a.rate);
 const extra=entries.filter(e=>e.brand&&!e.rate);
 const plain=entries.filter(e=>!e.brand);
 const list=node("div",null,"saving-entry-list");
 plain.forEach(e=>list.append(row(e,price)));
 if(known.length||extra.length){
  const block=node("section",null,"cashback-comparison");
  block.append(node("strong","Compara cashback"),node("p","Elige un solo portal. Ordenado por tasa publicada. El importe depende de las condiciones de tu compra; no se descuenta en caja.","saving-note"));
  if(known.length){
   const ranked=node("ol",null,"cashback-ranked");
   known.slice(0,3).forEach(e=>{const li=node("li");li.append(row(e,price));ranked.append(li);});
   block.append(ranked);
  }
  if(extra.length||known.length>3){
   const other=node("details",null,"cashback-alternatives");
   const hasBlack=extra.some(e=>e.brand==="BestPrice");
   other.append(node("summary",hasBlack?"Más opciones, incluido BestPrice Negro":"Más opciones y condiciones"));
   const rest=node("div",null,"saving-entry-list");
   [...known.slice(3),...extra].forEach(e=>rest.append(row(e,price)));other.append(rest);block.append(other);
  }
  list.append(block);
 }
 return list;
}
function offer(merchant,sku,price){
 const entries=rows(merchant,sku);if(!entries.length)return null;
 const block=node("details",null,"offer-saving"),summary=node("summary"),main=node("span","Ahorro extra"),types=node("span",null,"saving-summary-types");
 const highlights=entries.filter(e=>e.short);
 if(entries.some(e=>e.brand)){
  if(highlights[0])types.append(node("span",highlights[0].short,"saving-chip saving-"+highlights[0].tag));
  types.append(node("span","Comparar cashback","saving-chip saving-cashback"));
 }
 else if(highlights.length)highlights.slice(0,2).forEach(e=>types.append(node("span",e.short,"saving-chip saving-"+e.tag)));
 else [...new Set(entries.map(e=>e.tag))].forEach(t=>types.append(node("span",kinds[t],"saving-chip saving-"+t)));
 summary.append(main,types);
 const list=grouped(entries,price);
 block.append(summary,list,node("p","No se suman entre sí. El precio y el orden del comparador no cambian por ahorros pendientes.","saving-note"));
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
   if(entries.length)b.append(grouped(entries));
   else b.append(node("p","Sin descuento adicional comprobado para los pares del catálogo.","saving-note"));
   target.append(b);
  }
 }
 selector.addEventListener("change",draw);draw();
}
guide();
})();
