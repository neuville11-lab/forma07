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
