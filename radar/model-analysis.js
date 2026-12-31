(() => {
"use strict";
const cents=n=>Math.round(n*100), valid=n=>Number.isFinite(n)&&n>0, sizeOK=s=>/^\d{2}(?:\.\d{1,2})?$/.test(s)&&Number(s)>=20&&Number(s)<=60;
const median=a=>{const b=[...a].sort((a,b)=>a-b),i=(b.length-1)/2;return b.length?(b[Math.floor(i)]+b[Math.ceil(i)])/2:null;};
const fresh=(stamp,now,max)=>{const a=now-Date.parse(stamp);return Number.isFinite(a)&&a>=0&&a<max*86400000;};
const current=(r,now)=>fresh(r.checkedAt,now,2)&&(!r.until||Date.parse(r.until)>now)&&(!r.reviewAfter||Date.parse(r.reviewAfter)>now);
function postage(shop,price,note){
 if(shop==="Privalia")return {amount:395,kind:"minimum"};
 if(shop==="Footshop"&&/5,49 €/.test(note))return {amount:549,kind:"minimum"};
 if(shop==="11teamsports"&&price>7500&&/envío gratis/i.test(note))return {amount:0,kind:"exact"};
 if(shop==="NOIRFONCE")return {amount:price>=8000?0:390,kind:"exact"};
 if(shop==="AFEW STORE")return {amount:price>=25000?0:price>=14000?599:899,kind:"exact"};
 if(shop==="Otrium"&&/envío estándar 10 €.*gratis desde 150 €/i.test(note))return {amount:price>=15000?0:1000,kind:"exact"};
 if(shop==="Basketball Emotion"&&/desde 60 €/.test(note))return {amount:price>=6000?0:/4,99 €/.test(note)?499:null,kind:"exact"};
 if(shop==="Foot Locker"&&/5,49 € sin FLX/.test(note))return {amount:549,kind:"exact"};
 if(shop==="Nike"&&price>=9900&&/envío estándar gratis/i.test(note))return {amount:0,kind:"exact"};
 if(shop==="Ekinsport"&&/envío estándar gratis/i.test(note)&&(!/superiores a 60/.test(note)||price>6000))return {amount:0,kind:"exact"};
 if(shop==="Unoporciento"&&price>=4999&&/envío gratis/i.test(note))return {amount:0,kind:"exact"};
 return {amount:null,kind:"unknown"};
}
function bestPurchases(model,retail,saving,now=Date.now()){
 if(!model||!fresh(retail?.checkedAt,now,6/24)||!Array.isArray(retail.offers))return {exact:null,minimum:null,unknown:0,verified:0,stale:true};
 const rows=[];
 for(const r of retail.offers){
  if(r.sku!==model.sku||!valid(r.price)||!Array.isArray(r.sizes)||!r.sizes.length||!Array.isArray(model.offers))continue;
  const entry=model.offers.find(x=>x[0]===r.shop&&x[3]===r.url&&x[2]===r.price);
  if(!entry)continue;
  const available=r.sizes.filter(s=>sizeOK(s)&&entry[5]?.some(x=>String(x)===s)).sort((a,b)=>+a-+b);
  if(!available.length)continue;
  const base=cents(r.price), options=[{buy:base,code:null}];
  for(const x of saving?.shops?.[r.shop]||[]){
   if(x.sku!==r.sku||x.exactPrice!==r.price||!current(x,now)||!["OFF10","WS-20"].includes(x.code))continue;
   const discount=valid(x.calc?.fixed)?cents(x.calc.fixed):valid(x.calc?.percent)?Math.round(base*x.calc.percent/100):0;
   if(discount>0&&discount<base)options.push({buy:base-discount,code:x.code});
  }
  for(const o of options){
   const ship=postage(r.shop,o.buy,r.note||"");
   rows.push({...o,base,ship:ship.amount,kind:ship.kind,total:ship.amount===null?null:o.buy+ship.amount,shop:r.shop,url:r.url,size:available[0],sizes:available,note:r.note||"",checkedAt:retail.checkedAt});
  }
 }
 const rank=arr=>arr.filter(r=>Number.isFinite(r.total)).sort((a,b)=>a.total-b.total||a.buy-b.buy||a.shop.localeCompare(b.shop))[0]||null;
 return {exact:rank(rows.filter(r=>r.kind==="exact")),minimum:rank(rows.filter(r=>r.kind==="minimum")),unknown:rows.filter(r=>r.kind==="unknown").length,verified:new Set(rows.map(r=>r.url)).size,stale:false};
}
function activeStats(sku,active,now=Date.now()){
 const entry=active&&Object.hasOwn(active,sku)?active[sku]:null;
 if(!fresh(entry?.checkedAt,now,8)||!entry?.sizes)return {exact:null,similar:0,stale:!!entry};
 const all=new Map();let similar=0;
 for(const [size,row] of Object.entries(entry.sizes)){
  if(!sizeOK(size))continue;
  for(const r of row?.possible||[]){if(valid(r.price))similar++}
  if(!Number.isInteger(row?.count)||row.count<=0)continue;
  for(const r of row.examples||[]){
   if(!valid(r.price)||!["title_ref","photo_label"].includes(r.evidence))continue;
   let u;try{u=new URL(r.url)}catch{continue}
   if(u.origin!=="https://www.vinted.es"||!/^\/items\/\d+/.test(u.pathname))continue;
   const id=u.pathname.match(/^\/items\/(\d+)/)[1];
   if(!all.has(id))all.set(id,{size,price:cents(r.price),url:u.href});
  }
 }
 const rows=[...all.values()].sort((a,b)=>a.price-b.price);
 if(!rows.length)return {exact:null,similar,stale:false};
 return {exact:{count:rows.length,sizeCount:new Set(rows.map(x=>x.size)).size,min:rows[0].price,max:rows.at(-1).price,median:median(rows.map(x=>x.price)),examples:rows.slice(0,5),checkedAt:entry.checkedAt},similar,stale:false};
}
function soldStats(report){
 const entries=Object.entries(report?.sizes||{}).filter(([s,r])=>sizeOK(s)&&Number.isSafeInteger(r.count)&&r.count>0);
 const totalCount=entries.reduce((s,[,r])=>s+r.count,0);
 const usable=entries.filter(([,r])=>r.count>=5&&valid(r.mean));
 if(!usable.length)return {totalCount,exact:null};
 const count=usable.reduce((s,[,r])=>s+r.count,0), means=usable.map(([,r])=>cents(r.mean));
 return {totalCount,exact:{count,sizeCount:usable.length,mean:Math.round(usable.reduce((s,[,r])=>s+cents(r.mean)*r.count,0)/count),medianSizeMeans:median(means),min:Math.min(...means),max:Math.max(...means),checkedAt:report.checkedAt}};
}
function analyze(model,retail,saving,report,active,opts={}){
 const now=opts.now??Date.now(),buy=bestPurchases(model,retail,saving,now);
 if(!model?.sku)return {sku:"",buy,sold:{totalCount:0,exact:null},asks:{exact:null,similar:0},comparison:null};
 const sold=soldStats(report),asks=activeStats(model.sku,active,now),cost=buy.exact?.total??null;
 const signal=sold.exact||asks.exact;
 const comparison=signal&&cost!==null?{kind:sold.exact?"sold":"asked",low:signal.min-cost,high:signal.max-cost,central:(sold.exact?signal.mean:signal.median)-cost,roi:100*(signal.min-cost)/cost}:null;
 return {sku:model.sku,buy,sold,asks,comparison};
}
globalThis.Force07ModelRadar=Object.freeze({analyze,bestPurchases,activeStats,soldStats,median});
})();
