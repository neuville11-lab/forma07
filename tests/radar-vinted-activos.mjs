import {groupActive} from "../scripts/radar-vinted-activos.mjs";
import test from "node:test";
import assert from "node:assert/strict";
const row=(id,price,raw={},attrs={})=>({url:"https://www.vinted.es/items/"+id+"-zapatillas",source:"vinted",condition:"new_with_tags",buy_it_now_available:true,title:"Nike AF1 CW2288 111",price,currency:"EUR",raw:{size:"EU 38,5",brand:"Nike",favourites:id,...raw},...attrs});
test("solo pares exactos, comprables, nuevos con etiquetas y en euros; agrupa por talla y deduplica",()=>{
 const g=groupActive([row(1,65),row(2,80),row(3,110),row(3,34),row(4,73,{size:"43"}),row(5,12,{}, {title:"Nike CW2288-001"}),row(6,15,{}, {condition:"new_without_tags"}),row(7,15,{}, {currency:"USD"}),row(8,15,{}, {buy_it_now_available:false}),row(9,15,{}, {url:"https://evil.test/items/9"}),row(10,16,{}, {title:"Air Force blanco"}),row(11,17,{}, {title:"Nike CW2288-111 caja vacía"})],"CW2288-111");
 assert.deepEqual(Object.keys(g).sort(),["38.5","43"]);
 assert.equal(g["38.5"].count,3); assert.equal(g["38.5"].min,65); assert.equal(g["38.5"].median,80);
 assert.equal(g["38.5"].examples.at(-1).favourites,3); assert.equal(g["43"].min,73);
});
import {labelCodes,photoUrls} from "../scripts/vinted-foto.mjs";
test("referencia corroborada en foto, variantes conflictivas excluidas y candidatos excluidos de la mediana",()=>{
 const model={sku:"CW2288-111",title:"Blanco / Blanco"};
 const plain=id=>row(id,id*10,{}, {title:"Nike Air Force 1 blancas"});
 const confirmed=plain(12), conflict=plain(13), similar=plain(14);
 const incorrect=row(15,35,{}, {title:"Nike Air Force 1 Shadow blancas"});
 const mismatched=row(16,44,{}, {title:"Nike Air Force 1 blancas CW2288-001"});
 const otherColor=row(17,44,{}, {title:"Nike Air Force 1 blancas y negras"});
 const actual=groupActive([row(1,80),confirmed,conflict,similar,incorrect,mismatched,otherColor],model.sku,{model,photos:new Map([[confirmed.url,labelCodes("NIKE\nCW2288 — 111\nUS 7")],[conflict.url,labelCodes("CW2288-001")]])});
 const size=actual["38.5"];
 assert.equal(size.count,2);assert.equal(size.median,100);
 assert.equal(size.examples[1].evidence,"photo_label");
 assert.deepEqual(size.possible.map(x=>x.url),[similar.url]);
 assert.deepEqual(photoUrls({images:["https://images1.vinted.net/photo.jpg",{url:"https://images2.vinted.net/label.jpg"},"https://images1.vinted.net.evil.test/fake.jpg"]}),["https://images2.vinted.net/label.jpg","https://images1.vinted.net/photo.jpg"]);
});
import {planDirect} from "../scripts/radar-vinted-activos.mjs";
test("la rotación refresca primero un hallazgo antiguo y reserva espacio para ofertas nuevas",()=>{
 const now=Date.parse("2026-12-21T16:09:00Z");
 const model=(sku,price)=>({sku,offers:[["store","SN",price,"source","",["42"]]]});
 const catalogue=[model("ZZ1111-001",120),model("ZZ1111-002",80),model("ZZ1111-003",55),model("ZZ1111-004",60),model("ZZ1111-005",95)];
 const data={products:{"ZZ1111-001":{checkedAt:"2026-12-14T00:00:00Z",sizes:{42:{count:1}}},"ZZ1111-002":{checkedAt:"2026-12-13T00:00:00Z",sizes:{}},"ZZ1111-005":{checkedAt:"2026-12-20T00:00:00Z",sizes:{42:{count:1}}}}};
 assert.deepEqual(planDirect(catalogue,data,now,3).map(x=>x.sku),["ZZ1111-001","ZZ1111-003","ZZ1111-004"]);
 assert.deepEqual(planDirect(catalogue,data,now,1).map(x=>x.sku),["ZZ1111-001"]);
});
import {currentStockSizes,plausibleOwners} from "../scripts/radar-vinted-activos.mjs";
test("la muestra compartida permite un parecido distintivo solo con dueño único",()=>{
 const model={sku:"IQ0136-600",title:"Rust Pink / Particle Rose",offers:[["shop","SN",80,"u","",["38.5","38,5","40"]]]};
 const alt={...model,sku:"IQ0136-601",title:"Rust Pink"};
 const broad=row(21,80,{}, {title:"Nike Air Force 1 Rust Pink EU38.5"});
 const generic=row(22,70,{}, {title:"Nike Air Force 1 rosa"});
 const other=row(23,60,{}, {title:"Nike Air Force 1 Rust Pink IQ0136601"});
 assert.deepEqual(currentStockSizes(model),["38.5","40"]);
 const unique=plausibleOwners([broad,generic,other],[model],new Map());
 assert.equal(unique.get(broad.url),model.sku);
 assert.equal(unique.has(generic.url),false);
 assert.equal(unique.has(other.url),false);
 const a=groupActive([broad,other,generic],model.sku,{model,possibleByUrl:unique});
 assert.equal(a["38.5"].count,0);
 assert.equal(a["38.5"].possible[0].price,80);
 const ambiguous=plausibleOwners([broad],[model,alt],new Map());
 assert.equal(ambiguous.has(broad.url),false);
 assert.deepEqual(groupActive([broad],model.sku,{model,possibleByUrl:ambiguous}),{});
});
test("un parecido conserva el menor precio aunque otros tengan más favoritos",()=>{
 const model={sku:"CW2288-111",title:"Blanco / Blanco"};
 const rows=Array.from({length:5},(_,i)=>row(60+i,70-i,{}, {title:"Nike Air Force 1 Blancas"}));
 // The cheapest listing isn't necessarily the most popular.
 rows[4].raw.favourites=0;
 const r=groupActive(rows,model.sku,{model})["38.5"];
 assert.equal(r.possible.length,3); assert.equal(r.possible[0].price,66);
});
test("una aparición en muestra general no saca al SKU de la cola directa",()=>{
 const now=Date.parse("2026-12-22T00:00:00Z");
 const model=sku=>({sku,offers:[["shop","SN",80,"u","",["42"]]]});
 const general=model("AA1000-001"), versioned=model("AA1000-002");
 const data={products:{[general.sku]:{basis:"Muestra general",checkedAt:new Date(now-1).toISOString(),sizes:{}}}};
 assert.deepEqual(planDirect([general,versioned],data,now,1).map(m=>m.sku),[general.sku]);
});
