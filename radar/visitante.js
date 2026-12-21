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
function currentActive(data,sku){
 const entry=data&&Object.hasOwn(data,sku)?data[sku]:null;
 const date=Date.parse(entry?.checkedAt),age=Date.now()-date;
 return age>=0&&age<8*86400000&&entry?.sizes&&typeof entry.sizes==="object"?entry:null;
}
function exactAsk(row){return Number.isInteger(row?.count)&&row.count>0&&Number.isFinite(row.min)&&row.min>0&&Number.isFinite(row.median)&&row.median>0;}
function possibleAsks(row){return Array.isArray(row?.possible)?row.possible.filter(r=>Number.isFinite(r?.price)&&r.price>0):[];}
const euLabel=size=>"EU "+size.replace(".",",");
const landedOffer=rows=>rows.filter(r=>Number.isSafeInteger(r.cost)&&r.cost>0).sort((a,b)=>a.cost-b.cost||a.buy-b.buy)[0];
const signedEuro=cents=>(cents>0?"+":"")+eur.format(cents/100);
function marginCents(row,offer){
 return exactAsk(row)&&Number.isSafeInteger(offer?.cost)&&offer.cost>0?toCents(row.min)-offer.cost:null;
}
function marginCard(row,offer,scale=null){
 const diff=marginCents(row,offer);
 if(diff===null)return null;
 const n=scale??Math.max(1000,Math.ceil(Math.abs(diff)/1000)*1000);
 const box=node("div",null,"margin-box "+(diff>0?"margin-positive":diff<0?"margin-negative":"margin-flat"));
 const head=node("div",null,"margin-top");
 head.append(node("strong",signedEuro(diff),"margin-net"),node("span",diff>0?"Margen bruto orientativo":diff<0?"Pérdida al igualar el anuncio":"Punto de equilibrio antes de gastos"));
 const viz=node("div",null,"margin-track"), fill=node("span",null,"margin-fill");
 viz.setAttribute("aria-hidden","true");fill.style.setProperty("--bar",Math.min(50,Math.abs(diff)/n*50)+"%");viz.append(fill);
 const axis=node("div",null,"margin-axis");axis.setAttribute("aria-hidden","true");
 axis.append(node("span",signedEuro(-n)),node("span","0 €"),node("span",signedEuro(n)));
 box.append(head,viz,axis,node("p","Si vendes por "+eur.format(row.min)+", el precio anunciado más bajo. Antes de gastos de venta.","margin-note"));
 return box;
}
function mountCoverage(items,photo,open){
 const status=q("#coverage-status"), verified=q("#coverage-verified"), similar=q("#coverage-similar"), report=q("#coverage-report");
 if(!status||!verified||!similar||!report)return;
 void loadActive().then(data=>{
  if(!data){status.textContent="No se han podido cargar los anuncios de Vinted. El selector sigue disponible.";return;}
  const exact=[],approx=[],missing=[],waiting=[],detected=[];
  for(const model of items){
   const entry=currentActive(data,model.sku);
   if(!entry){waiting.push(model);continue;}
   const quotes=offersFor(model);
   let found=0;
   for(const [size,row] of Object.entries(entry.sizes)){
    if(!/^\d{2}(?:\.\d{1,2})?$/.test(size))continue;
    const common={model,size,row,options:quotes.get(size)??[]};
    if(exactAsk(row)){exact.push({...common,min:row.min});found++;}
    const prices=possibleAsks(row);
    if(!exactAsk(row)&&prices.length){approx.push({...common,min:Math.min(...prices.map(r=>r.price)),n:prices.length});found++;}
   }
   if(found)detected.push(model);else missing.push(model);
  }
  const available=r=>Number(r.options.length>0);
  const order=(a,b)=>available(b)-available(a)||a.model.title.localeCompare(b.model.title,"es")||Number(a.size)-Number(b.size);
  exact.sort(order);approx.sort(order);
  const scale=Math.max(1000,Math.ceil(Math.max(0,...exact.map(r=>Math.abs(marginCents(r.row,landedOffer(r.options))??0)))/1000)*1000);
  const queried=detected.length+missing.length;
  const n=(amount,one,many)=>amount+" "+(amount===1?one:many);
  status.textContent=n(exact.length,"talla con anuncios comprobados","tallas con anuncios comprobados")+" · "+queried+" de "+items.length+" modelos consultados recientemente. Son precios anunciados, no ventas.";
  if(!exact.length)verified.append(node("p","Aún no hay coincidencias exactas. Si hay parecidos, aparecen más abajo."));
  const card=(r,possible=false)=>{
   const article=node("article",null,"coverage-card"),head=node("div",null,"coverage-head");
   head.append(node("strong",r.model.title),node("small",r.model.sku+" · "+euLabel(r.size)));
   article.append(photo(r.model),head);
   const amounts=node("div");
   amounts.append(node("strong",eur.format(r.min),"coverage-price"),node("p",possible?n(r.n,"posible anuncio","posibles anuncios")+" · No confirmado":n(r.row.count,"anuncio comprobado","anuncios comprobados")+(r.row.count>1?" · Mediana "+eur.format(r.row.median):"")));
   const bought=landedOffer(r.options);
   amounts.append(node("p",bought?"Tienda: "+eur.format(bought.cost/100)+" con envío":r.options.length?"Tienda: "+eur.format(Math.min(...r.options.map(x=>x.buy))/100)+" + envío por confirmar":"Sin oferta de tienda confirmada para esta talla","coverage-foot"));
   article.append(amounts);
   if(!possible){
    const graphic=marginCard(r.row,bought,scale);
    if(graphic)article.append(graphic);
    else article.append(node("p",bought?"Faltan comparables para estimar la diferencia.":"Sin coste total de compra, no calculamos el margen.","coverage-foot"));
   }
   const action=node("button",r.options.length?"Comparar talla "+euLabel(r.size).slice(3)+" ↗":"Ver anuncios de la talla "+euLabel(r.size).slice(3)+" ↗");action.type="button";
   action.setAttribute("aria-label",action.textContent+" · "+r.model.title);
   action.addEventListener("click",()=>open(r.model,r.size));article.append(action);
   return article;
  };
  for(const r of exact)verified.append(card(r));
  if(approx.length){
   q("#coverage-similar-title").textContent="Parecidos sin confirmar · "+n(approx.length,"talla","tallas");
   const grid=node("div",null,"coverage-grid");for(const r of approx)grid.append(card(r,true));
   q("#coverage-possible").append(grid);similar.hidden=false;
  }
  const modelList=(title,list,collapsed=false)=>{
   const part=node(collapsed?"details":"section",null,"coverage-group");
   part.append(node(collapsed?"summary":"h4",title+" · "+list.length));
   if(list.length){
    const ul=node("ul",null,"coverage-models");
    for(const m of [...list].sort((a,b)=>a.title.localeCompare(b.title,"es")))ul.append(node("li",m.title+" · "+m.sku));
    part.append(ul);
   }
   return part;
  };
  q("#coverage-report-body").append(modelList("Con algún anuncio o parecido",detected),modelList("Revisados, sin anuncios que encajen",missing),modelList("Pendientes de consulta reciente",waiting,true));
  report.hidden=false;
 });
}
function renderAsks(panel,model,size,data,offer){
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
 else if(!exactAsk(row))panel.append(node("p","No pudimos verificar anuncios de este modelo y talla en la última consulta."));
 else {
  const values=node("div",null,"picker-metrics");
  for(const [label,value] of [["Desde",eur.format(row.min)],["Mediana",eur.format(row.median)],["Anuncios comparables",String(row.count)]]){
   const p=node("p");p.append(node("strong",value),node("small",label));values.append(p);
  }
  panel.append(values);
  const graph=marginCard(row,offer);
  if(graph)panel.append(node("h4","Si compras al precio del comparador","margin-heading"),graph);
  else panel.append(node("p","Sin coste total de compra confirmado, no calculamos el margen."));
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
  const options=quotes.get(size)??[];
  const landed=landedOffer(options);
  const quote=landed??[...options].sort((a,b)=>a.buy-b.buy)[0];
  const price=n=>eur.format(n/100);
  const quoteText=!quote?"No hay una oferta de tienda confirmada para esta talla. Puedes consultar los anuncios de Vinted.":quote.cost===null?"Precio en "+quote.shop+": "+price(quote.buy)+". Envío sin confirmar.":"Mejor total con envío conocido: "+price(quote.cost)+" en "+quote.shop+" ("+price(quote.buy)+" + "+price(quote.ship)+" de envío a Península).";
  const asks=node("section",null,"ask-market"), sold=node("section");
  asks.append(node("h4","Precios anunciados en Vinted"),node("p","Cargando anuncios de esta talla…"));
  sold.append(node("p","Cargando ventas verificadas…"));
  out.replaceChildren(node("p",quoteText),asks,sold);
  void loadActive().then(data=>{if(request===revision)renderAsks(asks,m,size,data,landed);});
  const current=await market(m.sku);
  if(request!==revision)return;
  const sale=current?.sizes?.[size];
  sold.replaceChildren(node("h4","Ventas verificadas"));
  if(!sale||sale.count<5){sold.append(node("strong","Sin datos suficientes para estimar la rentabilidad"),node("p",current?(sale?.count??0)+" de 5 ventas verificadas necesarias de este modelo y talla, nuevas con etiquetas, en 90 días.":"Aún no hay una consulta reciente de ventas verificadas para esta referencia."));}
  else{
   const avg=toCents(sale.mean),net=quote?.cost==null?null:avg-quote.cost;
   sold.append(node("strong",net===null?"Falta confirmar el envío":net>0?"Deja margen según la muestra":"No deja margen según la muestra"));
   const metrics=node("div",null,"picker-metrics");
   const metric=(label,value)=>{const p=node("p");p.append(node("strong",value),node("small",label));return p;};
   metrics.append(metric("Media en Vinted",price(avg)),metric("Ventas verificadas",String(sale.count)));
   if(net!==null)metrics.append(metric("Margen estimado", (net>0?"+":"")+price(net)));
   sold.append(metrics,node("p","Ventas de los últimos 90 días, misma referencia y talla, nuevas con etiquetas. El margen no incluye embalaje, servicios opcionales ni impuestos."));
  }
  const link=node("a","Ver ficha y ofertas ↗");link.href="../?sku="+encodeURIComponent(m.sku)+"&size="+encodeURIComponent(size)+"#precios";out.append(link);
 }
 function choose(m,requested=null){
  selected=m.sku;++revision;
  for(const b of grid.children)b.setAttribute("aria-pressed",String(b.dataset.sku===selected));
  const quotes=offersFor(m);
  title.textContent=m.title+" · "+m.sku;q("#picker-photo").replaceChildren(photo(m,true));detail.hidden=false;detail.style.scrollMarginTop="12px";
  sizes.replaceChildren();out.replaceChildren(node("p",quotes.size?"Toca tu talla EU para ver la comparación.":"No hay tallas disponibles confirmadas para este modelo."));
  const choices=new Set(quotes.keys());if(requested)choices.add(requested);
  for(const size of [...choices].sort((a,b)=>+a-+b)){
   const b=node("button",size.replace(".",","));b.type="button";b.dataset.size=size;b.setAttribute("aria-pressed","false");
   b.addEventListener("click",()=>void compare(m,size,quotes));sizes.append(b);
  }
  detail.scrollIntoView({block:"start"});
  if(requested){void compare(m,requested,quotes);const b=[...sizes.children].find(x=>x.dataset.size===requested);b?.focus({preventScroll:true});}
  else sizes.querySelector("button")?.focus({preventScroll:true});
 }
 search.addEventListener("input",()=>{limit=8;render();});
 more.addEventListener("click",()=>{const offset=limit;limit+=8;render();grid.children[offset]?.focus();});
 render();mountCoverage(items,photo,choose);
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