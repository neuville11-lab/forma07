(()=>{"use strict";
const q=s=>document.querySelector(s), key="forma07-radar-visitante-v1", empty=()=>({offers:[],samples:[]});
const pending=new URLSearchParams(location.search);
if(pending.has("code")||pending.has("error")||pending.has("error_description")){
 let wanted=false;try{wanted=sessionStorage.getItem("forma07-radar-oauth")==="1";if(wanted)sessionStorage.removeItem("forma07-radar-oauth");}catch{}
 if(wanted){location.replace(new URL("./cuenta.html"+location.search+location.hash,location.href));return;}
}
function read(){try{const d=JSON.parse(localStorage.getItem(key));return d&&Array.isArray(d.offers)&&Array.isArray(d.samples)?d:empty();}catch{return empty();}}
function save(state){localStorage.setItem(key,JSON.stringify(state));}
async function draft(data){
 const out=q("#draft-status");if(!data)return;
 const t=[data.title,"Referencia: "+data.sku,"Tienda: "+data.shop,"Compra: "+(data.buy/100).toFixed(2)+" EUR","Gastos: "+(data.expenses/100).toFixed(2)+" EUR"].join("\n");
 try{await navigator.clipboard.writeText(t);out.textContent="Datos de compra copiados.";}catch{out.textContent=t;}
}
if(window.RentavioRadar)void window.RentavioRadar.mountGuest(draft,{read,save,product:window.Force07ProductLink.product});
else q("#radar-host").textContent="No se ha podido abrir el radar. Recarga para intentarlo de nuevo.";
})();