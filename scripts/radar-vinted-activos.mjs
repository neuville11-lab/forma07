import {readFileSync,writeFileSync} from "node:fs";
import {pathToFileURL} from "node:url";
import vm from "node:vm";
import {inspectPhotos,labelCodes} from "./vinted-foto.mjs";

const dest="radar/vinted-activos.json";
const skuPattern=/^(?:[A-Z]{2}\d{4}|\d{6})-\d{3}$/;
const DAY=86400000;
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
function titleEligible(row){const title=plain(row.title);return modelName.test(title)&&!otherModel.test(title)&&!labelCodes(row.title||"").size;}
function titlePlausible(row,m){
 const title=plain(row.title);
 if(!titleEligible(row))return false;
 const color=plain(row.raw?.color);
 if(m.sku==="CW2288-111"||m.sku==="CW2288-001"){
  const white=m.sku==="CW2288-111", own=white?colors.white:colors.black,other=white?colors.black:colors.white;
  return !/\blv8\b/.test(title)&&own.test(title+" "+color)&&!other.test(title+" "+color)&&!colors.other.test(title+" "+color);
 }
 const design=plain(m.title).replace(/\b(lv8|ess|se|wb|premium|tech|essential|sport|fresh)\b/g,"").split(/[^a-z]+/).filter(t=>t.length>=4);
 return design.length>0&&design.some(w=>new RegExp("\\b"+w+"\\b").test(title+" "+color));
}
export function groupActive(items,sku,{model=null,photos=new Map()}={}){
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
  else if(model?.sku==="CW2288-111"||model?.sku==="CW2288-001")(possible[size]??=[]).push(row);
 }
 const out={};
 for(const size of new Set([...Object.keys(sizes),...Object.keys(possible)])){
  const rows=sizes[size]??[],alternates=possible[size]??[];
  rows.sort((a,b)=>a.price-b.price);
  alternates.sort((a,b)=>(b.favourites??0)-(a.favourites??0)||a.price-b.price);
  const l=rows.length;
  const median=l?Math.round((rows[Math.floor(l/2)].price+rows[Math.floor((l-1)/2)].price)*50)/100:null;
  const top=[...rows].filter(x=>x.favourites>0).sort((a,b)=>b.favourites-a.favourites||a.price-b.price).slice(0,2);
  out[size]={count:l,...(l?{min:rows[0].price,median,examples:[...new Set([...rows.slice(0,3),...top])]}:{}),...(alternates.length?{possible:alternates.slice(0,3)}:{})};
 }
 return out;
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
 const sorted=cat.filter(m=>now-age(m.sku)>7*DAY||!data.products[m.sku]?.titleSearch).sort((a,b)=>(priority.includes(a.sku)?priority.indexOf(a.sku):99)-(priority.includes(b.sku)?priority.indexOf(b.sku):99)||age(a.sku)-age(b.sku)||price(a)-price(b));
 const queries=new Map();
 async function search(q){
  if(queries.has(q))return queries.get(q);
  if(count>=24)return null;
  if(count>attempts)await new Promise(r=>setTimeout(r,7000));
  const url=new URL("https://api.compsapi.com/v1/active");
  for(const [k,v] of Object.entries({q,source:"vinted",market:"es",condition:"new_with_tags",per_page:"100"}))url.searchParams.set(k,v);
  data.quota={month,attempts:++count};
  const r=await fetch(url,{headers:{Authorization:"Bearer "+key,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(20000)});
  if(!r.ok)throw Error("Anuncios HTTP "+r.status+"; se conserva la muestra anterior.");
  const b=await r.json();
  if(b.market!=="es"||!Array.isArray(b.items)||!["ok","ok_cached","no_match"].includes(b.live_status?.vinted))throw Error("Respuesta española no verificable.");
  queries.set(q,b.items);
  return b.items;
 }
 const jobs=requested?cat.filter(m=>m.sku===requested):sorted.slice(0,2);
 for(const model of jobs){
  const {sku}=model;
  try {
   const exact=await search(sku);if(!exact)break;
   const classic=sku==="CW2288-111"||sku==="CW2288-001";
   const descriptor=model.title.split("·").at(-1).split("/").at(0).trim().split(/\s+/).slice(0,3).join(" ");
   const broad=await search(classic?"Nike Air Force 1":"Nike Air Force 1 "+descriptor);
   if(!broad&&data.products[sku]?.titleSearch)break;
   const candidates=(broad??[]).filter(x=>base(x)&&titleEligible(x)).sort((a,b)=>Number(titlePlausible(b,model))-Number(titlePlausible(a,model)));
   const photos=await inspectPhotos(candidates);
   const sizes=groupActive([...exact,...(broad??[])],sku,{model,photos});
   data.products[sku]={checkedAt:new Date(now).toISOString(),titleSearch:Boolean(broad),sizes};
   console.log(sku+": "+candidates.length+" candidatos por título; "+photos.size+" con código legible en fotos; "+Object.values(sizes).filter(x=>x.count).length+" tallas comparables; "+Object.values(sizes).filter(x=>x.possible?.length).length+" tallas con candidatos.");
  }catch(e){console.log(/^Anuncios HTTP/.test(e?.message)?e.message:"La fuente no devolvió una respuesta verificable del mercado español.");failures++;break;}
 }
 writeFileSync(dest,JSON.stringify(data,null,2)+"\n");
 if(failures)process.exitCode=1;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await run();
