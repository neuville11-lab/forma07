(() => {
 "use strict";
 const allowed = new Map([
 ["nike.com","Nike"],["adidas.es","Adidas"],["adidas.com","Adidas"],["zalando.es","Zalando"],["footlocker.es","Foot Locker"],["snipes.com","SNIPES"],["jdsports.es","JD Sports"],["noirfonce.eu","NOIRFONCE"],["footshop.es","Footshop"],["11teamsports.es","11teamsports"],["gorillaoutlet.es","Gorilla Outlet"],["aw-lab.com","AW LAB"],["privatesportshop.es","Private Sport Shop"],["privalia.com","Privalia"],["afew-store.com","AFEW STORE"],["sportsdirect.es","Sports Direct"],["sportsdirect.com","Sports Direct"],["unoporciento.es","Unoporciento"],["sizeofficial.es","size?"]
 ]);
 const visual=new Map([["ni112o0h3-a11","Blanco / Negro"],["ni112n022-a11","Blanco / Blanco"]]);
 const hostKey=u=>u.hostname.toLowerCase().replace(/^www\./,"");
 const pathKey=u=>u.pathname.replace(/\/$/,"").toLowerCase();
 const variantKeys=u=>[...u.searchParams].filter(([k])=>/^(?:dwvar_.*_color|variant|color|colour)$/i.test(k));
 const catalogueId=u=>{
  const h=hostKey(u),p=pathKey(u);
  if(h==="snipes.com"){const m=p.match(/^\/([a-z]{2}-[a-z]{2})\/p\/[^/]+-(\d{3,10})(?:\.html)?$/);return m?"snipes:"+m[1]+":"+m[2]:"";}
  if(h==="zalando.es"){const m=p.match(/^\/[^/]+-([a-z0-9]{9}-[a-z0-9]{3})\.html$/);return m?"zalando:"+m[1]:"";}
  if(h==="footlocker.es"){const m=p.match(/^\/(?:es\/)?product\/(?!model\/)(?:[^/]+\/)+(\d{8,16})\.html$/);return m?"footlocker:"+m[1]:"";}
  if(h==="sizeofficial.es"){const m=p.match(/^\/(?:collections\/[a-z0-9-]+\/)?products\/(\d{6,10})$/);return m?"sizeofficial:"+m[1]:"";}
  if(h==="unoporciento.es"){const m=p.match(/^\/(\d{2,7})(?:-\d{2,8})?-([a-z0-9-]+)\.html$/);return m?"unoporciento:"+m[1]+":"+m[2]:"";}
  return "";
 };
 const same=(a,b)=>{
  if(a.protocol!=="https:"||b.protocol!=="https:"||hostKey(a)!==hostKey(b))return false;
  const id=catalogueId(a);
  return (pathKey(a)===pathKey(b)||!!id&&id===catalogueId(b))&&variantKeys(a).every(([k,v])=>b.searchParams.get(k)===v)&&variantKeys(b).every(([k,v])=>a.searchParams.get(k)===v);
 };
 const sizeOf=v=>/^\d{2}(?:[.,]\d{1,2})?$/.test(v||"")&&Number(v.replace(",", "."))>=20&&Number(v.replace(",", "."))<=60?String(Number(v.replace(",", "."))):"";
 function product(value){
  const u=new URL(String(value));if(u.protocol!=="https:"||u.username||u.password||u.port||u.href.length>1500||u.pathname==="/")throw Error("Pega un enlace HTTPS a una ficha de producto.");
  for(const k of [...u.searchParams.keys()])if(/^(?:utm_.+|gclid|gbraid|wbraid|gad_.+|fbclid|msclkid)$/i.test(k))u.searchParams.delete(k);
  const hash=u.hash; u.hash="";
  let path;try{path=decodeURIComponent(u.pathname)}catch{path=u.pathname}
  const host=hostKey(u),shop=[...allowed].find(([x])=>host===x||host.endsWith("."+x))?.[1]||host;
  const brand=shop==="Adidas"||/\badidas\b/i.test(path)?"Adidas":shop==="Nike"||/\bnike\b/i.test(path)?"Nike":"";
  const catalog=globalThis.FORMA07_RADAR_CATALOG||[];
  const byLink=[];
  for(const model of catalog)for(const o of model.offers){try{if(same(new URL(o[3]),u))byLink.push({model,o})}catch{}}
  const refs=new Set(byLink.map(x=>x.model.sku));
  const embedded=shop==="Nike"?path.match(/(?:^|\/)((?:[A-Z]{2}\d{4}|\d{6})-\d{3})(?:\/|$)/i)?.[1]?.toUpperCase():
   shop==="Adidas"?path.match(/\/([A-Z]{2}\d{4})\.html?$/i)?.[1]?.toUpperCase():"";
  const hits=byLink.filter(x=>!embedded||embedded===x.model.sku);
  const match=refs.size===1&&hits.length?hits[0]:null;
  const sku=match?.model.sku||embedded||"";
  const model=match?.model||catalog.find(x=>x.sku===sku);
  const visualKey=shop==="Zalando"?[...visual.keys()].find(k=>path.toLowerCase().endsWith(k+".html")):"";
  const offer=match?.o;
  const sizes=(offer?.[5]||[]).map(size=>({size:sizeOf(String(size)),price:offer[2],available:!/física|envío no confirmado/i.test(offer[4]||"")})).filter(x=>x.size);
  // Tarifas estándar peninsulares del comparador, solo para fichas verificadas.
  const shipping=offer&&!/env[ií]o (?:por confirmar|no confirmado)|solo (?:en )?tienda/i.test(offer[4]||"")?
   (shop==="SNIPES"?(offer[2]>=85?0:6.99):shop==="NOIRFONCE"?(offer[2]>=80?0:3.90):shop==="Unoporciento"?(offer[2]>=49.99?0:3.95):shop==="size?"?(offer[2]===90?null:offer[2]>90?0:4):null):null;
  const fragment=shop==="Unoporciento"?hash.match(/^#\/\d+-talla-(\d{2}(?:\.5|5)?)(?:_eu)?(?:\/|$)/i)?.[1]?.replace(/^(\d{2})5$/,"$1.5"):"";
  const urlSize=sizeOf(u.searchParams.get("size")||u.searchParams.get("talla")||fragment);
  const selectedSize=urlSize||((sizes.length===1&&sizes[0].available)?sizes[0].size:"");
  const name=model?"Nike Air Force 1 ’07 · "+model.title:visualKey?"Nike Air Force 1 · "+visual.get(visualKey):path.split("/").filter(Boolean).findLast(x=>x.length>10&&/[a-z]{3}-[a-z]{3}/i.test(x))?.replace(/\.html$/i,"").replace(/[-_]+/g," ").slice(0,115)||"Ficha de tienda";
  return {name,sku,shop,brand:model?"Nike":brand,url:u.href,price:Number.isFinite(offer?.[2])?offer[2]:null,sizes,selectedSize,shipping,viaCatalog:!!offer,partial:!sku,visualMatch:!!visualKey};
 }
 globalThis.Force07ProductLink=Object.freeze({product,sizeOf});
})();
