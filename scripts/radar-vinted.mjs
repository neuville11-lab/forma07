import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";
import { pathToFileURL } from "node:url";

const dest="radar/vinted-margen.json";
const bySize=/^(?:EU\s*)?(\d{2}(?:[.,]\d{1,2})?)$/i;
const skuRe=/^(?:[A-Z]{2}\d{4}|\d{6})-\d{3}$/;
const DAY=86400000;
const classicColors={
 "CW2288-111":/\b(?:blanc(?:o|a|os|as|he|hes|s)?|white|weiss|bianc[oaie]|branc[oa]s?|wit(?:te)?)\b/,
 "CW2288-001":/\b(?:negr[oa]s?|black|noir(?:e|es|s)?|schwarz|ner[oaie]|pret[oa]s?|zwart(?:e)?)\b/
};
const plain=(s)=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ß/g,"ss");
const styleToken=/\b(?:[a-z]{2}\d{4}|\d{6})[- .]?\d{3}\b/ig;
function possibleClassic(x,sku){
 const color=classicColors[sku]; if(!color)return false;
 const title=plain(x.title), tags=plain(x.raw?.color);
 if(!(/\b(?:air\s*force\s*(?:one|1)|af\s*1)\b/.test(title)))return false;
 if(!(/\bnike\b/.test(title)||plain(x.raw?.brand)==="nike"))return false;
 if(/\b(?:mid|high|lv8|shadow|platform|pixel|skeleton|nocta|supreme|react|gore[\s-]*tex|gtx|custom|replica|fake|junior|kids?|gs|ps|td|box only|caja vacia|boite vide|luxe|next nature|flyease|sage|bi[- ]?colou?r)\b/.test(title))return false;
 if((title.match(styleToken)||[]).length)return false;
 if(!color.test(tags)&&!color.test(title))return false;
 const conflict=classicColors[sku==="CW2288-111"?"CW2288-001":"CW2288-111"];
 return !conflict.test(title+" "+tags)&&!/\b(?:red|rouge|roj[oa]|green|vert|verde|blue|bleu|azul|pink|rose|rosa|beige|silver|gris|gray|grey|crema|cream|sail|gold|dorado|marfil|ivoire|multicolou?r)\b/.test(title+" "+tags);
}
export function summarize(items,sku,now,allowCandidates=false,includeRanges=false){
 if(!skuRe.test(sku)||!Array.isArray(items))throw Error("Datos no válidos");
 const token=new RegExp("(?:^|[^A-Z0-9])"+sku.replace("-","[- .]?")+"(?:$|[^A-Z0-9])","i");
 const entries=new Map(),sizes=new Map();
 for(const x of items){
  const id=x?.item_id,stamp=Date.parse(x?.last_sold),m=String(x?.raw?.size??"").trim().match(bySize);
  const c=String(x?.condition??"").toLowerCase().replace(/ /g,"_"), price=x?.native_price;
  if(!id||x.source!=="vinted"||x.raw?.is_sold!==true||x.price_estimated||x.native_price_estimated||x.native_currency!=="EUR"||!Number.isFinite(price)||price<=0||price>10000||!Number.isFinite(stamp)||stamp>now||now-stamp>90*DAY||!m||c!=="new_with_tags")continue;
  const n=Number(m[1].replace(",","."));if(n<20||n>60)continue;
  const exact=token.test(x.title||"");
  if(!exact&&!(allowCandidates&&possibleClassic(x,sku)))continue;
  const key=String(id);if(entries.get(key)?.exact||(!exact&&entries.has(key)))continue;
  entries.set(key,{size:n,exact,price});
 }
 for(const {size,exact,price} of entries.values()){
  if(!sizes.has(size))sizes.set(size,{prices:[],candidatePrices:[]});
  const group=sizes.get(size); if(exact)group.prices.push(price);else group.candidatePrices.push(price);
 }
 return Object.fromEntries([...sizes].map(([size,{prices,candidatePrices}])=>{
  const count=prices.length,possible=candidatePrices.length;
  const range=a=>a.length?[Math.min(...a),Math.max(...a)]:null;
  return [size,{count,...(count>=5?{mean:Math.round(prices.reduce((sum,n)=>sum+n,0)*100/count)/100}:{}),...(possible?{possible}: {}),...(includeRanges?{exactEuros:range(prices),possibleEuros:range(candidatePrices)}:{})}];
 }));
}
export function reverseSample(items, skus, now){
 const confirmed=[],possible=[];
 for(const sku of skus){
  for(const [size,e] of Object.entries(summarize(items,sku,now,true,true))){
   if(e.count)confirmed.push({sku,size,n:e.count,price:e.exactEuros});
   if(e.possible)possible.push({color:sku==="CW2288-111"?"blanco":"negro",size,n:e.possible,price:e.possibleEuros});
  }
 }
 const ordered=list=>list.sort((a,b)=>b.n-a.n||Number(a.size)-Number(b.size));
 return {sampleRows:items.length,confirmed:ordered(confirmed).slice(0,20),possible:ordered(possible).slice(0,20)};
}
function catalog(){
 const ctx=vm.createContext({document:{currentScript:{hasAttribute:()=>true}},URL});
 vm.runInContext(readFileSync("studio-v16.js","utf8"),ctx,{timeout:1500});
 const offers=ctx.FORMA07_RADAR_CATALOG.filter(m=>m.offers.some(o=>o[5]?.length&&o[2]>0)&&skuRe.test(m.sku));
 return [...new Set(offers.sort((a,b)=>Math.min(...a.offers.filter(o=>o[5]?.length&&o[2]>0).map(o=>o[2]))-Math.min(...b.offers.filter(o=>o[5]?.length&&o[2]>0).map(o=>o[2]))).map(m=>m.sku))];
}
async function run(){
 const key=process.env.COMPSAPI_KEY?.trim();
 if(!key){console.log("Sin credencial: ninguna consulta ejecutada.");return;}
 const now=Date.now(), month=new Date(now).toISOString().slice(0,7), data=JSON.parse(readFileSync(dest,"utf8"));
 if(data.version!==1||!data.products||data.provider!=="CompsAPI")throw Error("Archivo de resultados no válido");
 let skus=catalog(); const requested=(process.env.RADAR_SKU||"").trim().toUpperCase();
 if(requested){if(!skus.includes(requested))throw Error("Referencia fuera del catálogo");skus=[requested];}
 else {
  const age=s=>Date.parse(data.products[s]?.checkedAt)||0;
  // New references first; for the same coverage tier, prioritize cheaper buy prices.
  skus=skus.filter(s=>now-age(s)>=14*DAY).sort((a,b)=>age(a)-age(b)).slice(0,6);
 }
 const attempts=data.quota?.month===month?Number(data.quota.attempts):0;
 if(!Number.isInteger(attempts)||attempts<0)throw Error("Registro de cuota no válido");
 let count=attempts, saved=0;
 async function search(q){
  if(count>=60)return null;
  if(count>attempts)await new Promise(r=>setTimeout(r,7000));
  const url=new URL("https://api.compsapi.com/v1/sold");
  for(const [k,v] of Object.entries({q,source:"vinted",market:"eu",days:"90",per_page:"100"}))url.searchParams.set(k,v);
  count++;
  data.quota={month,attempts:count};
  let result;
  try{result=await fetch(url,{headers:{Authorization:"Bearer "+key,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(16000)});}catch{console.log("Proveedor no disponible; no se repite la petición.");return null;}
  if(!result.ok){console.log("Proveedor HTTP "+result.status+"; se conserva la última muestra.");return null;}
  const body=await result.json().catch(()=>null);
  if(!Array.isArray(body?.items)){console.log("Respuesta de ventas no reconocida.");return null;}
  return body.items;
 }
 let classics;
 for(const sku of skus){
  if(count>=60)break;
  const exact=await search(sku); if(!exact)break;
  if(Object.hasOwn(classicColors,sku)&&classics===undefined&&count<60){
   classics=await search("Nike Air Force 1");
   if(Array.isArray(classics)) console.log("RADAR_REVERSE_AGGREGATE "+JSON.stringify(reverseSample(classics,catalog(),now)));
  }
  const broad=Object.hasOwn(classicColors,sku)&&Array.isArray(classics);
  const sizes=summarize(broad?[...exact,...classics]:exact,sku,now,broad);
  data.products[sku]={checkedAt:new Date(now).toISOString(),sizes,...(broad?{broadSearch:true}:{})};
  console.log(sku+": consulta por referencia; búsqueda por modelo "+(broad?"completada":"no aplicada")+".");
  saved++;
 }
 if(count!==attempts){
  writeFileSync(dest,JSON.stringify(data,null,2)+"\n");
  console.log("Referencias actualizadas: "+saved+". Solicitudes registradas este mes: "+count+".");
 }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await run();
