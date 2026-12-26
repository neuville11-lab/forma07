(()=>{
"use strict";
const d=globalThis.FORMA07_SAVING_DATA;
if(!d)return;
const kinds={caja:"Descuento en caja",posible:"Oferta condicionada",cashback:"Cashback posterior",saldo:"Vale futuro",limite:"Sin aplicar"};
const node=(tag,text,cls)=>{const a=document.createElement(tag);if(text!=null)a.textContent=text;if(cls)a.className=cls;return a;};
const link=(text,url)=>{const a=node("a",text);try{const u=new URL(url);if(u.protocol==="https:"&&!u.username&&!u.password)a.href=u.href;}catch{}a.target="_blank";a.rel="noopener noreferrer";return a;};
const euro=n=>new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR"}).format(n);
const cents=n=>Math.round((n+Number.EPSILON)*100)/100;
const percent=n=>new Intl.NumberFormat("es-ES",{style:"percent",maximumFractionDigits:2}).format(n/100);
const validPrice=p=>Number.isFinite(p)&&p>0;
const current=(e,now=Date.now())=>[e.until,e.reviewAfter].every(t=>!t||(Number.isFinite(Date.parse(t))&&now<Date.parse(t)));
const calcAllowed=e=>e.eligibility==="confirmed"||e.eligibility==="conditional";
function rows(merchant,sku){return (d.shops[merchant]||[]).filter(e=>current(e)&&(!e.sku||!sku||e.sku===sku)&&(!Array.isArray(e.skus)||!sku||e.skus.includes(sku))&&(!e.excludedSkus||!sku||!e.excludedSkus.includes(sku)));}
const logoFiles={"ShopBuddies":"shopbuddies",CashbackXL:"cashbackxl",Rakuten:"rakuten",TopCashback:"topcashback",Beruby:"beruby",BestPrice:"bestprice",iGraal:"igraal"};
const logoRoot=new URL("logos/",document.currentScript.src);
function logo(brand){
 const base=node("span",null,"cashback-logo");base.setAttribute("aria-hidden","true");
 if(!logoFiles[brand]){base.textContent=(brand||"C").slice(0,1);return base;}
 const img=node("img");img.alt="";img.width=36;img.height=36;img.decoding="async";img.addEventListener("error",()=>{img.remove();base.textContent=brand.slice(0,1);},{once:true});img.src=new URL(logoFiles[brand]+".png",logoRoot).href;base.append(img);return base;
}
const brandOf=e=>e.brand||Object.keys(logoFiles).find(name=>e.title.startsWith(name+" · "));
const unknown={kind:"unknown",amount:null};
function shipAt(ctx,p){
 const q=ctx?.delivery?.(p);
 return q&&["exact","minimum"].includes(q.kind)&&Number.isFinite(q.amount)&&q.amount>=0?q:unknown;
}
function totalLabel(merch,shipping){
 if(!validPrice(merch)&&merch!==0)return "Sin calcular";
 if(shipping.kind==="exact")return euro(cents(merch+shipping.amount));
 if(shipping.kind==="minimum")return "Desde "+euro(cents(merch+shipping.amount));
 return euro(merch)+" + envío por confirmar";
}
function couponQuote(item,price,ctx,now=Date.now()){
 if(!current(item,now)||!calcAllowed(item)||!validPrice(price)||ctx?.online===false||item.min&&price<item.min)return null;
 if(item.requiresFullPrice&&!ctx?.fullPrice||Number.isFinite(item.exactPrice)&&Math.abs(price-item.exactPrice)>.001)return null;
 if(item.shippingFree)return {merch:price,discount:0,shipping:{kind:"exact",amount:0},shippingFree:true};
 const c=item.calc;if(!c||(!Number.isFinite(c.fixed)&&!Number.isFinite(c.percent)))return null;
 const discount=cents(Math.min(Number.isFinite(c.fixed)?c.fixed:price*c.percent/100,Number.isFinite(c.cap)?c.cap:Infinity));
 if(discount<=0||discount>=price)return null;
 const merch=cents(price-discount);
 return {merch,discount,shipping:item.memberShippingFree?{kind:"exact",amount:0}:shipAt(ctx,merch),shippingFree:false};
}
function cashQuote(item,rate,price,ctx,coupon=null,now=Date.now()){
 if(!current(item,now)||!calcAllowed(item)||!validPrice(price)||ctx?.online===false||!Number.isFinite(rate)||rate<=0||rate>=100||item.requiresFullPrice&&!ctx?.fullPrice||Number.isFinite(item.exactPrice)&&Math.abs(price-item.exactPrice)>.001)return null;
 if(item.calc?.base!=="netVat"&&item.calc?.base!=="gross")return null;
 if(coupon&&(!coupon.item.id||!(item.combineCoupons||[]).includes(coupon.item.id)))return null;
 const merch=coupon?.quote.merch??price;
 if(item.min&&merch<item.min)return null;
 const base=item.calc.base==="netVat"?merch/1.21:merch;
 const back=cents(Math.min(base*rate/100,Number.isFinite(item.calc.cap)?item.calc.cap:Infinity));
 const shipping=coupon?.quote.shipping??shipAt(ctx,merch);
 return {merch,back,shipping,net:cents(merch-back),label:totalLabel(cents(merch-back),shipping)};
}
// Pure calculation surface for regression and future maintenance.
globalThis.FORMA07_SAVING_MATH={couponQuote,cashQuote,totalLabel,current};
function info(item,price){
 const detail=node("div",null,"saving-entry");
 detail.append(node("p",item.detail||"Consulta las condiciones antes de comprar."));
 if(item.min&&validPrice(price)&&price<item.min)detail.append(node("p","El precio publicado de este par no alcanza el mínimo de "+euro(item.min)+".","saving-note"));
 if(item.until)detail.append(node("p","Hasta "+new Intl.DateTimeFormat("es-ES",{dateStyle:"medium",timeZone:"Europe/Madrid"}).format(new Date(item.until))+".","saving-note"));
 if(item.checkedAt)detail.append(node("p","Comprobado: "+item.checkedAt.slice(0,10).split("-").reverse().join("/"),"saving-note"));
 if(item.href)detail.append(link("Ver condiciones ↗",item.href));
 return detail;
}
function more(item,price){
 const details=node("details",null,"saving-fold");
 details.append(node("summary","Condiciones y fuente"),info(item,price));return details;
}
function shortChip(text,kind){return node("span",text,"saving-chip saving-"+kind);}
function couponRow(item,price,ctx,quoted){
 const q=quoted,box=node("article",null,"promo-line");
 const top=node("div",null,"promo-line-main");
 const left=node("div",null,"promo-identity");
 left.append(shortChip(item.eligibility==="confirmed"?"Condiciones verificadas":item.eligibility==="conditional"?"Sujeto a condiciones":kinds[item.tag],item.tag),node("strong",item.short||item.title));
 if(item.code)left.append(node("code",item.code,"promo-code"));
 if(item.min)left.append(node("small","Pedido desde "+euro(item.min)));
 if(item.sku&&!validPrice(price))left.append(node("small","Ref. "+item.sku));
 if(item.method&&!item.code)left.append(node("small",item.method));
 if(item.until&&Number.isFinite(Date.parse(item.until)))left.append(node("small","Hasta "+new Intl.DateTimeFormat("es-ES",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",timeZone:"Europe/Madrid"}).format(new Date(item.until))));
 const right=node("div",null,"promo-amount");
 if(q){
  if(q.shippingFree)right.append(node("strong","Envío 0 €"));
  else right.append(node("strong","−"+euro(q.discount)));
  right.append(node("small",q.shippingFree?"Total estimado con promoción":"Pagarías si se aplica"),node("b",totalLabel(q.merch,q.shipping)));
  if(!q.shippingFree)right.append(node("small","Producto "+euro(q.merch)+" · "+(q.shipping.kind==="unknown"?"envío por confirmar":(q.shipping.kind==="minimum"?"envío desde ":"envío ")+euro(q.shipping.amount))));
 }else right.append(node("strong",item.min&&validPrice(price)&&price<item.min?"No alcanza el mínimo":item.flag||"Por confirmar"));
 top.append(left,right);box.append(top,more(item,price));return box;
}
function cashRow(item,price,ctx,couponQuotes){
 const brand=brandOf(item)||"Cashback",rates=item.calc?.rates||[];
 const alternatives=[];
 for(const entry of rates){
  if(entry.requiresFullPrice&&!ctx?.fullPrice)continue;
  const standalone=cashQuote(item,entry.rate,price,ctx);
  if(standalone)alternatives.push({entry,q:standalone,coupon:null});
  for(const coupon of couponQuotes){
   const q=cashQuote(item,entry.rate,price,ctx,coupon);
   if(q)alternatives.push({entry,q,coupon});
  }
 }
 alternatives.sort((a,b)=>a.q.net+(a.q.shipping.amount??Infinity)-b.q.net-(b.q.shipping.amount??Infinity)||b.q.back-a.q.back);
 const card=node("article",null,"cashback-line cashback-expanded");
 const top=node("div",null,"cashback-line-head"),identity=node("div",null,"cashback-name"),amount=node("div",null,"cashback-value");
 const best=alternatives[0];
 identity.append(node("strong",brand),node("small",item.flag||item.title));
 if(best){amount.append(node("strong",percent(best.entry.rate)),node("small","−"+euro(best.q.back)+" después"));}
 else amount.append(node("strong",item.rateLabel||item.flag||"Consultar"),node("small","No descontado"));
 top.append(logo(brand),identity,amount);card.append(top);
 if(best){
  const list=node("div",null,"cashback-prices");
  for(const {entry,q,coupon} of alternatives){
   const row=node("div",null,"cashback-price-row");
   const label=coupon?"Cupón "+(coupon.item.code||coupon.item.short||coupon.item.title)+" + cashback":"Sin sumar cupón";
   row.append(node("span",entry.label?entry.label+" · "+label:label),node("strong",q.label));
   list.append(row);
  }
  card.append(list,node("p",item.calc.base==="netVat"?"Base: producto sin IVA ni envío. Estimación si el portal valida la compra.":"Base: producto con IVA, sin envío. Estimación si el portal valida la compra.","saving-note"));
 }else if(rates.length)card.append(node("p","No calculamos el coste: falta confirmar base, elegibilidad o condición.","saving-note"));
 card.append(more(item,price));return card;
}
function grouped(entries,price,ctx){
 const list=node("div",null,"saving-entry-list");
 const coupons=entries.filter(e=>e.tag==="caja"||e.tag==="posible");
 const cashback=entries.filter(e=>e.tag==="cashback");
 const notes=entries.filter(e=>!coupons.includes(e)&&!cashback.includes(e));
 const couponQuotes=coupons.map(item=>({item,quote:couponQuote(item,price,ctx)})).filter(x=>x.quote);
 if(coupons.length){
  const heading=node("div",null,"promo-section-heading");heading.append(node("strong","Cupones y promociones"),node("small","Antes de pagar"));list.append(heading);
  coupons.forEach(item=>list.append(couponRow(item,price,ctx,couponQuotes.find(x=>x.item===item)?.quote)));
 }else if(validPrice(price))list.append(node("p","Sin cupón adicional comprobado para esta oferta.","saving-note no-promo"));
 if(cashback.length){
  const block=node("section",null,"cashback-comparison");
  const heading=node("div",null,"promo-section-heading");heading.append(node("strong","Cashback"),node("small","Precio efectivo estimado"));block.append(heading);
  block.append(node("p","Elige un portal. El precio efectivo solo se consigue si valida la compra; los cupones se suman únicamente cuando está permitida su combinación.","saving-note"));
  const ranking=cashback.slice().sort((a,b)=>{
   const best=e=>Math.max(0,...(e.calc?.rates||[]).map(r=>cashQuote(e,r.rate,price,ctx)?.back||0));
   return best(b)-best(a);
  });
  const primary=node("div",null,"cashback-ranked");
  ranking.slice(0,3).forEach(item=>primary.append(cashRow(item,price,ctx,couponQuotes)));block.append(primary);
  if(ranking.length>3){const rest=node("details",null,"cashback-alternatives");rest.append(node("summary","Más plataformas y condiciones"));const inner=node("div",null,"saving-entry-list");ranking.slice(3).forEach(item=>inner.append(cashRow(item,price,ctx,couponQuotes)));rest.append(inner);block.append(rest);}
  list.append(block);
 }else if(validPrice(price))list.append(node("p","Sin cashback verificable para esta oferta.","saving-note no-promo"));
 if(notes.length){
  const other=node("details",null,"saving-fold");
  other.append(node("summary","Exclusiones, vales y otras condiciones"),...notes.map(e=>{const box=node("div",null,"saving-entry");box.append(shortChip(kinds[e.tag],e.tag),node("strong",e.title),info(e,price));return box;}));
  list.append(other);
 }
 return list;
}
function promotionSummary(merchant,sku,price,ctx){
 if(!validPrice(price))return null;
 const entries=rows(merchant,sku),shipping=shipAt(ctx,price);
 const normal=shipping.kind==="exact"?cents(price+shipping.amount):null;
 const coupons=entries.filter(e=>e.tag==="caja"||e.tag==="posible").map(item=>({item,quote:couponQuote(item,price,ctx)})).filter(x=>x.quote&&x.quote.shipping.kind==="exact").map(x=>({...x,total:cents(x.quote.merch+x.quote.shipping.amount)})).filter(x=>normal===null||x.total<normal).sort((a,b)=>a.total-b.total);
 const cash=[];
 for(const item of entries.filter(e=>e.tag==="cashback")){
  for(const entry of item.calc?.rates||[]){
   if(entry.requiresFullPrice&&!ctx?.fullPrice)continue;
   for(const coupon of [null,...coupons]){
    const q=cashQuote(item,entry.rate,price,ctx,coupon);
    if(q&&q.shipping.kind==="exact")cash.push({item,entry,q,coupon,total:cents(q.net+q.shipping.amount)});
   }
  }
 }
 cash.sort((a,b)=>a.total-b.total);
 return {normal,coupons,cash};
}
function deadline(item){
 if(!item.until||!Number.isFinite(Date.parse(item.until)))return "";
 return new Intl.DateTimeFormat("es-ES",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",timeZone:"Europe/Madrid"}).format(new Date(item.until));
}
function highlight(merchant,sku,price,ctx){
 const info=promotionSummary(merchant,sku,price,ctx);
 if(!info||!info.coupons.length&&!info.cash.length)return null;
 const area=node("section",null,"offer-highlight");
 const coupon=info.coupons[0],cash=info.cash[0],normal=info.normal;
 if(coupon){
  const {item,quote,total}=coupon;
  const panel=node("div",null,"highlight-primary");
  const head=node("div",null,"highlight-topline");
  head.append(node("span",item.code?"OFERTA CON CÓDIGO":quote.shippingFree?"OFERTA DE ENVÍO":"OFERTA ESPECIAL"));
  if(normal!==null)head.append(node("span","AHORRAS "+euro(cents(normal-total)),"highlight-saved"));
  const body=node("div",null,"highlight-body"),prices=node("div",null,"highlight-price-stack");
  if(normal!==null)prices.append(node("del",euro(normal),"highlight-original"));
  prices.append(node("strong",euro(total),"highlight-effective"),node("span","Total estimado con envío a Península","highlight-label"));
  const code=node("div",null,"highlight-code-stack");
  if(item.code)code.append(node("span","CÓDIGO", "highlight-code-label"),node("code",item.code,"highlight-code"));
  else code.append(node("span","CONDICIÓN","highlight-code-label"),node("strong",item.method||item.short||item.title,"highlight-method"));
  const expires=deadline(item);if(expires)code.append(node("small","Hasta "+expires,"highlight-expiry"));
  body.append(prices,code);
  const foot=node("div",null,"highlight-breakdown");
  foot.append(node("span","Producto "+euro(quote.merch)+" · Envío "+euro(quote.shipping.amount)),node("span","Si la tienda aplica la promoción"));
  panel.append(head,body,foot);area.append(panel);
 }
 if(cash){
  const panel=node("div",null,coupon?"highlight-cash-secondary":"highlight-primary highlight-cash-only");
  const {item,entry,q,total}=cash;
  const head=node("div",null,"highlight-topline");
  head.append(node("span",cash.coupon?"CUPÓN + CASHBACK":"CASHBACK POSTERIOR"));
  if(normal!==null&&normal>total)head.append(node("span","AHORRAS "+euro(cents(normal-total)),"highlight-saved"));
  const body=node("div",null,"highlight-body"),prices=node("div",null,"highlight-price-stack");
  if(normal!==null)prices.append(node("del",euro(normal),"highlight-original"));
  prices.append(node("strong",euro(total),"highlight-effective"),node("span",coupon&&!cash.coupon?"Precio efectivo sin sumar el cupón":"Precio efectivo estimado con envío","highlight-label"));
  const code=node("div",null,"highlight-code-stack");
  code.append(node("span",brandOf(item)||"Portal cashback","highlight-code-label"),node("strong",percent(entry.rate),"highlight-code"),node("small","Recuperarías "+euro(q.back),"highlight-expiry"));
  body.append(prices,code);
  const foot=node("div",null,"highlight-breakdown");
  foot.append(node("span","Pagas "+euro(cents(q.merch+q.shipping.amount))+" · recuperas "+euro(q.back)),node("span","Solo tras validación del portal"));
  panel.append(head,body,foot);area.append(panel);
 }
 return area;
}
function catalogCoupon(offerContexts,sku){
 const candidates=[];
 for(const entry of offerContexts||[]){
  const p=promotionSummary(entry.merchant,sku,entry.price,entry.ctx);
  if(!p)continue;
  for(const c of p.coupons.filter(c=>c.item.code&&!c.quote.shippingFree&&p.normal!==null))candidates.push({...c,merchant:entry.merchant});
 }
 candidates.sort((a,b)=>a.total-b.total);
 if(!candidates.length)return null;
 const chosen=candidates[0],out=node("div",null,"catalog-promo-badge");
 out.append(node("span","Con "+chosen.item.code+" · "+chosen.merchant),node("strong",euro(chosen.total)+" con envío"));
 return out;
}
function offer(merchant,sku,price,ctx){
 const entries=rows(merchant,sku);
 const hasHighlight=Boolean(ctx?.compact);
 const block=node(hasHighlight?"details":"section",null,"offer-saving offer-saving-visible"+(hasHighlight?" savings-compact":""));
 const header=node(hasHighlight?"summary":"div",null,"saving-main-heading");header.append(node("strong",hasHighlight?"Más descuentos, cashback y condiciones":"Ahorro adicional"),node("small",d.date?"Revisión "+d.date.split("-").reverse().join("/"):"Consulta condiciones"));block.append(header);
 block.append(grouped(entries,price,ctx));
 return block;
}
/* One comparable operation, shared by catalogue, studio and shop list. */
const publicCoupon=e=>e.tag==="caja"&&Boolean(e.sku&&e.code&&Number.isFinite(e.exactPrice))&&!e.shippingFree;
const personalRate=e=>/cliente nuevo|cliente recurrente|primera compra|nuevos clientes/i.test(e.label||"");
function operationOptions(merchant,sku,price,ctx={},personal=false,now=Date.now()){
 if(!validPrice(price))return {base:null,operations:[]};
 const shipping=shipAt(ctx,price),normal=shipping.kind!=="unknown"?cents(price+shipping.amount):null;
 const base={merchant,price,merch:price,shipping,payNow:normal,total:normal,coupon:null,cash:null,personal:false};
 if(ctx.online===false)return {base,operations:[base]};
 const entries=rows(merchant,sku).filter(e=>current(e,now));
 const coupons=entries.filter(e=>(e.tag==="caja"||e.tag==="posible")&&(publicCoupon(e)||personal))
  .map(item=>({item,quote:couponQuote(item,price,ctx,now),personal:!publicCoupon(item)}))
  .filter(c=>c.quote&&c.quote.shipping.kind!=="unknown");
 const operations=normal===null?[]:[base];
 for(const c of coupons){
  const payNow=cents(c.quote.merch+c.quote.shipping.amount);
  operations.push({...base,merch:c.quote.merch,shipping:c.quote.shipping,payNow,total:payNow,coupon:c,personal:c.personal});
 }
 for(const item of entries.filter(e=>e.tag==="cashback")){
  for(const entry of item.calc?.rates||[]){
   if(entry.requiresFullPrice&&!ctx.fullPrice||personalRate(entry)&&!personal)continue;
   for(const c of [null,...coupons]){
    const q=cashQuote(item,entry.rate,price,ctx,c,now);
    if(!q||q.shipping.kind==="unknown")continue;
    const payNow=cents(q.merch+q.shipping.amount);
    operations.push({...base,merch:q.merch,shipping:q.shipping,payNow,total:cents(payNow-q.back),coupon:c,cash:{item,entry,q},personal:Boolean(c?.personal||personalRate(entry))});
   }
  }
 }
 operations.sort((a,b)=>a.total-b.total||a.payNow-b.payNow||Number(a.personal)-Number(b.personal)||Number(Boolean(a.cash||a.coupon))-Number(Boolean(b.cash||b.coupon))||String(a.cash?.item.brand||a.coupon?.item.id||"").localeCompare(String(b.cash?.item.brand||b.coupon?.item.id||"")));
 return {base,operations};
}
function bestOperation(...args){const {base,operations}=operationOptions(...args);return operations[0]||base;}
function operationStages(...args){
 const {base,operations}=operationOptions(...args);if(!base)return null;
 const winner=operations[0]||base;
 const promo=winner.coupon?operations.find(o=>o.coupon===winner.coupon&&!o.cash):operations.find(o=>o.coupon&&!o.cash);
 const cash=winner.cash?winner:operations.find(o=>o.cash&&(!promo||o.coupon===promo.coupon))||operations.find(o=>o.cash&&!o.coupon);
 return {base,winner,promo:promo||null,cash:cash||null};
}
function operationShipping(op){return op.shipping.kind==="minimum"?"Envío desde "+euro(op.shipping.amount)+" · confirma en cesta":"Envío "+(op.shipping.amount===0?"gratis":euro(op.shipping.amount));}
function operationName(op){
 if(!op?.coupon)return null;
 const e=op.coupon.item;
 return e.code?e.code:e.method||e.short||e.title;
}
function operationBadge(op,unknownAlternative=false){
 if(!op)return null;
 const out=node("div",null,"catalog-winning");
 out.append(node("strong",op.merchant,"catalog-winning-store"));
 if(op.total===null){out.append(node("small","Envío por confirmar · no es coste final"));return out;}
 if(op.coupon){
  const chip=node("span",null,"catalog-winning-method");
  chip.append(node("span",op.coupon.quote.shippingFree?"Envío con":"Con"),node("code",operationName(op)));out.append(chip);
 }
 if(op.cash){
  const brand=brandOf(op.cash.item)||"Cashback";
  const method=node("span",null,"catalog-winning-method cashback-winner");
  method.append(logo(brand),node("span",brand+" · "+percent(op.cash.entry.rate)));out.append(method);
  out.append(node("small","Pagas "+(op.shipping.kind==="minimum"?"desde ":"")+euro(op.payNow)+" · recuperas "+euro(op.cash.q.back)+" si se valida"));
 }else out.append(node("small",operationShipping(op)+(op.personal?" · condición personal":"")));
 if(op.cash&&op.shipping.kind==="minimum")out.append(node("small",operationShipping(op)));
 if(op.cash&&op.personal)out.append(node("small","Ventaja personal: "+(op.cash.entry.label||operationName(op)||"comprueba elegibilidad")));
 if(unknownAlternative)out.append(node("small","Hay otra tienda con envío sin confirmar"));
 return out;
}
function stageTotal(op){return op.total===null?"Por confirmar":(op.shipping.kind==="minimum"?"Desde ":"")+euro(op.total);}
function stageShip(op){return op.shipping.kind==="unknown"?"Envío por confirmar":operationShipping(op);}
function stageRow(number,title,op,{note=null,winning=false,extra=null}={}){
 const row=node("div",null,"price-stage"+(winning?" stage-winner":"")+(!op?" stage-inactive":""));
 const left=node("div",null,"stage-meta"),label=node("div",null,"stage-label");label.append(node("span",number,"stage-number"),node("strong",title));left.append(label);
 if(extra)left.append(extra);
 if(op)left.append(node("small","Producto "+euro(op.merch)+" · "+stageShip(op).toLowerCase(),"stage-breakdown"));
 if(note)left.append(node("small",note,"stage-note"));
 row.append(left);
 if(op){const right=node("div",null,"stage-amount");right.append(node("span",op.cash?"Coste efectivo estimado":"Total a pagar"),node("strong",stageTotal(op)));row.append(right);}
 return row;
}
function signupStage(cash){
 if(!cash)return null;
 const brand=brandOf(cash.cash.item);const program=(d.signupPrograms||[]).find(x=>x.brand===brand&&current(x)&&x.eligibility!=="unverified");if(!program)return null;
 const infoLine=node("div",null,"stage-method");infoLine.append(logo(brand),node("strong",program.title));
 const terms=node("div",null,"stage-note");terms.append(node("span",program.detail));if(program.href)terms.append(link("Ver condiciones oficiales ↗",program.href));if(program.withdrawalHref)terms.append(link("Condiciones de retirada ↗",program.withdrawalHref));
 const eligiblePotential=program.singlePurchaseCashCredit===true&&cash.total!==null&&Number.isFinite(program.amount)&&cash.total>=program.amount;
 const note=eligiblePotential?"Coste efectivo potencial tras saldo: "+(cash.shipping.kind==="minimum"?"desde ":"")+euro(cents(cash.total-program.amount))+" · no descuento inmediato ni incluido en el orden.":"Bonificación independiente; no se ha restado al precio de este par.";
 const row=stageRow("4","Si eres nuevo/a en "+brand,null,{extra:infoLine,note});row.querySelector(".stage-meta").append(terms);return row;
}
// A gift-card purchase is an independent payment route, not merchant cashback.
function giftQuote(merchant,sku,price,ctx={},now=Date.now()){
 if(!validPrice(price)||ctx.online===false)return null;
 const item=rows(merchant,sku).find(x=>x.gift&&current(x,now)&&x.eligibility==="conditional");if(!item)return null;
 const g=item.gift,shipping=shipAt(ctx,price);const max=Math.floor(Math.min(price,g.max));const den=g.denominations.filter(x=>Number.isInteger(x)&&x>0).sort((a,b)=>b-a);
 if(!Number.isFinite(max)||max<1||!den.length||!Number.isFinite(g.rate)||g.rate<=0)return null;
 const ways=Array(max+1).fill(null);ways[0]=[];
 for(let n=1;n<=max;n++)for(const amount of den){const prev=ways[n-amount];if(prev&&(!ways[n]||prev.length+1<ways[n].length))ways[n]=[...prev,amount];}
 let nominal=max;while(nominal>0&&!ways[nominal])nominal--;if(!nominal)return null;
 const cards=ways[nominal].sort((a,b)=>b-a),back=cents(nominal*g.rate/100),payNow=shipping.kind==="unknown"?null:cents(price+shipping.amount);
 return {item,price,merch:price,shipping,nominal,cards,back,remainder:cents(price-nominal),remainingCard:0,payNow,total:payNow===null?null:cents(payNow-back),cash:{item,entry:{rate:g.rate},q:{back}}};
}
function invitationQuote(merchant,sku,price,ctx={},now=Date.now()){
 if(!validPrice(price)||ctx.online===false)return null;
 const item=rows(merchant,sku).find(x=>x.hypotheticalVoucher&&current(x,now));if(!item)return null;
 const discount=item.hypotheticalVoucher.fixed;if(!Number.isFinite(discount)||discount<=0||discount>=price)return null;
 const merch=cents(price-discount),shipping=shipAt(ctx,merch),total=shipping.kind==="unknown"?null:cents(merch+shipping.amount);return {item,price,merch,shipping,total,payNow:total};
}
function giftStage(gift){
 if(!gift)return null;const brand=brandOf(gift.item)||"Portal";const method=node("div",null,"stage-method");method.append(logo(brand),node("strong",brand+" · "+percent(gift.item.gift.rate)+" sobre tarjetas"));const cards=gift.cards.map(x=>euro(x)).join(" + ");
 const extraPay=gift.shipping.kind==="unknown"?euro(gift.remainder)+" + portes por confirmar":(gift.shipping.kind==="minimum"?"desde ":"")+euro(cents(gift.remainder+gift.shipping.amount));
 const note="Compras tarjetas: "+cards+" = "+euro(gift.nominal)+". Pagas en tienda la diferencia y portes: "+extraPay+". Recuperas "+euro(gift.back)+" si "+brand+" valida la compra de los vales. Saldo sobrante: 0 €. Alternativa condicionada a que Zalando admita los vales en esa cesta; no incluida en el orden ni acumulada con otro cashback o código.";
 const row=stageRow("↳","Alternativa: tarjeta regalo",gift,{note,extra:method});const detail=node("div",null,"stage-note");detail.append(link("Ver / comprar tarjetas en "+brand+" ↗",gift.item.href));row.querySelector(".stage-meta").append(detail);return row;
}
function operationPanel(merchant,sku,price,ctx,personal){
 const s=operationStages(merchant,sku,price,ctx,personal);if(!s)return null;
 const {base,winner,promo,cash}=s;const gift=giftQuote(merchant,sku,price,ctx);const invitation=invitationQuote(merchant,sku,price,ctx);
 const area=node("section",null,"offer-highlight price-stages");
 const panel=node("div",null,"price-stage-list");
 panel.append(stageRow("1","Sin código",base,{winning:!winner.coupon&&!winner.cash,note:base.shipping.kind==="minimum"?"Coste mínimo estimado · confirma en cesta":null}));
 if(promo){const method=node("div",null,"stage-method");method.append(node("code",operationName(promo)));const expires=deadline(promo.coupon.item);if(expires)method.append(node("small","Hasta "+expires));panel.append(stageRow("2","Con código / promoción",promo,{extra:method,winning:!!winner.coupon&&!winner.cash&&winner.coupon===promo.coupon,note:promo.personal?"Solo si cumples la condición personal":null}));}
 else if(invitation){const method=node("div",null,"stage-method");method.append(node("code","Cheque de invitación −10 €"));panel.append(stageRow("2","Si tienes cheque válido",invitation,{extra:method,note:"Ejemplo hipotético para nueva cuenta invitada con cheque válido y venta expedida y vendida por Privalia. Mínimo de compra no confirmado. No incluido en el orden."}));}
 else panel.append(stageRow("2","Con código",null,{note:"Sin código público aplicable"+(personal?"":" · ventajas personales opcionales")}));
 if(cash){const method=node("div",null,"stage-method"),brand=brandOf(cash.cash.item)||"Cashback";method.append(logo(brand),node("strong",brand+" · "+percent(cash.cash.entry.rate)));const incompatible=promo&&!cash.coupon;
 const note=(incompatible?"Alternativa sin código: combinación no acreditada. ":"")+"Pagas "+(cash.shipping.kind==="minimum"?"desde ":"")+euro(cash.payNow)+" · recuperas "+euro(cash.cash.q.back)+" si el portal valida la compra.";
 panel.append(stageRow("3",cash.coupon?"Con código + cashback":"Con cashback"+(incompatible?" (sin código)":""),cash,{extra:method,winning:cash===winner,note}));
 }else panel.append(stageRow("3","Con cashback",null,{note:promo?"No hay cashback compatible confirmado":"No hay cashback verificable para este producto"}));
 if(gift)panel.append(giftStage(gift));
 const signup=signupStage(cash||(gift?{...gift,total:null}:null));if(signup)panel.append(signup);
 const conditions=node("details",null,"winning-conditions stage-conditions");conditions.append(node("summary","Condiciones y fuentes"));
 if(promo)conditions.append(info(promo.coupon.item,promo.price));if(cash){conditions.append(info(cash.cash.item,cash.price));conditions.append(node("p","Activa el portal antes de abrir la tienda. El enlace directo no garantiza el seguimiento."));}if(invitation)conditions.append(info(invitation.item,invitation.price));if(gift)conditions.append(info(gift.item,gift.price));if(promo||cash||invitation||gift)panel.append(conditions);
 area.append(panel);return area;
}

globalThis.FORMA07_SAVINGS={offer,highlight,catalogCoupon,promotionSummary,bestOperation,operationStages,operationBadge,operationPanel,giftQuote,invitationQuote};
const byId=id=>document.getElementById(id);
function guideRows(name){
 const grouped=new Map();
 for(const entry of rows(name)){
  const key=[entry.tag,entry.title,entry.code||"",entry.brand||""].join("|"),old=grouped.get(key);
  if(!old)grouped.set(key,{...entry,_refs:entry.sku?[entry.sku]:[]});
  else if(entry.sku)old._refs.push(entry.sku);
 }
 return [...grouped.values()].map(item=>{
  if(item._refs.length>1){item.detail+=(item.detail?" ":"")+"Referencias comprobadas ("+item._refs.length+"): "+item._refs.join(", ")+".";
   delete item.sku;
  }
  delete item._refs;return item;
 });
}
function guide(){
 const target=byId("saving-merchants");if(!target)return;
 const provider=byId("saving-providers");
 for(const p of d.providers||[]){
  const card=node("article",null,"saving-provider");
  const heading=node("h3",null,"saving-provider-heading");heading.append(logo(p.brand),node("span",p.brand));
  const campaigns=(d.signupPrograms||[]).filter(x=>x.brand===p.brand&&current(x)&&x.eligibility!=="unverified");
  const activeCampaign=campaigns.find(x=>x.special)||campaigns.find(x=>!x.special);
  card.append(heading,node("p",activeCampaign?.title||p.amount||"Sin cifra verificada","saving-bonus"),shortChip(activeCampaign?.special?"Campaña de invitación temporal":activeCampaign?"Bonificación condicionada":p.state,"saldo"),node("p",activeCampaign?.detail||p.rule),link("Ver condiciones ↗",activeCampaign?.href||p.href));
  if(activeCampaign?.inviteHref){card.append(node("p","Force07 puede recibir una recompensa por tu registro mediante esta invitación.","saving-note"),link("Registrarme con la invitación ↗",activeCampaign.inviteHref));}
  if(p.provision||activeCampaign?.withdrawalHref)card.append(document.createTextNode(" · "),link("Cómo retirar ↗",activeCampaign?.withdrawalHref||p.provision));
  provider.append(card);
 }
 byId("saving-checked").textContent=new Intl.DateTimeFormat("es-ES",{dateStyle:"long",timeZone:"UTC"}).format(new Date(d.date+"T12:00:00Z"));
 const selector=byId("saving-store-filter"),shops=Object.keys(d.shops).filter(n=>n!=="SNIPES");
 shops.forEach(name=>selector.add(new Option(name,name)));
 const requested=new URLSearchParams(location.search).get("tienda");if(shops.includes(requested))selector.value=requested;
 function draw(){
  target.replaceChildren();
  const names=selector.value?[selector.value]:shops;
  for(const name of names){const b=node("section",null,"saving-merchant");b.append(node("h3",name));const entries=guideRows(name);if(entries.length)b.append(grouped(entries));else b.append(node("p","Sin descuento adicional comprobado para los pares del catálogo.","saving-note"));target.append(b);}
 }
 selector.addEventListener("change",draw);draw();
}
guide();
})();
