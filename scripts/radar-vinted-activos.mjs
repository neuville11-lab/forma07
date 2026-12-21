import {readFileSync,writeFileSync} from "node:fs";
import {pathToFileURL} from "node:url";
import vm from "node:vm";
import {inspectPhotos,labelCodes} from "./vinted-foto.mjs";

const dest="radar/vinted-activos.json";
const skuPattern=/^(?:[A-Z]{2}\d{4}|\d{6})-\d{3}$/;
const DAY=86400000;
const refInTitle=/\b(?:[a-z]{2}\d{4}|\d{6})[- .]?\d{3}\b/i;
const genericDesign=new Set("nike air force low perfil negro negra black noir blanco blanca white grey gris sail premium tech essential escencia sport fresh mujer women hombre men sneaker zapas zapatillas edicion model talla unisex lv8 ess se wb prm lux lx".split(" "));
const queryPool=[
 "Nike Air Force 1", "Nike Air Force 1 LV8", "Nike Air Force 1 SE",
 "Nike Air Force 1 denim", "Nike Air Force 1 blanco", "Nike Air Force 1 negro",
 "Nike Air Force 1 LX", "Nike Air Force 1 Essential"
];
const plain=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const modelName=/\b(?:air\s*force\s*(?:1|one)|af\s*1)\b/;
const otherModel=/\b(mid|high|shadow|pixel|skeleton|nocta|supreme|react|gore\s*-?\s*tex|gtx|custom|replica|fake|junior|kids?|gs|ps|td|luxe|next nature|flyease|sage|platform)\b/;
const colors={
 white:/\b(white|blanc[oaes]*|weiss|bianc[oaie]|branc[oa]s?|wit(te)?)\b/,
 black:/\b(black|negr[oa]s?|noir[eas]*|schwarz|ner[oaie]|pret[oa]s?|zwart(e)?)\b/,
 other:/\b(red|rouge|roj[oa]s?|green|vert|verde|blue|bleu|azul|pink|rose|rosa|beige|silver|gris|gray|grey|crema|cream|sail|gold|dorado|brown|marron|brun|marfil)\b/
};
function base(x){
 const size=String(x?.raw?.size??"").trim().match(/^(?:EU\s*)?(\d{2}(?:[.,]\d{1,2})?)$/i);
 if(!size||x.source!=="vinted"||x.currency!=="EUR"||x.condition!=="new_with_tags"||x.buy_it_now_available!==true||!Number.isFinite(x.price)||x.price<=0||x.price>10000||!/^nike$/i.test(x.raw?.brand||"")||/\b(replica|fake|boite vide|caja vacia|box only)\b/.test(plain(x.title)))return null;
 const n=Number(size[1].replace(",","."));if(n<20||n>60)return null;
 let u;try{u=new URL(x.url);}catch{return null;}
 const id=u.pathname.match(/^\/items\/(\d+)(?:[-/]|$)/)?.[1];
 if(u.origin!=="https://www.vinted.es"||!id)return null;
 return {id,size:n,price:x.price,favourites:Number.isSafeInteger(x.raw.favourites)&&x.raw.favourites>=0?x.raw.favourites:null,url:u.origin+u.pathname};
}
function titleEligible(row){const title=plain(row.title);return modelName.test(title)&&!otherModel.test(title)&&!refInTitle.test(row.title||"")&&!labelCodes(row.title||"").size;}
function titlePlausible(row,m){
 const title=plain(row.title);
 if(!titleEligible(row))return false;
 const color=plain(row.raw?.color);
 if(m.sku==="CW2288-111"||m.sku==="CW2288-001"){
  const white=m.sku==="CW2288-111", own=white?colors.white:colors.black,other=white?colors.black:colors.white;
  return !/\blv8\b/.test(title)&&own.test(title+" "+color)&&!other.test(title+" "+color)&&!colors.other.test(title+" "+color);
 }
 const words=plain(m.title).split(/[^a-z]+/).filter(t=>t.length>=3&&!genericDesign.has(t));
 const keywords=[...new Set(words)];
 const contains=w=>new RegExp("\\b"+w+"\\b");
 // For non-classic designs a generic colour or a single distinctive word
 // is not enough. Require two words in the title itself, not just tags.
 return keywords.length>=2&&keywords.filter(w=>contains(w).test(title)).length>=2;
}
export function groupActive(items,sku,{model=null,photos=new Map(),possibleByUrl=null}={}){
 if(!skuPattern.test(sku)||!Array.isArray(items))throw Error("Respuesta inválida");
 const token=new RegExp("(?:^|[^A-Z0-9])"+sku.replace("-","[- .]?")+"(?:$|[^A-Z0-9])","i");
 const seen=new Set(),sizes={},possible={};
 for(const x of items){
  const b=base(x);if(!b||seen.has(b.id))continue;
  const exact=token.test(x.title||"");
  const title=Boolean(model&&titlePlausible(x,model));
  const photo=photos.get(x.url);
  if(!exact&&!title&&!(photo?.has(sku)&&titleEligible(x)))continue;
  if(!exact&&photo?.size&&(photo.size!==1||!photo.has(sku)))continue;
  seen.add(b.id);
  const {id,size,...row}=b;
  if(exact||photo?.has(sku))(sizes[size]??=[]).push({...row,evidence:exact?"title_ref":"photo_label"});
  else if(title&&(possibleByUrl?possibleByUrl.get(x.url)===sku:model?.sku==="CW2288-111"||model?.sku==="CW2288-001"))(possible[size]??=[]).push(row);
 }
 const out={};
 for(const size of new Set([...Object.keys(sizes),...Object.keys(possible)])){
  const rows=sizes[size]??[],alternates=possible[size]??[];
  rows.sort((a,b)=>a.price-b.price);
  alternates.sort((a,b)=>(b.favourites??0)-(a.favourites??0)||a.price-b.price);
  const l=rows.length;
  const median=l?Math.round((rows[Math.floor(l/2)].price+rows[Math.floor((l-1)/2)].price)*50)/100:null;
  const top=[...rows].filter(x=>x.favourites>0).sort((a,b)=>b.favourites-a.favourites||a.price-b.price).slice(0,2);
  out[size]={count:l,...(l?{min:rows[0].price,median,examples:[...new Set([...rows.slice(0,3),...top])]}:{}),...(alternates.length?{possible:[...new Set([[...alternates].sort((a,b)=>a.price-b.price)[0],...alternates])].slice(0,3)}:{})};
 }
 return out;
}
const ACTIVE_LIMIT=24;
const EXPANSION_REVISION=3;
function offerOptions(m){return m.offers.filter(o=>o[5]?.length&&o[2]>0);}
const minShop=m=>Math.min(...offerOptions(m).map(o=>o[2]));
const checked=(data,sku)=>{
 const m=data.products[sku];
 return Date.parse(m?.directAt??(m?.basis==="Muestra general"?null:m?.checkedAt))||0;
};
export function currentStockSizes(model){
 return [...new Set(offerOptions(model).flatMap(o=>o[5]).map(s=>String(s).trim().replace(",","."))
  .filter(s=>/^\d{2}(?:\.\d{1,2})?$/.test(s)&&Number(s)>=20&&Number(s)<=60).map(s=>String(Number(s))))].sort((a,b)=>+a-+b);
}
export function plausibleOwners(items,catalogue,photos){
 const out=new Map();
 for(const x of items){
  if(!base(x)||photos.get(x.url)?.size)continue;
  const matches=catalogue.filter(m=>titlePlausible(x,m));
  if(matches.length===1)out.set(x.url,matches[0].sku);
 }
 return out;
}
const populated=sample=>Object.values(sample?.sizes??{}).some(r=>r.count>0);
export function planDirect(catalogue,data,now,count){
 const old=m=>now-checked(data,m.sku);
 // Keep useful comparables from expiring, but always reserve capacity for new designs.
 const refresh=catalogue.filter(m=>populated(data.products[m.sku])&&old(m)>=6*DAY)
  .sort((a,b)=>old(b)-old(a)||minShop(a)-minShop(b));
 const cheap=(a,b)=>minShop(a)-minShop(b)||a.sku.localeCompare(b.sku);
 const unseen=catalogue.filter(m=>!checked(data,m.sku)).sort(cheap);
 const due=catalogue.filter(m=>checked(data,m.sku)&&(old(m)>=7*DAY||
  (Array.isArray(data.products[m.sku]?.queriedSizes)&&currentStockSizes(m).some(size=>!data.products[m.sku].queriedSizes.includes(size))))).sort((a,b)=>old(b)-old(a)||cheap(a,b));
 const pool=count>1?[...refresh.slice(0,1),...unseen,...refresh.slice(1),...due]:[...refresh,...unseen,...due];
 return [...new Map(pool.map(m=>[m.sku,m])).values()].slice(0,count);
}
async function run(){
 const key=process.env.COMPSAPI_KEY?.trim();if(!key)throw Error("Falta configurar COMPSAPI_KEY");
 const data=JSON.parse(readFileSync(dest,"utf8"));
 if(data.version!==1||data.market!=="es"||!data.products)throw Error("Caché inválida");
 const ctx=vm.createContext({document:{currentScript:{hasAttribute:()=>true}},URL});
 vm.runInContext(readFileSync("studio-v16.js","utf8"),ctx,{timeout:1500});
 const cat=ctx.FORMA07_RADAR_CATALOG.filter(m=>skuPattern.test(m.sku)&&offerOptions(m).length);
 const now=Date.now(),month=new Date(now).toISOString().slice(0,7);
 const attempts=data.quota?.month===month?data.quota.attempts:0;
 if(!Number.isInteger(attempts)||attempts<0)throw Error("Cuota inválida");
 let count=attempts, failures=0;
 const requested=(process.env.ACTIVE_SKU||"").trim().toUpperCase();
 const named=cat.find(m=>m.sku===requested);
 if(requested&&!named)throw Error("Referencia fuera del catálogo");
 const boost=!named&&process.env.ACTIVE_TRIGGER==="push"&&data.coverageRevision!==EXPANSION_REVISION;
 // One initial expansion only; routine runs pace use across the whole month.
 const routine=new Date(now).getUTCDay()===2?3:2;
 // Do not consume the month-end slots on this first broader run.
 const boostBudget=Math.min(5,Math.max(0,ACTIVE_LIMIT-attempts-5));
 const budget=Math.min(ACTIVE_LIMIT-attempts,named?2:boost?boostBudget:routine);
 if(budget<=0){console.log("Cupo mensual de anuncios agotado; se conserva el último resultado.");return;}
 const queries=new Map();
 async function search(q){
  if(queries.has(q))return queries.get(q);
  if(count>=ACTIVE_LIMIT||count-attempts>=budget)return null;
  if(count>attempts)await new Promise(r=>setTimeout(r,7000));
  const url=new URL("https://api.compsapi.com/v1/active");
  for(const [k,v] of Object.entries({q,source:"vinted",market:"es",condition:"new_with_tags",per_page:"240"}))url.searchParams.set(k,v);
  data.quota={month,attempts:++count};
  const r=await fetch(url,{headers:{Authorization:"Bearer "+key,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(20000)});
  if(!r.ok)throw Error("Anuncios HTTP "+r.status+"; se conserva la muestra anterior.");
  const b=await r.json();
  if(b.market!=="es"||!Array.isArray(b.items)||!["ok","ok_cached","no_match"].includes(b.live_status?.vinted))throw Error("Respuesta española no verificable.");
  queries.set(q,b.items);
  return b.items;
 }
 const mark=(model,sizes,titleSearch,basis,direct=false)=>{
  const prior=data.products[model.sku];
  const directAt=direct?new Date(now).toISOString():prior?.directAt;
  const queriedSizes=direct?currentStockSizes(model):prior?.queriedSizes;
  data.products[model.sku]={checkedAt:new Date(now).toISOString(),titleSearch,basis,sizes,...(directAt?{directAt}:{}),...(queriedSizes?{queriedSizes}:{})};
  console.log(model.sku+": "+Object.values(sizes).filter(x=>x.count).length+" tallas comparables; "+Object.values(sizes).filter(x=>x.possible?.length).length+" tallas con candidatos. "+basis);
 };
 let scanned=0;
 try {
  const wantsBroad=budget>=2;
  const direct=named?[named]:planDirect(cat,data,now,budget-Number(wantsBroad));
  // One common search checks exact SKU evidence for every catalogue design at once.
  // Rotate narrower queries over later batches so different variants surface.
  const cursor=Number.isSafeInteger(data.sharedCursor)&&data.sharedCursor>=0?data.sharedCursor%queryPool.length:0;
  const requestedQuery=named&&!["CW2288-111","CW2288-001"].includes(named.sku)
    ?"Nike Air Force 1 "+named.title.split("·").at(-1).split("/").at(0).trim().split(/\s+/).slice(0,3).join(" ")
    :queryPool[boost?0:cursor];
  const broad=await (wantsBroad?search(requestedQuery):null);
  if(broad&&!named)data.sharedCursor=(boost?1:cursor+1)%queryPool.length;
  const candidates=(broad??[]).filter(x=>base(x)&&titleEligible(x));
  const picks=[...cat.filter(m=>["CW2288-111","CW2288-001"].includes(m.sku)),...direct];
  const rank=x=>Number(picks.some(m=>titlePlausible(x,m)));
  candidates.sort((a,b)=>rank(b)-rank(a));
  const photos=await inspectPhotos(candidates);
  const owners=plausibleOwners(broad??[],cat,photos);
  const visited=new Set();
  for(const model of direct){
   const exact=await search(model.sku);if(!exact)break;
   visited.add(model.sku);
   const options={model,photos,possibleByUrl:owners};
   const sizes=groupActive([...exact,...(broad??[])],model.sku,options);
   const prior=data.products[model.sku];
   // A narrow response can drop good prior candidates: retain only the fresh
   // alternate samples that actually exist, never re-date a stale sample.
   if(prior?.titleSearch&&now-Date.parse(prior.checkedAt)<6*DAY){
    for(const [size,row] of Object.entries(prior.sizes??{})){
     if(row.possible?.length&&!sizes[size]?.possible?.length){
      sizes[size]={...(sizes[size]??{count:0}),possible:row.possible,possibleAt:row.possibleAt??prior.checkedAt};
     }
    }
   }
   mark(model,sizes,Boolean(broad)||Boolean(prior?.titleSearch),"Consulta por referencia",true);
   scanned++;
  }
  if(broad&&!named){
   for(const model of cat){
    if(visited.has(model.sku))continue;
    const prior=data.products[model.sku];
    const sizes=groupActive(broad,model.sku,{model,photos,possibleByUrl:owners});
    if(!Object.keys(sizes).length)continue; // not searched individually
    // Do not discard fresh exact or alternate listings due to a narrower shared query.
    if(now-checked(data,model.sku)<6*DAY&&populated(prior))continue;
    if(prior&&now-Date.parse(prior.checkedAt)<6*DAY){
     for(const [size,row] of Object.entries(prior.sizes??{})){
      if(row.possible?.length&&!sizes[size]?.possible?.length){
       sizes[size]={...(sizes[size]??{count:0}),possible:row.possible,possibleAt:row.possibleAt??prior.checkedAt};
      }
     }
    }
    mark(model,sizes,true,"Muestra general");scanned++;
   }
  }
  if(boost&&scanned>0)data.coverageRevision=EXPANSION_REVISION;
  console.log("Consultas de anuncios este mes: "+count+"/"+ACTIVE_LIMIT+". Referencias actualizadas: "+scanned+".");
 }catch(e){console.log(/^Anuncios HTTP/.test(e?.message)?e.message:"La fuente no devolvió una respuesta verificable del mercado español.");failures++;}
 writeFileSync(dest,JSON.stringify(data,null,2)+"\n");
 if(failures)process.exitCode=1;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await run();
