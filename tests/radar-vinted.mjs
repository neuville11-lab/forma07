import assert from "node:assert/strict";
import { summarize } from "../scripts/radar-vinted.mjs";
const now=Date.parse("2026-12-18T00:00:00Z");
const base={source:"vinted",item_id:"42",title:"Air Force 1 CW2288-111",last_sold:"2026-12-16",condition:"new_with_tags",native_currency:"EUR",native_price:90,raw:{is_sold:true,size:"EU 42"}};
const rows=[75,80,85,90,120].map((n,i)=>({...base,item_id:String(i),native_price:n}));
const noise=[{...rows[0],native_price:800},{...base,item_id:"no-tag",condition:"new_without_tags"},{...base,item_id:"live",raw:{...base.raw,is_sold:false}},{...base,item_id:"old",last_sold:"2026-08-01"},{...base,item_id:"usd",native_currency:"USD"},{...base,item_id:"wrong",title:"Not same CW2288-1119"},{...base,item_id:"size",raw:{...base.raw,size:"43,5"}}];
assert.deepEqual(summarize(rows.concat(noise),"CW2288-111",now),{"42":{count:5,mean:90},"43.5":{count:1}});
assert.deepEqual(summarize(rows.slice(0,4),"CW2288-111",now),{"42":{count:4}});
console.log("Media Vinted: SKU, talla, estado, moneda, ventas, fechas y duplicados comprobados.");
