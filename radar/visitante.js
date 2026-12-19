(()=>{"use strict";
const q=s=>document.querySelector(s), key="forma07-radar-visitante-v1", empty=()=>({offers:[],samples:[]});
const pending=new URLSearchParams(location.search);
if(pending.has("code")||pending.has("error")||pending.has("error_description")){
 let wanted=false;try{wanted=sessionStorage.getItem("forma07-radar-oauth")==="1";if(wanted)sessionStorage.removeItem("forma07-radar-oauth");}catch{}
 if(wanted){location.replace(new URL("./cuenta.html"+location.search+location.hash,location.href));return;}
}
function read(){try{const d=JSON.parse(localStorage.getItem(key));return d&&Array.isArray(d.offers)&&Array.isArray(d.samples)?d:empty();}catch{return empty();}}
function save(state){localStorage.setItem(key,JSON.stringify(state));}
// Visitors read a public summary, never an upstream API or API key.
let snapshot;
async function market(sku){
 if(!snapshot)snapshot=fetch("https://raw.githubusercontent.com/neuville11-lab/forma07/main/radar/vinted-margen.json",{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(2200)}).then(async r=>r.ok?await r.json():null).catch(()=>null);
 const data=await snapshot;
 const v=data?.version===1&&data.provider==="CompsAPI"&&Object.hasOwn(data.products||{},sku)?data.products[sku]:null;
 const date=Date.parse(v?.checkedAt),age=Date.now()-date;
 if(!Number.isFinite(date)||age<0||age>30*86400000||!v.sizes||typeof v.sizes!=="object")return null;
 const sizes={};
 for(const [size,e] of Object.entries(v.sizes)){
  if(!/^\d{2}(?:\.\d{1,2})?$/.test(size)||!Number.isInteger(e?.count)||e.count<0)continue;
  const possible=Number.isInteger(e.possible)&&e.possible>0&&e.possible<=1000?e.possible:0;
  if(e.count<5)sizes[size]={count:e.count,possible};
  else if(Number.isFinite(e.mean)&&e.mean>0)sizes[size]={count:e.count,mean:e.mean,possible};
 }
 return {checkedAt:v.checkedAt,sizes};
}
async function draft(data){
 const out=q("#draft-status");if(!data)return;
 const t=[data.title,"Referencia: "+data.sku,"Tienda: "+data.shop,"Compra: "+(data.buy/100).toFixed(2)+" EUR","Gastos: "+(data.expenses/100).toFixed(2)+" EUR"].join("\n");
 try{await navigator.clipboard.writeText(t);out.textContent="Datos de compra copiados.";}catch{out.textContent=t;}
}
if(window.RentavioRadar)void window.RentavioRadar.mountGuest(draft,{read,save,market,product:window.Force07ProductLink.product});
else q("#radar-host").textContent="No se ha podido abrir el radar. Recarga para intentarlo de nuevo.";
})();