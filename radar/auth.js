(()=>{"use strict";
const $=id=>document.getElementById(id);
const status=t=>{$("radar-status").textContent=t};
let client=null,activeUid=null,generation=0;
function gate(message){generation++;activeUid=null;window.RentavioRadar?.reset();$("private").hidden=true;$("login").hidden=false;$("login-button").disabled=!client;status(message);}
async function sync(){
 const token=++generation;
 try{
  const {data,error}=await client.auth.getUser();
  if(token!==generation)return;
  const u=data?.user;
  if(error||!u){gate("Inicia sesión con Google.");return;}
  if(u.app_metadata?.provider!=="google"&&!u.app_metadata?.providers?.includes("google")){gate("Se requiere una cuenta de Google.");return;}
  if(activeUid===u.id)return;
  activeUid=u.id;$("login").hidden=true;$("private").hidden=false;$("account").textContent=u.email||"Cuenta Google";status("");
  await window.RentavioRadar.mount(u.id,async draft=>{
   const out=$("draft-status");out.replaceChildren();
   const txt=[draft.title,"Referencia: "+draft.sku,"Tienda: "+draft.shop,"Compra: "+(draft.buy/100).toFixed(2)+" EUR","Gastos: "+(draft.expenses/100).toFixed(2)+" EUR"].join("\n");
   try{await navigator.clipboard.writeText(txt);out.textContent="Datos de compra copiados.";}catch{out.textContent=txt;}
  },client);
  if(activeUid===u.id&&!$("private").hidden)$("radar-panel").open=true;
 }catch{if(token===generation)gate("No se pudo verificar la sesión. Inténtalo otra vez.");}
}
async function boot(){
 if(!window.supabase?.createClient||!window.rentavioGananciasConfig||!window.RentavioRadar){gate("No se ha podido cargar el radar. Recarga la página.");return;}
 const {url,publicKey}=window.rentavioGananciasConfig;
 client=window.supabase.createClient(url,publicKey,{auth:{flowType:"pkce",detectSessionInUrl:true,persistSession:true,autoRefreshToken:true,storage:sessionStorage,storageKey:"forma07-radar-session"}});
 $("login-button").disabled=false;
 $("login-button").onclick=async()=>{try{$("login-button").disabled=true;status("Abriendo Google…");sessionStorage.setItem("forma07-radar-oauth","1");const {error}=await client.auth.signInWithOAuth({provider:"google",options:{redirectTo:new URL("./",location.href).href,queryParams:{prompt:"select_account"}}});if(error)throw error;}catch{gate("No se pudo abrir Google. Comprueba el acceso de Forma 07.");}};
 $("logout").onclick=async()=>{try{await client.auth.signOut({scope:"local"});}finally{gate("Sesión cerrada.");}};
 client.auth.onAuthStateChange((event)=>{if(event==="SIGNED_OUT"){gate("Sesión cerrada.");return;}if(event==="INITIAL_SESSION"||event==="SIGNED_IN")setTimeout(()=>void sync(),0);});
}
void boot();
})();