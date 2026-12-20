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
async function draft(data){
 const out=q("#draft-status");if(!data)return;
 const t=[data.title,"Referencia: "+data.sku,"Tienda: "+data.shop,"Compra: "+(data.buy/100).toFixed(2)+" EUR","Gastos: "+(data.expenses/100).toFixed(2)+" EUR"].join("\n");
 try{await navigator.clipboard.writeText(t);out.textContent="Datos de compra copiados.";}catch{out.textContent=t;}
}
if(window.RentavioRadar)void window.RentavioRadar.mountGuest(draft,{read,save,market,product:window.Force07ProductLink.product});
else q("#radar-host").textContent="No se ha podido abrir el radar. Recarga para intentarlo de nuevo.";
})();