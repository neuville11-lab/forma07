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
let retailSnapshot;
function loadRetail(){
 if(!retailSnapshot)retailSnapshot=fetch("./retail-verificado.json",{credentials:"omit",cache:"no-cache",signal:AbortSignal.timeout(8500)}).then(r=>r.ok?r.json():null).catch(()=>null);
 return retailSnapshot;
}
async function modelReport(product,provided){
 const model=(window.FORMA07_RADAR_CATALOG||[]).find(x=>x.sku===product?.sku);
 if(!model||!window.Force07ModelRadar)return null;
 const [retail,report,active]=provided||await Promise.all([loadRetail(),market(model.sku),loadActive()]);
 return window.Force07ModelRadar.analyze(model,retail,window.FORMA07_SAVING_DATA,report,active);
}
async function rankCatalogue(){
 const status=q("#market-state"),list=q("#market-ranks"),askList=q("#model-ask-ranks"),askHeading=q("#model-ask-heading");if(!status||!list)return;
 const models=(window.FORMA07_RADAR_CATALOG||[]).filter(m=>Array.isArray(m.offers)&&m.offers.length);
 if(!models.length){status.textContent="No se ha podido cargar el catálogo.";return;}
 const [retail,data,active]=await Promise.all([loadRetail(),loadSnapshot(),loadActive()]);
 let compared=0,exactBuys=0,activeOnly=0,positive=[],askPositive=[];
 for(const m of models){
  const report=await market(m.sku,data),r=await modelReport(m,[retail,report,active]);
  if(!r)continue;if(r.buy.exact)exactBuys++;
  if(r.comparison?.kind==="sold"){compared++;if(r.comparison.low>0)positive.push({m,r});}
  else if(r.comparison?.kind==="asked"){activeOnly++;if(r.comparison.low>0)askPositive.push({m,r});}
 }
 positive.sort((a,b)=>b.r.comparison.low-a.r.comparison.low||b.r.sold.exact.count-a.r.sold.exact.count);
 list.replaceChildren();
 status.textContent=positive.length?positive.length+" referencias con margen bruto positivo en el escenario prudente.":compared?"Ninguna de las referencias con suficientes ventas y costes confirmados da margen prudente positivo.":"Todavía no hay suficientes ventas exactas para clasificar oportunidades por modelo.";
 status.textContent+=" · "+exactBuys+" de "+models.length+" modelos con coste total de tienda contrastado recientemente. "+compared+" modelos con ventas comparables."+(activeOnly?" "+activeOnly+" modelos tienen solo anuncios activos; no cuentan como ventas.":"")+" Pendiente no significa no rentable.";
 for(const {m,r} of positive){
  const card=node("li"), link=node("a","Ver ficha y ofertas ↗");link.href="../?sku="+encodeURIComponent(m.sku)+"#precios";
  card.append(node("strong","Nike Air Force 1 ’07 · "+m.title),node("p",m.sku+" · Todas las tallas de la muestra"),node("p","+"+eur.format(r.comparison.low/100)+" margen bruto prudente","rank-badge"),node("p",eur.format(r.buy.exact.total/100)+" en "+r.buy.exact.shop+" · EU "+r.buy.exact.size.replace(".",",")),node("p",eur.format(r.sold.exact.mean/100)+" media ponderada · "+r.sold.exact.count+" ventas · "+r.sold.exact.sizeCount+" tallas"),link);
  list.append(card);
 }
 list.hidden=!positive.length;
 if(askList&&askHeading){
  askPositive.sort((a,b)=>b.r.comparison.low-a.r.comparison.low||b.r.asks.exact.count-a.r.asks.exact.count);askList.replaceChildren();
  askHeading.hidden=askList.hidden=!askPositive.length;
  for(const {m,r} of askPositive){
   const card=node("li"), link=node("a","Ver ficha y ofertas ↗");link.href="../?sku="+encodeURIComponent(m.sku)+"#precios";
   card.append(node("strong","Nike Air Force 1 ’07 · "+m.title),node("p",m.sku+" · Todas las tallas de la muestra"),node("p","+"+eur.format(r.comparison.low/100)+" diferencia frente al anuncio más bajo (no venta)","rank-badge"),node("p",eur.format(r.buy.exact.total/100)+" en "+r.buy.exact.shop+" · EU "+r.buy.exact.size.replace(".",",")),node("p",eur.format(r.asks.exact.median/100)+" mediana pedida · "+r.asks.exact.count+" anuncios · "+r.asks.exact.sizeCount+" tallas"),link);askList.append(card);
  }
 }
}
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
function possibleAsks(row){
 const date=Date.parse(row?.possibleAt),age=Date.now()-date;
 if(Number.isFinite(date)&&(age<0||age>=8*86400000))return [];
 return Array.isArray(row?.possible)?row.possible.filter(r=>Number.isFinite(r?.price)&&r.price>0):[];
}
const similarPrice=row=>Math.min(...possibleAsks(row).map(r=>r.price));
const eligibleSize=s=>/^\d{2}(?:\.\d{1,2})?$/.test(s)&&Number(s)>=20&&Number(s)<=60;
function directSize(entry,size){
 const stamp=Date.parse(entry?.directAt),age=Date.now()-stamp;
 return age>=0&&age<8*86400000&&Array.isArray(entry.queriedSizes)&&entry.queriedSizes.includes(size);
}
function pairState(entry,size){
 const row=entry?.sizes?.[size];
 return exactAsk(row)?"exact":possibleAsks(row).length?"similar":directSize(entry,size)?"checked":"pending";
}
const pairLabels={exact:"Anuncio exacto",similar:"Parecido sin confirmar",checked:"Consultado sin coincidencia",pending:"Pendiente"};
const euLabel=size=>"EU "+size.replace(".",",");
const landedOffer=rows=>rows.filter(r=>Number.isSafeInteger(r.cost)&&r.cost>0).sort((a,b)=>a.cost-b.cost||a.buy-b.buy)[0];
const signedEuro=cents=>(cents>0?"+":"")+eur.format(cents/100);
function marginCents(row,offer,possible=false){
 const value=possible?similarPrice(row):exactAsk(row)?row.min:NaN;
 return Number.isFinite(value)&&value>0&&Number.isSafeInteger(offer?.cost)&&offer.cost>0?toCents(value)-offer.cost:null;
}
function marginCard(row,offer,scale=null,possible=false){
 const diff=marginCents(row,offer,possible);
 if(diff===null)return null;
 const n=scale??Math.max(1000,Math.ceil(Math.abs(diff)/1000)*1000);
 const box=node("div",null,"margin-box "+(diff>0?"margin-positive":diff<0?"margin-negative":"margin-flat"));
 const head=node("div",null,"margin-top");
 head.append(node("strong",signedEuro(diff),"margin-net"),node("span",possible?"Diferencia orientativa · Parecido":diff>0?"Margen bruto orientativo":diff<0?"Pérdida al igualar el anuncio":"Punto de equilibrio antes de gastos"));
 const viz=node("div",null,"margin-track"), fill=node("span",null,"margin-fill");
 viz.setAttribute("aria-hidden","true");fill.style.setProperty("--bar",Math.min(50,Math.abs(diff)/n*50)+"%");viz.append(fill);
 const axis=node("div",null,"margin-axis");axis.setAttribute("aria-hidden","true");
 axis.append(node("span",signedEuro(-n)),node("span","0 €"),node("span",signedEuro(n)));
 const value=possible?similarPrice(row):row.min;
 box.append(head,viz,axis,node("p",possible?"Si tu par se vendiera por "+eur.format(value)+", el precio más bajo de los parecidos mostrados. No confirma el modelo ni una venta. Antes de gastos de venta.":"Si vendes por "+eur.format(value)+", el precio anunciado más bajo. Antes de gastos de venta.","margin-note"));
 return box;
}
function mountCoverage(items,photo,open){
 const status=q("#coverage-status"), verified=q("#coverage-verified"), similar=q("#coverage-similar"), report=q("#coverage-report");
 if(!status||!verified||!similar||!report)return;
 const offers=items.map(model=>({model,quotes:offersFor(model)})).filter(r=>r.quotes.size);
 void loadActive().then(data=>{
  const exact=[],approx=[],pairRows=[];
  const stateTotals={exact:0,similar:0,checked:0,pending:0};
  for(const {model,quotes} of offers){
   const entry=currentActive(data,model.sku);
   const stock=[...quotes.keys()].filter(eligibleSize).sort((a,b)=>+a-+b);
   for(const size of stock){
    const row=entry?.sizes?.[size],state=pairState(entry,size),options=quotes.get(size);
    stateTotals[state]++;
    pairRows.push({model,size,state,options,row});
    if(exactAsk(row))exact.push({model,size,row,options,min:row.min});
    const prices=possibleAsks(row);
    if(prices.length)approx.push({model,size,row,options,min:similarPrice(row),n:prices.length});
   }
  }
  const landed=r=>landedOffer(r.options);
  const order=(a,b)=>Number(Boolean(landed(b)))-Number(Boolean(landed(a)))||a.model.title.localeCompare(b.model.title,"es")||Number(a.size)-Number(b.size);
  exact.sort(order);approx.sort(order);
  const signals=[...exact.map(r=>marginCents(r.row,landed(r))),...approx.map(r=>marginCents(r.row,landed(r),true))];
  const scale=Math.max(1000,Math.ceil(Math.max(0,...signals.map(x=>Math.abs(x??0)))/1000)*1000);
  const n=(amount,one,many)=>amount+" "+(amount===1?one:many);
  status.textContent=offers.length+" modelos · "+pairRows.length+" combinaciones de modelo y talla en stock. "+
   (data?n(stateTotals.exact,"talla con anuncio exacto","tallas con anuncios exactos")+" · "+
   n(stateTotals.similar,"talla solo con parecido","tallas solo con parecidos")+" · "+
   n(stateTotals.checked,"talla consultada sin coincidencia","tallas consultadas sin coincidencia")+" · "+
   n(stateTotals.pending,"talla pendiente","tallas pendientes")+". Son anuncios, no ventas.":"No hemos podido cargar la consulta de Vinted. El catálogo sigue disponible.");
  q("#coverage-similar-title").textContent="Parecidos sin confirmar · "+n(approx.length,"talla","tallas");
  const card=(r,possible=false)=>{
   const article=node("article",null,"coverage-card"),head=node("div",null,"coverage-head");
   head.append(node("strong",r.model.title),node("small",r.model.sku+" · "+euLabel(r.size)));
   article.append(photo(r.model),head);
   const amounts=node("div");
   amounts.append(node("strong",eur.format(r.min),"coverage-price"),node("p",possible?n(r.n,"posible anuncio","posibles anuncios")+" · No confirmado":n(r.row.count,"anuncio comprobado","anuncios comprobados")+(r.row.count>1?" · Mediana "+eur.format(r.row.median):"")));
   const bought=landed(r);
   amounts.append(node("p",bought?"Tienda: "+eur.format(bought.cost/100)+" con envío":r.options.length?"Tienda: "+eur.format(Math.min(...r.options.map(x=>x.buy))/100)+" + envío por confirmar":"Sin oferta de tienda confirmada para esta talla","coverage-foot"));
   article.append(amounts);
   const graphic=marginCard(r.row,bought,scale,possible);
   if(graphic)article.append(graphic);
   else article.append(node("p","Sin coste total de compra, no calculamos la diferencia.","coverage-foot"));
   const action=node("button",r.options.length?"Comparar talla "+euLabel(r.size).slice(3)+" ↗":"Ver anuncios de la talla "+euLabel(r.size).slice(3)+" ↗");action.type="button";
   action.setAttribute("aria-label",action.textContent+" · "+r.model.title+(possible?" · Parecido sin confirmar":""));
   action.addEventListener("click",()=>open(r.model,r.size));article.append(action);
   return article;
  };
  function shelf(grid,rows,possible,empty){
   if(!rows.length){grid.append(node("p",empty));return;}
   let shown=0;const button=node("button","Ver más tallas", "secondary coverage-more-cards");button.type="button";
   function add(focus=false){
    const start=shown;
    for(const r of rows.slice(shown,shown+12)){grid.append(card(r,possible));shown++;}
    button.hidden=shown>=rows.length;
    if(focus)grid.children[start]?.querySelector("button")?.focus({preventScroll:true});
   }
   button.addEventListener("click",()=>add(true));grid.after(button);add();
  }
  shelf(verified,exact,false,"Aún no hay coincidencias exactas para tallas disponibles.");
  shelf(q("#coverage-possible"),approx,true,"No hay candidatos de Vinted para tallas disponibles en esta muestra.");
  const filter=q("#coverage-filter"),state=q("#coverage-state"), list=q("#coverage-report-body");
  const filterCount=q("#coverage-filter-count"),more=q("#coverage-more");
  let limit=16;
  const sortModel=(a,b)=>a.model.title.localeCompare(b.model.title,"es")||Number(a.size)-Number(b.size);
  pairRows.sort(sortModel);
  const plain=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(",",".");
  function paint(focus=false){
   const terms=plain(filter.value).trim().split(/\s+/).filter(Boolean);
   const groups=new Map();
   for(const r of pairRows){
    const hay=plain(r.model.title+" "+r.model.sku+" "+euLabel(r.size));
    if((state.value&&r.state!==state.value)||!terms.every(t=>hay.includes(t)))continue;
    if(!groups.has(r.model.sku))groups.set(r.model.sku,[]);
    groups.get(r.model.sku).push(r);
   }
   const matches=[...groups.values()];
   list.replaceChildren();
   filterCount.textContent=n(matches.length,"modelo","modelos")+" y "+n(matches.reduce((sum,g)=>sum+g.length,0),"talla","tallas")+" para este filtro.";
   for(const rows of matches.slice(0,limit)){
    const row=node("section",null,"coverage-stock"),title=node("h4",rows[0].model.title+" · "+rows[0].model.sku);
    const badges=node("div",null,"coverage-badges");
    for(const r of rows){
     const label=euLabel(r.size)+" · "+(data?pairLabels[r.state]:"Datos no disponibles");
     const b=node("button",label,"pair-"+r.state);b.type="button";
     b.addEventListener("click",()=>open(r.model,r.size));badges.append(b);
    }
    row.append(title,badges);list.append(row);
   }
   more.hidden=limit>=matches.length;
   if(focus)list.children[limit-16]?.querySelector("button")?.focus({preventScroll:true});
  }
  filter.addEventListener("input",()=>{limit=16;paint();});
  state.addEventListener("change",()=>{limit=16;paint();});
  more.addEventListener("click",()=>{limit+=16;paint(true);});
  paint();
  // Preserve pending as an honest state even if the data endpoint fails.
  state.disabled=!data;
 });
}
function renderAsks(panel,model,size,data,offer){
 const entry=data&&Object.hasOwn(data,model.sku)?data[model.sku]:null;
 const date=Date.parse(entry?.checkedAt),age=Date.now()-date;
 const active=currentActive(data,model.sku);
 const row=active?.sizes?.[size];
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
 else if(!exactAsk(row))panel.append(node("p",directSize(active,size)?"Consulta por referencia realizada: aún sin anuncio exacto en esta talla.":possibleAsks(row).length?"Hay parecidos; la referencia exacta no ha sido confirmada.":"Consulta por referencia pendiente para esta talla."));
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
 const possible=linksFor(possibleAsks(row));
 if(possible.children.length){
  panel.append(node("h4","Parecidos por título, sin confirmar"),node("p","El anuncio sugiere un diseño similar y la talla coincide, pero la referencia no se pudo comprobar. No cuenta en la mediana de anuncios exactos."));
  const graph=marginCard(row,offer,null,true);
  if(graph)panel.append(graph);
  else panel.append(node("p","Sin coste total de compra confirmado, no calculamos la diferencia."));
  panel.append(possible);
 }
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
void rankCatalogue();

async function draft(data){
 const out=q("#draft-status");if(!data)return;
 const t=[data.title,"Referencia: "+data.sku,"Tienda: "+data.shop,"Compra: "+(data.buy/100).toFixed(2)+" EUR","Gastos: "+(data.expenses/100).toFixed(2)+" EUR"].join("\n");
 try{await navigator.clipboard.writeText(t);out.textContent="Datos de compra copiados.";}catch{out.textContent=t;}
}
if(window.RentavioRadar)void window.RentavioRadar.mountGuest(draft,{read,save,market,modelReport,product:window.Force07ProductLink.product});
else q("#radar-host").textContent="No se ha podido abrir el radar. Recarga para intentarlo de nuevo.";
})();