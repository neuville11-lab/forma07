import {readFileSync,writeFileSync} from "node:fs";
import {pathToFileURL} from "node:url";
import vm from "node:vm";

const dest="radar/vinted-activos.json";
const skuPattern=/^(?:[A-Z]{2}\d{4}|\d{6})-\d{3}$/;
const DAY=86400000;
export function groupActive(items,sku){
 if(!skuPattern.test(sku)||!Array.isArray(items))throw Error("Respuesta inválida");
 const token=new RegExp("(?:^|[^A-Z0-9])"+sku.replace("-","[- .]?")+"(?:$|[^A-Z0-9])","i");
 const seen=new Set(),sizes={};
 for(const x of items){
  const size=String(x?.raw?.size??"").trim().match(/^(?:EU\s*)?(\d{2}(?:[.,]\d{1,2})?)$/i);
  if(!size||x.source!=="vinted"||x.currency!=="EUR"||x.condition!=="new_with_tags"||x.buy_it_now_available!==true||!Number.isFinite(x.price)||x.price<=0||x.price>10000||!token.test(x.title||"")||!/^nike$/i.test(x.raw?.brand||""))continue;
  if(/\b(replica|fake|boîte vide|caja vacía|box only)\b/i.test(x.title||""))continue;
  const n=Number(size[1].replace(",","."));if(n<20||n>60)continue;
  let u;try{u=new URL(x.url);}catch{continue;}
  const id=u.pathname.match(/^\/items\/(\d+)(?:[-/]|$)/)?.[1];
  if(u.origin!=="https://www.vinted.es"||!id||seen.has(id))continue;
  seen.add(id);
  const favourites=Number.isSafeInteger(x.raw.favourites)&&x.raw.favourites>=0?x.raw.favourites:null;
  (sizes[n]??=[]).push({price:x.price,favourites,url:u.origin+u.pathname});
 }
 return Object.fromEntries(Object.entries(sizes).map(([size,rows])=>{
  rows.sort((a,b)=>a.price-b.price);
  const l=rows.length, median=Math.round((rows[Math.floor(l/2)].price+rows[Math.floor((l-1)/2)].price)*50)/100;
  const top=[...rows].filter(x=>x.favourites>0).sort((a,b)=>b.favourites-a.favourites||a.price-b.price).slice(0,2);
  return [size,{count:l,min:rows[0].price,median,examples:[...new Set([...rows.slice(0,3),...top])]}];
 }));
}
async function run(){
 const key=process.env.COMPSAPI_KEY?.trim();if(!key)throw Error("Falta configurar COMPSAPI_KEY");
 const data=JSON.parse(readFileSync(dest,"utf8"));
 if(data.version!==1||data.market!=="es"||!data.products)throw Error("Caché inválida");
 const ctx=vm.createContext({document:{currentScript:{hasAttribute:()=>true}},URL});
 vm.runInContext(readFileSync("studio-v16.js","utf8"),ctx,{timeout:1500});
 const cat=ctx.FORMA07_RADAR_CATALOG.filter(m=>skuPattern.test(m.sku)&&m.offers.some(o=>o[5]?.length&&o[2]>0));
 const now=Date.now(),month=new Date(now).toISOString().slice(0,7);
 const attempts=data.quota?.month===month?data.quota.attempts:0;
 if(!Number.isInteger(attempts)||attempts<0)throw Error("Cuota inválida");
 let count=attempts, failures=0;
 const age=s=>Date.parse(data.products[s]?.checkedAt)||0;
 const price=m=>Math.min(...m.offers.filter(o=>o[5]?.length&&o[2]>0).map(o=>o[2]));
 const requested=(process.env.ACTIVE_SKU||"").trim().toUpperCase();
 if(requested&&!cat.some(m=>m.sku===requested))throw Error("Referencia fuera del catálogo");
 const priority=["CW2288-111","CW2288-001","II9807-700"];
 const sorted=cat.filter(m=>now-age(m.sku)>7*DAY).sort((a,b)=>Number(priority.includes(b.sku))-Number(priority.includes(a.sku))||age(a.sku)-age(b.sku)||price(a)-price(b));
 for(const sku of requested?[requested]:sorted.slice(0,3).map(m=>m.sku)){
  if(count>=24)break;
  if(count>attempts)await new Promise(r=>setTimeout(r,7000));
  const url=new URL("https://api.compsapi.com/v1/active");
  for(const [k,v] of Object.entries({q:sku,source:"vinted",market:"es",condition:"new_with_tags",per_page:"100"}))url.searchParams.set(k,v);
  data.quota={month,attempts:++count};
  try{
   const r=await fetch(url,{headers:{Authorization:"Bearer "+key,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(20000)});
   if(!r.ok){console.log("Anuncios HTTP "+r.status+"; no se modifica la muestra existente.");failures++;break;}
   const b=await r.json();
   if(b.market!=="es"||!Array.isArray(b.items)||!["ok","ok_cached","no_match"].includes(b.live_status?.vinted))throw Error();
   const sizes=groupActive(b.items,sku);
   data.products[sku]={checkedAt:new Date(now).toISOString(),sizes};
   console.log(sku+": "+b.items.length+" anuncios en la respuesta; "+Object.values(sizes).reduce((a,b)=>a+b.count,0)+" comparables exactos.");
  }catch{console.log("La fuente no devolvió una respuesta verificable del mercado español.");failures++;break;}
 }
 writeFileSync(dest,JSON.stringify(data,null,2)+"\n");
 if(failures)process.exitCode=1;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await run();
