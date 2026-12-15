(()=>{"use strict";
const q=s=>document.querySelector(s), key="forma07-radar-visitante-v1", empty=()=>({offers:[],samples:[]});
const pending=new URLSearchParams(location.search);
if(pending.has("code")||pending.has("error")||pending.has("error_description")){
 let wanted=false;try{wanted=sessionStorage.getItem("forma07-radar-oauth")==="1";if(wanted)sessionStorage.removeItem("forma07-radar-oauth");}catch{}
 if(wanted){location.replace(new URL("./cuenta.html"+location.search+location.hash,location.href));return;}
}
function read(){try{const d=JSON.parse(localStorage.getItem(key));return d&&Array.isArray(d.offers)&&Array.isArray(d.samples)?d:empty();}catch{return empty();}}
function save(state){localStorage.setItem(key,JSON.stringify(state));}
const stores=[["nike.com","Nike"],["adidas.es","Adidas"],["adidas.com","Adidas"],["zalando.es","Zalando"],["footlocker.es","Foot Locker"],["snipes.com","SNIPES"],["jdsports.es","JD Sports"],["noirfonce.eu","NOIRFONCE"],["footshop.es","Footshop"],["11teamsports.pt","11teamsports"],["gorillaoutlet.es","Gorilla Outlet"]];
function samePage(a,b){
 return a.protocol==="https:"&&b.protocol==="https:"&&a.hostname===b.hostname&&a.pathname.replace(/\/$/,"")===b.pathname.replace(/\/$/,"");
}
function product(value){
 const u=new URL(String(value));if(u.protocol!=="https:"||u.username||u.password||u.href.length>1500)throw Error("URL inválida");
 const host=u.hostname.toLowerCase(), shop=stores.find(([x])=>host===x||host.endsWith("."+x))?.[1]||host.replace(/^www\./,"");
 let path;try{path=decodeURIComponent(u.pathname);}catch{path=u.pathname;}
 const catalog=Object.entries(globalThis.FORMA07_ORIGINALS||{});
 let sku=catalog.find(([ref,entry])=>{if(new RegExp("(?:^|[^A-Z0-9])"+ref+"(?:[^A-Z0-9]|$)","i").test(path))return true;if(!entry.gallery||entry.galleryArticle)return false;try{return samePage(new URL(entry.gallery),u);}catch{return false;}})?.[0]||"";
 if(!sku&&shop==="Nike")sku=path.match(/(?:^|\/)([A-Z]{2}\d{4}-\d{3}|\d{6}-\d{3})(?:\/|$)/i)?.[1]?.toUpperCase()||"";
 let slug=path.split("/").filter(Boolean).map(x=>x.replace(/\.html$/i,"")).findLast(x=>x.length>10&&/[a-z]{3}-[a-z]{3}/i.test(x))||"";
 let name=sku&&catalog.some(([ref])=>ref===sku)?"Nike Air Force 1 ’07":slug.replace(/-ni\w{6,}-[a-z0-9]{2,4}$/i,"").replace(/[-_]+/g," ").slice(0,100);
 return {name,sku,shop,brand:shop==="Adidas"||/adidas/i.test(path)?"Adidas":"Nike",url:u.href,price:null,sizes:[],partial:true};
}
async function draft(data){
 const out=q("#draft-status");if(!data)return;
 const t=[data.title,"Referencia: "+data.sku,"Tienda: "+data.shop,"Compra: "+(data.buy/100).toFixed(2)+" EUR","Gastos: "+(data.expenses/100).toFixed(2)+" EUR"].join("\n");
 try{await navigator.clipboard.writeText(t);out.textContent="Datos de compra copiados.";}catch{out.textContent=t;}
}
if(window.RentavioRadar)void window.RentavioRadar.mountGuest(draft,{read,save,product});
else q("#radar-host").textContent="No se ha podido abrir el radar. Recarga para intentarlo de nuevo.";
})();