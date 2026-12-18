import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";
import { pathToFileURL } from "node:url";

const dest="radar/vinted-margen.json";
const bySize=/^(?:EU\s*)?(\d{2}(?:[.,]\d{1,2})?)$/i;
const skuRe=/^(?:[A-Z]{2}\d{4}|\d{6})-\d{3}$/;
const DAY=86400000;
export function summarize(items,sku,now){
 if(!skuRe.test(sku)||!Array.isArray(items))throw Error("Datos no válidos");
 const token=new RegExp("(?:^|[^A-Z0-9])"+sku.replace("-","[- .]?")+"(?:$|[^A-Z0-9])","i");
 const seen=new Set(),sizes=new Map();
 for(const x of items){
  const id=x?.item_id,stamp=Date.parse(x?.last_sold),m=String(x?.raw?.size??"").trim().match(bySize);
  const c=String(x?.condition??"").toLowerCase().replace(/ /g,"_"), price=x?.native_price;
  if(!id||seen.has(String(id))||x.source!=="vinted"||x.raw?.is_sold!==true||x.price_estimated||x.native_price_estimated||x.native_currency!=="EUR"||!Number.isFinite(price)||price<=0||price>10000||!Number.isFinite(stamp)||stamp>now||now-stamp>90*DAY||!m||!token.test(x.title||"")||c!=="new_with_tags")continue;
  const n=Number(m[1].replace(",","."));if(n<20||n>60)continue;
  seen.add(String(id));
  if(!sizes.has(n))sizes.set(n,[]);sizes.get(n).push(price);
 }
 return Object.fromEntries([...sizes].map(([size,a])=>{
  return [size,a.length<5?{count:a.length}:{count:a.length,mean:Math.round(a.reduce((sum,n)=>sum+n,0)*100/a.length)/100}];
 }));
}
function catalog(){
 const ctx=vm.createContext({document:{currentScript:{hasAttribute:()=>true}},URL});
 vm.runInContext(readFileSync("studio-v16.js","utf8"),ctx,{timeout:1500});
 return [...new Set(ctx.FORMA07_RADAR_CATALOG.filter(m=>m.offers.length&&skuRe.test(m.sku)).map(m=>m.sku))];
}
async function run(){
 const key=process.env.COMPSAPI_KEY?.trim();
 if(!key){console.log("Sin credencial: ninguna consulta ejecutada.");return;}
 const now=Date.now(), month=new Date(now).toISOString().slice(0,7), data=JSON.parse(readFileSync(dest,"utf8"));
 if(data.version!==1||!data.products||data.provider!=="CompsAPI")throw Error("Archivo de resultados no válido");
 let skus=catalog(); const requested=(process.env.RADAR_SKU||"").trim().toUpperCase();
 if(requested){if(!skus.includes(requested))throw Error("Referencia fuera del catálogo");skus=[requested];}
 else skus=skus.filter(s=>now-Date.parse(data.products[s]?.checkedAt||"2020-01-01")>=14*DAY);
 const attempts=data.quota?.month===month?Number(data.quota.attempts):0;
 if(!Number.isInteger(attempts)||attempts<0)throw Error("Registro de cuota no válido");
 let count=attempts, saved=0;
 for(const sku of skus.slice(0,Math.max(0,60-attempts))){
  if(count>attempts)await new Promise(r=>setTimeout(r,7000));
  const url=new URL("https://api.compsapi.com/v1/sold");
  for(const [k,v] of Object.entries({q:sku,source:"vinted",market:"eu",days:"90",size:"100"}))url.searchParams.set(k,v);
  count++;
  // Persist attempts separately from successful estimates, including uncertain requests.
  data.quota={month,attempts:count};
  let result;
  try{result=await fetch(url,{headers:{Authorization:"Bearer "+key,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(16000)});}catch{console.log("Proveedor no disponible; no se repite la petición.");break;}
  if(!result.ok){console.log("Proveedor HTTP "+result.status+"; se conserva la última muestra.");break;}
  const body=await result.json().catch(()=>null);
  if(!Array.isArray(body?.items)){console.log("Respuesta de ventas no reconocida.");break;}
  data.products[sku]={checkedAt:new Date(now).toISOString(),sizes:summarize(body.items,sku,now)};
  saved++;
 }
 if(count!==attempts){
  writeFileSync(dest,JSON.stringify(data,null,2)+"\n");
  console.log("Referencias actualizadas: "+saved+". Solicitudes registradas este mes: "+count+".");
 }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await run();
