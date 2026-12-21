(()=>{"use strict";
const q=s=>document.querySelector(s), key="forma07-radar-visitante-v1", empty=()=>({offers:[],samples:[]});
const pending=new URLSearchParams(location.search);
if(pending.has("code")||pending.has("error")||pending.has("error_description")){
 let wanted=false;try{wanted=sessionStorage.getItem("forma07-radar-oauth")==="1";if(wanted)sessionStorage.removeItem("forma07-radar-oauth");}catch{}
 if(wanted){location.replace(new URL("./cuenta.html"+location.search+location.hash,location.href));return;}
}
function read(){try{const d=JSON.parse(localStorage.getItem(key));return d&&Array.isArray(d.offers)&&Array.isArray(d.samples)?d:empty();}catch{return empty();}}
function save(state){localStorage.setItem(key,JSON.stringify(state));}
// Visitors read a public summary, never an upstream API or API key.
let snapshot;
async function loadSnapshot(){
 if(!snapshot){
  const readJson=url=>fetch(url,{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(8500)}).then(async r=>r.ok?await r.json():null).catch(()=>null);
  const valid=d=>d?.version===1&&d.provider==="CompsAPI"&&d.products&&typeof d.products==="object";
  const recent=d=>Math.max(0,...Object.values(d.products).map(v=>Date.parse(v?.checkedAt)||0));
  snapshot=Promise.all([readJson("./vinted-margen.json"),readJson("https://raw.githubusercontent.com/neuville11-lab/forma07/main/radar/vinted-margen.json")])
   .then(found=>found.filter(valid).sort((a,b)=>recent(b)-recent(a))[0]??null);
 }
 const data=await snapshot;
 if(!data)snapshot=null;
 return data;
}
async function market(sku,data){
 if(data===undefined)data=await loadSnapshot();
 const v=data?.version===1&&data.provider==="CompsAPI"&&Object.hasOwn(data.products||{},sku)?data.products[sku]:null;
 const date=Date.parse(v?.checkedAt),age=Date.now()-date;
 if(!Number.isFinite(date)||age<0||age>30*86400000||!v.sizes||typeof v.sizes!=="object")return null;
 const sizes={};
 for(const [size,e] of Object.entries(v.sizes)){
  if(!/^\d{2}(?:\.\d{1,2})?$/.test(size)||!Number.isInteger(e?.count)||e.count<0)continue;
  const possible=Number.isInteger(e.possible)&&e.possible>0&&e.possible<=1000?e.possible:0;
  if(e.count<5)sizes[size]={count:e.count,possible};
  else if(Number.isFinite(e.mean)&&e.mean>0)sizes[size]={count:e.count,mean:e.mean,possible};
 }
 return {checkedAt:v.checkedAt,sizes};
}
const eur=new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR"});
const toCents=n=>Math.round(n*100);
const node=(tag,value,cls)=>{const e=document.createElement(tag);if(value)e.textContent=value;if(cls)e.className=cls;return e;};
async function rankCatalogue(){
 const status=q("#market-state"),list=q("#market-ranks");
 if(!status||!list)return;
 const models=(window.FORMA07_RADAR_CATALOG||[]).filter(m=>Array.isArray(m.offers)&&m.offers.length);
 if(!models.length){status.textContent="No se ha podido cargar el catálogo.";return;}
 const data=await loadSnapshot();
 if(!data||data.version!==1||data.provider!=="CompsAPI"){status.textContent="No se ha podido cargar la muestra de Vinted. No hay un veredicto disponible.";return;}
 let queried=0,withSales=0,valued=0;
 const positives=[];
 for(const m of models){
  const report=await market(m.sku,data);
  if(!report)continue;queried++;
  const quotes=new Map();
  for(const entry of m.offers){
   let p;try{p=window.Force07ProductLink.product(entry[3]);}catch{continue;}
   if(p.sku!==m.sku||!p.viaCatalog||!Number.isFinite(p.shipping)||p.shipping<0)continue;
   for(const size of p.sizes){
    if(!size.available||!Number.isFinite(size.price)||size.price<=0)continue;
    const cost=toCents(size.price)+toCents(p.shipping);
    if(!quotes.has(size.size)||quotes.get(size.size).cost>cost)quotes.set(size.size,{shop:p.shop,cost});
   }
  }
  for(const [size,sales] of Object.entries(report.sizes)){
   if(sales.count<5||!Number.isFinite(sales.mean))continue;
   withSales++;
   const quote=quotes.get(size);if(!quote)continue;valued++;
   const resale=toCents(sales.mean);
   if(resale>quote.cost)positives.push({m,size,...quote,resale,net:resale-quote.cost,count:sales.count});
  }
 }
 positives.sort((a,b)=>b.net-a.net||b.count-a.count||a.m.sku.localeCompare(b.m.sku)||Number(a.size)-Number(b.size));
 const coverage=queried+" de "+models.length+" referencias con consulta reciente. "+valued+(valued===1?" talla comparada con envío conocido.":" tallas comparadas con envío conocido.");
 const summary=positives.length?positives.length+(positives.length===1?" talla con margen positivo estimado.":" tallas con margen positivo estimado."):valued?"Ninguna de las tallas comparadas deja margen positivo.":"Todavía no hay tallas con datos suficientes para dar un veredicto.";
 status.textContent=summary+" "+coverage+(withSales>valued?" Hay tallas con ventas suficientes pero sin un coste de compra con envío confirmado.":"")+(queried<models.length?" Las referencias pendientes no se cuentan como no rentables.":"");
 for(const r of positives){
  const card=node("li"), link=node("a","Ver ficha y ofertas ↗");link.href="../?sku="+encodeURIComponent(r.m.sku)+"&size="+encodeURIComponent(r.size)+"#precios";
  card.append(node("strong","Nike Air Force 1 ’07 · "+r.m.title),node("p",r.m.sku+" · EU "+r.size.replace(".",",")),node("p","+"+eur.format(r.net/100)+" de margen estimado","rank-badge"),node("p",eur.format(r.cost/100)+" en "+r.shop+" con envío estimado"),node("p",eur.format(r.resale/100)+" de media · "+r.count+" ventas"),link);
  list.append(card);
 }
 list.hidden=!positives.length;
}
void rankCatalogue();
function offersFor(model){
 const quotes=new Map();
 for(const entry of model.offers){
  let p;try{p=window.Force07ProductLink.product(entry[3]);}catch{continue;}
  if(p.sku!==model.sku||!p.viaCatalog)continue;
  const ship=Number.isFinite(p.shipping)&&p.shipping>=0?toCents(p.shipping):null;
  for(const s of p.sizes){
   if(!s.available||!Number.isFinite(s.price)||s.price<=0)continue;
   const buy=toCents(s.price),cost=ship===null?null:buy+ship;
   const row={shop:p.shop,buy,ship,cost,url:p.url},old=quotes.get(s.size)||[];
   quotes.set(s.size,[...old,row]);
  }
 }
 return quotes;
}
let activeSnapshot;
function loadActive(){
 if(!activeSnapshot){
  const read=url=>fetch(url,{credentials:"omit",cache:"no-cache",signal:AbortSignal.timeout(6500)})
   .then(async r=>r.ok?await r.json():null).then(d=>d?.version===1&&d.market==="es"&&d.products?d.products:null).catch(()=>null);
  activeSnapshot=Promise.all([read("./vinted-activos.json"),read("https://raw.githubusercontent.com/neuville11-lab/forma07/main/radar/vinted-activos.json")]).then(all=>{
   const sources=all.filter(Boolean);if(!sources.length)return null;
   const merged=Object.create(null);
   for(const source of sources)for(const [sku,entry] of Object.entries(source)){
    if(Number.isFinite(Date.parse(entry?.checkedAt))&&(!merged[sku]||Date.parse(entry.checkedAt)>Date.parse(merged[sku].checkedAt)))merged[sku]=entry;
   }
   return merged;
  });
 }
 return activeSnapshot;
}
function renderAsks(panel,model,size,data){
 const entry=data&&Object.hasOwn(data,model.sku)?data[model.sku]:null;
 const date=Date.parse(entry?.checkedAt),age=Date.now()-date;
 const row=age>=0&&age<8*86400000?entry.sizes?.[size]:null;
 const name=node("h4","Precios anunciados en Vinted");
 const source=node("a","Buscar por modelo en Vinted ↗");
 const searchName=model.sku==="CW2288-111"?"Nike Air Force 1 blancas":model.sku==="CW2288-001"?"Nike Air Force 1 negras":"Nike Air Force 1 "+model.title;
 source.href="https://www.vinted.es/catalog?search_text="+encodeURIComponent(searchName);
 source.target="_blank";source.rel="noopener noreferrer";
 panel.replaceChildren(name);
 const linksFor=(examples,method=false)=>{
  const links=node("ul");
  for(const r of Array.isArray(examples)?examples.slice(0,5):[]){
   let u;try{u=new URL(r.url);}catch{continue;}
   if(u.origin!=="https://www.vinted.es"||!/^\/items\/\d+/.test(u.pathname)||!Number.isFinite(r.price))continue;
   const it=node("li"),a=node("a",eur.format(r.price)+" · Ver anuncio ↗");
   a.href=u.href;a.target="_blank";a.rel="noopener noreferrer";it.append(a);
   if(Number.isSafeInteger(r.favourites))it.append(document.createTextNode(" · "+r.favourites+" "+(r.favourites===1?"favorito":"favoritos")));
   if(method&&r.evidence==="photo_label")it.append(document.createTextNode(" · Referencia leída en la foto"));
   links.append(it);
  }
  return links;
 };
 if(!data)panel.append(node("p","No se han podido cargar los anuncios. Puedes abrir la búsqueda en Vinted."));
 else if(!Number.isFinite(date)||age<0||age>=8*86400000)panel.append(node("p","Aún no tenemos una consulta reciente de anuncios para esta referencia."));
 else if(!Number.isInteger(row?.count)||row.count<1||!Number.isFinite(row.min)||!Number.isFinite(row.median))panel.append(node("p","No pudimos verificar anuncios de este modelo y talla en la última consulta."));
 else {
  const values=node("div",null,"picker-metrics");
  for(const [label,value] of [["Desde",eur.format(row.min)],["Mediana",eur.format(row.median)],["Anuncios comparables",String(row.count)]]){
   const p=node("p");p.append(node("strong",value),node("small",label));values.append(p);
  }
  panel.append(values);
  const links=linksFor(row.examples,true);if(links.children.length)panel.append(links);
 }
 const possible=linksFor(row?.possible);
 if(possible.children.length)panel.append(node("h4","Parecidos por título, sin confirmar"),node("p","Coinciden en modelo, color y talla, pero no se pudo verificar la variante en la foto. No cuentan para la mediana."),possible);
 if(row?.count||possible.children.length)panel.append(node("p","Precios pedidos por vendedores, sin envío ni protección al comprador. Los favoritos indican interés, no ventas."));
 if(Number.isFinite(date)&&age>=0&&age<8*86400000)panel.append(node("p","Consulta: "+new Intl.DateTimeFormat("es-ES",{dateStyle:"medium",timeStyle:"short",timeZone:"Europe/Madrid"}).format(date)+". Mismo modelo, talla y estado: nuevo con etiquetas."));
 panel.append(source);
}
function mountPicker(){
 const grid=q("#picker-grid"),search=q("#picker-search"),more=q("#picker-more");
 if(!grid||!search||!more)return;
 const detail=q("#picker-detail"),title=q("#picker-selected"),sizes=q("#picker-sizes"),out=q("#picker-result"),count=q("#picker-count");
 const normalize=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
 const items=(window.FORMA07_RADAR_CATALOG||[]).filter(m=>Array.isArray(m.offers)&&m.offers.length);
 let selected=null,limit=8,revision=0;
 function photo(m,selectedPhoto=false){
  const value=window.FORMA07_ORIGINALS?.[m.sku]?.photo;
  let u;try{u=new URL(value);if(u.protocol!=="https:"||u.username||u.password||u.port)throw Error();}catch{return node("span","Sin foto","picker-placeholder");}
  const img=node("img");img.src=u.href;img.alt=selectedPhoto?"Nike Air Force 1 ’07 · "+m.title:"";img.loading=selectedPhoto?"eager":"lazy";img.decoding="async";img.referrerPolicy="no-referrer";
  img.addEventListener("error",()=>img.replaceWith(node("span","Sin foto","picker-placeholder")),{once:true});return img;
 }
 function render(){
  const terms=normalize(search.value).split(/\s+/).filter(Boolean);
  const hits=items.filter(m=>terms.every(t=>normalize("Nike Air Force 1 "+m.title+" "+m.sku).includes(t)));
  count.textContent=hits.length?hits.length+(hits.length===1?" modelo disponible":" modelos disponibles"):items.length?"No hay modelos para esa búsqueda.":"No se ha podido cargar el catálogo.";
  grid.replaceChildren();
  for(const m of hits.slice(0,limit)){
   const b=node("button",null,"picker-card");b.type="button";b.dataset.sku=m.sku;
   b.setAttribute("aria-pressed",String(selected===m.sku));
   b.append(photo(m),node("strong",m.title),node("small",m.sku));
   b.addEventListener("click",()=>choose(m));grid.append(b);
  }
  more.hidden=hits.length<=limit;
 }
 async function compare(m,size,quotes){
  const request=++revision;
  for(const b of sizes.children)b.setAttribute("aria-pressed",String(b.dataset.size===size));
  const options=quotes.get(size);
  const known=options.filter(r=>r.cost!==null).sort((a,b)=>a.cost-b.cost);
  const quote=known[0]??[...options].sort((a,b)=>a.buy-b.buy)[0];
  const price=n=>eur.format(n/100);
  const quoteText=quote.cost===null?"Precio en "+quote.shop+": "+price(quote.buy)+". Envío sin confirmar.":"Mejor total con envío conocido: "+price(quote.cost)+" en "+quote.shop+" ("+price(quote.buy)+" + "+price(quote.ship)+" de envío a Península).";
  const asks=node("section",null,"ask-market"), sold=node("section");
  asks.append(node("h4","Precios anunciados en Vinted"),node("p","Cargando anuncios de esta talla…"));
  sold.append(node("p","Cargando ventas verificadas…"));
  out.replaceChildren(node("p",quoteText),asks,sold);
  void loadActive().then(data=>{if(request===revision)renderAsks(asks,m,size,data);});
  const current=await market(m.sku);
  if(request!==revision)return;
  const sale=current?.sizes?.[size];
  sold.replaceChildren(node("h4","Ventas verificadas"));
  if(!sale||sale.count<5){sold.append(node("strong","Sin datos suficientes para estimar la rentabilidad"),node("p",current?(sale?.count??0)+" de 5 ventas verificadas necesarias de este modelo y talla, nuevas con etiquetas, en 90 días.":"Aún no hay una consulta reciente de ventas verificadas para esta referencia."));}
  else{
   const avg=toCents(sale.mean),net=quote.cost===null?null:avg-quote.cost;
   sold.append(node("strong",net===null?"Falta confirmar el envío":net>0?"Deja margen según la muestra":"No deja margen según la muestra"));
   const metrics=node("div",null,"picker-metrics");
   const metric=(label,value)=>{const p=node("p");p.append(node("strong",value),node("small",label));return p;};
   metrics.append(metric("Media en Vinted",price(avg)),metric("Ventas verificadas",String(sale.count)));
   if(net!==null)metrics.append(metric("Margen estimado", (net>0?"+":"")+price(net)));
   sold.append(metrics,node("p","Ventas de los últimos 90 días, misma referencia y talla, nuevas con etiquetas. El margen no incluye embalaje, servicios opcionales ni impuestos."));
  }
  const link=node("a","Ver ficha y ofertas ↗");link.href="../?sku="+encodeURIComponent(m.sku)+"&size="+encodeURIComponent(size)+"#precios";out.append(link);
 }
 function choose(m){
  selected=m.sku;++revision;
  for(const b of grid.children)b.setAttribute("aria-pressed",String(b.dataset.sku===selected));
  const quotes=offersFor(m);
  title.textContent=m.title+" · "+m.sku;q("#picker-photo").replaceChildren(photo(m,true));detail.hidden=false;detail.style.scrollMarginTop="12px";
  sizes.replaceChildren();out.replaceChildren(node("p",quotes.size?"Toca tu talla EU para ver la comparación.":"No hay tallas disponibles confirmadas para este modelo."));
  for(const size of [...quotes.keys()].sort((a,b)=>+a-+b)){
   const b=node("button",size.replace(".",","));b.type="button";b.dataset.size=size;b.setAttribute("aria-pressed","false");
   b.addEventListener("click",()=>void compare(m,size,quotes));sizes.append(b);
  }
  detail.scrollIntoView({block:"start"});sizes.querySelector("button")?.focus({preventScroll:true});
 }
 search.addEventListener("input",()=>{limit=8;render();});
 more.addEventListener("click",()=>{const offset=limit;limit+=8;render();grid.children[offset]?.focus();});
 render();
}
mountPicker();

async function draft(data){
 const out=q("#draft-status");if(!data)return;
 const t=[data.title,"Referencia: "+data.sku,"Tienda: "+data.shop,"Compra: "+(data.buy/100).toFixed(2)+" EUR","Gastos: "+(data.expenses/100).toFixed(2)+" EUR"].join("\n");
 try{await navigator.clipboard.writeText(t);out.textContent="Datos de compra copiados.";}catch{out.textContent=t;}
}
if(window.RentavioRadar)void window.RentavioRadar.mountGuest(draft,{read,save,market,product:window.Force07ProductLink.product});
else q("#radar-host").textContent="No se ha podido abrir el radar. Recarga para intentarlo de nuevo.";
})();