"use strict";
const q=s=>document.querySelector(s);
const nike='https://www.nike.com/es/t/air-force-1-07-zapatillas-n8juM1H2/';
const models=[
 {title:'Blanco / Blanco',edition:'white',swatch:'linear-gradient(135deg,#fcfbf2,#d5dbca)',sku:'CW2288-111',shops:[["Basketball Emotion","BE",119.99,"https://www.basketballemotion.com/es/comprar/zapatilla/nike/air-force-1-07-white-white","Envío estándar gratis en Península desde 60 €",["40","40.5","41","42","42.5","44","44.5","45","45.5","46","47","47.5","48.5","49.5","52.5"]],["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-n8juM1H2/CW2288-111","Envío estándar gratis · Excluido de promociones",["35.5","36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5","50.5","51.5","52.5"]],['Foot Locker','FL',119.99,'https://www.footlocker.es/es/product/~/314101996404.html','Tallas consultadas en Foot Locker España',["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5","50.5"]]]},
 {title:'Negro / Negro',edition:'black',swatch:'linear-gradient(135deg,#544940,#0a0909)',sku:'CW2288-001',shops:[["Basketball Emotion","BE",119.99,"https://www.basketballemotion.com/es/comprar/zapatilla/nike/air-force-1-07-black-black","Envío estándar gratis en Península desde 60 €",["40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]],["11teamsports","11",101.9,"https://11teamsports.es/p/nike-air-force-1-07-cw2288-001","Envío gratis en pedidos superiores a 75 €",["39","40","40.5","41","44","44.5","45","45.5","46","47.5","48.5"]],["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-n8juM1H2/CW2288-001","Envío estándar gratis · Excluido de promociones",["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]],['Foot Locker','FL',119.99,'https://www.footlocker.es/product/model/nike-air-force-1-low-hombre-zapatillas/174087.html','Tallas consultadas en Foot Locker España',["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]]]},
 {title:'Blanco / Negro',edition:'contrast',swatch:'linear-gradient(135deg,#f7f5eb 0 52%,#28233c 53%)',sku:'CT2302-100',shops:[["Foot Locker","FL",100.0,"https://www.footlocker.es/product/nike-air-force-1-low-hombre-zapatillas/314102199404.html","Envío estándar 5,49 € sin FLX · Gratis con FLX",["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5","50.5"]],["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-n8juM1H2/CT2302-100","Envío estándar gratis · Excluido de promociones",["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","49.5","50.5","51.5","52.5"]]]}
];

const shopAdditions={
  "CW2288-111": [
    
    ["Ekinsport","EK",94.99,"https://www.ekinsport.com/es/air-force-1-07-white-white-ni-cw2288-111","Oferta de Navidad · no acumulable",["44","44.5","45","45.5","46","47","47.5","48.5","49.5","52.5"]],
    ["AFEW STORE","AF",94.99,"https://en.afew-store.com/products/nike-air-force-1-07-white-white","Envío estándar a España: 8,99 €",["42","42.5","44.5","45","45.5","47.5"]],
    ["Gorilla Outlet","GO",91,"https://www.gorillaoutlet.es/product/zapatillas-nike-air-force-1-07-cw2288-111-originales-caja-original-p-0194500874923","Último par al consultar · EU 42",["42"],null,"2026-12-17T20:00:00+01:00"],
    ["NOIRFONCE","NF",99.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-cw2288-111","Tallas vistas: 38,5 / 45,5 / 46",["38.5","45.5","46"]],
    ["11teamsports","11",98.4,"https://11teamsports.es/p/nike-air-force-1-07-cw2288-111","Envío gratis en pedidos superiores a 75 €",["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47.5","48.5","49.5","51.5","52.5"]],
    ["AW LAB","AW",99.9,"https://es.aw-lab.com/special-price/special-price-hombre/air-force-1-lv8-utility-AW_2212121A.html?cgid=rebajas_hombre&dwvar_AW__2212121A_color=8041580","Envío gratis indicado",["38.5","39","40","40.5","44","44.5","45","45.5","46","47"]],
    ["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-%2707-blanco-1727","Envío estándar gratis desde 85 €",["40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47.5","48.5"]],
    ["Footshop","FS",119.99,"https://www.footshop.es/es/zapatillas-hombre/98500-nike-air-force-1-07-white-white.html","Desde 5,49 € según opción",["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5"]]
  ],
  "CW2288-001": [
    ["Ekinsport","EK",83.99,"https://www.ekinsport.com/es/air-force-1-07-black-black-ni-cw2288-001","Envío estándar gratis · No acumulable con códigos ni bienvenida",["40","41","44","44.5","45.5","46","47","47.5","49.5"]],
    ["NOIRFONCE","NF",89.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-cw2288-001","Talla vista: 38,5",["38.5"]],
    [
      "SNIPES",
      "SN",
      119.99,
      "https://www.snipes.com/es-es/p/nike-1-air-force-1-07-negro-17040",
      "Envío gratis · Tallas consultadas",
      ["40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47.5"]
    ],
    ["AW LAB","AW",99.9,"https://es.aw-lab.com/special-price/special-price-hombre/air-force-1-lv8-utility-AW_2212121A.html?cgid=rebajas_hombre&dwvar_AW__2212121A_color=8041591","Envío gratis indicado",["38.5","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46"]],
    ["Footshop","FS",119.99,"https://www.footshop.es/es/zapatillas-hombre/98497-nike-air-force-1-07-black-black.html","Desde 5,49 € según opción",["38.5","44.5","45.5","47"]]
  ],
  "CT2302-100": [
    ["Basketball Emotion","BE",119.99,"https://www.basketballemotion.com/es/comprar/zapatilla/nike/air-force-1-07-white-black","Envío gratis a Península desde 60 € · Excluido de promociones",["38.5","39","40","40.5","41","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5","50.5","51.5","52.5"]],
    ["Unoporciento","1%",96.3,"https://unoporciento.es/977-928-zapatillas-nike-air-force-1-07-blanco-negro.html","Envío gratis a Península",["44","44.5"]],
    
    ["Ekinsport","EK",119.99,"https://www.ekinsport.com/es/air-force-1-07-white-black-ni-ct2302-100","Envío estándar gratis · No acumulable con códigos ni bienvenida",["40.5","44","45","45.5","46","47","47.5","48.5","49.5","51.5","52.5"]],
    ["NOIRFONCE","NF",109.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-ct2302-100","Tallas vistas: 38,5 / 39 / 40 / 40,5 / 45,5 / 46 / 47,5",["38.5","39","40","40.5","45.5","46","47.5"]],
    [
      "SNIPES",
      "SN",
      119.99,
      "https://www.snipes.com/es-es/p/nike-air-force-1-weiss-834",
      "Envío gratis · Tallas consultadas",
      ["40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47.5"]
    ],
    ["AW LAB","AW",99.9,"https://es.aw-lab.com/special-price/special-price-hombre/air-force-1-lv8-utility-AW_2212121A.html?cgid=rebajas_hombre&dwvar_AW__2212121A_color=8046580","Envío gratis indicado",["40","40.5","44","44.5","45","45.5","46","47"]]
  ]
};
const archiveModels=[
  {"sku":"DD8959-103","title":"Blanco / Negro · Mujer","group":"Mujer","colors":["#f5f4ee","#202021"],"shops":[["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-mujer-txhRfZ2T/DD8959-103","Envío estándar gratis · Excluido de promociones",["35.5","36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5"]],["11teamsports","11",83.9,"https://11teamsports.es/p/nike-air-force-1-07-dd8959-103","Envío gratis desde 75 €",["42"],"2026-12-23T19:00:00Z"],["Unoporciento","1%",99.14,"https://unoporciento.es/8506-22696-nike-zapatillas-air-force-1-07-de-piel-blancas-y-negras-para-mujer.html","Envío gratis a Península",["36","37.5","38","38.5","39","40"]]]},
  {
    "sku": "CT2302-002",
    "title": "Negro / Blanco",
    "group": "Hombre",
    "colors": [
      "#262629",
      "#ebe9e2"
    ],
    "shops": [
      ["Unoporciento","1%",94.39,"https://unoporciento.es/978-933-zapatillas-nike-air-force-1-07-negro-blanco.html","Envío gratis a Península",["44.5"]],
      ["Otrium","OT",66.99,"https://www.otrium.es/product/nike-air-force-1-07-mens-shoes-black-white","Precio socio · Envío estándar 10 € · Gratis desde 150 €",["38.5","47","47.5","48.5","50.5","51.5","52.5"]],
      ["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-hombre-n8juM1H2/CT2302-002","Envío estándar gratis · Excluido de promociones",["38.5","39","47","47.5","48.5","49.5","51.5"]],
      ["Privalia","PR",54.99,"https://es.privalia.com/gr/product/899549/105937829","Precio socio · Envío por confirmar",["38.5"],"2027-01-05T06:00:00+01:00"]
    ]
  },
  {
    "sku": "FJ4146-117",
    "title": "Blanco / Ghost",
    "group": "Hombre",
    "colors": [
      "#f0ece4",
      "#bac4da"
    ],
    "shops": [
      ["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-hombre-ojDkV4tL/FJ4146-117","Oferta agotada",[],"2026-12-22T22:04:00Z"]
    ]
  },
  {
    "sku": "FJ4146-007",
    "title": "Light Bone / Negro / Plata / Coconut Milk",
    "group": "Hombre",
    "colors": [
      "#ded6c6",
      "#262528",
      "#b6b9c5",
      "#eeebd7"
    ],
    "shops": [
      ["NOIRFONCE","NF",119.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-fj4146-007","Envío estándar gratis en Península",["37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47.5"]],
      ["Zalando","ZA",95.95,"https://www.zalando.es/nike-sportswear-air-force-1-07-unisex-zapatillas-light-bonecoconut-milk-black-ni112o0y5-q14.html?size=45","Vendido y enviado por Zalando · Tallas consultadas",["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]],
      ["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-hombre-n8juM1H2/FJ4146-007","Envío estándar gratis · Excluido de promociones",["36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]]
    ]
  },
  {
    "sku": "FJ4146-303",
    "title": "Camo Green / Negro",
    "group": "Hombre",
    "colors": [
      "#5d6550",
      "#252521"
    ],
    "shops": [
      
    ]
  },
  {
    "sku": "IX0349-100",
    "title": "Blanco / Fir / Cool Grey",
    "group": "Hombre",
    "colors": [
      "#eeeae4",
      "#3c584d",
      "#8c9298"
    ],
    "shops": [
      ["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-hombre-PXqYCgNp","Envío estándar gratis · Excluido de promociones",["38.5","40","40.5","41","44"]]
    ]
  },
  {
    "sku": "IX7257-133",
    "title": "Summit White / Ocre / Midnight Navy",
    "group": "Hombre",
    "colors": [
      "#ece8df",
      "#b58c40",
      "#282e49"
    ],
    "shops": [
      ["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-azul-105589","Envío estándar gratis desde 85 €",["44"],"2026-12-22T21:05:00Z"],
      ["Nike","NI",83.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-hombre-H7b17STt/IX7257-133","Oferta agotada",[],"2026-12-22T22:04:00Z"]
    ]
  },
  {
    "sku": "IX6731-010",
    "title": "Negro / Anthracite / Total Orange",
    "group": "Hombre",
    "colors": [
      "#212121",
      "#444444",
      "#f26b34"
    ],
    "shops": [
      [
        "Nike",
        "NI",
        129.99,
        "https://www.nike.com/es/t/air-force-1-07-zapatillas-hombre-CcXoUHU9/IX6731-010"
      ]
    ]
  },
  {
    "sku": "DO6701-100",
    "title": "Triple blanco · Low ’07",
    "group": "Hombre",
    "colors": [
      "#f1efe9",
      "#e2dfd7"
    ],
    "shops": [
      [
        "Nike",
        "NI",
        129.99,
        "https://www.nike.com/es/t/air-force-1-low-07-zapatillas-hombre-2vtuTm6r/DO6701-100"
      ]
    ]
  },
  {
    "sku": "DD8959-100",
    "title": "Blanco / Blanco",
    "group": "Mujer",
    "colors": [
      "#f2eee7"
    ],
    "shops": [
    ["Basketball Emotion","BE",119.99,"https://www.basketballemotion.com/es/comprar/zapatilla/nike/air-force-1-07-mujer-white","Envío gratis a Península desde 60 € · Excluido de promociones",["35.5","36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5"]],
    ["11teamsports","11",98.4,"https://11teamsports.es/p/nike-air-force-1-07-dd8959-100","Envío gratis en pedidos superiores a 75 €",["35.5","37.5","38","39","40","40.5"]],
    ["AFEW STORE","AF",89.99,"https://en.afew-store.com/products/nike-wmns-air-force-1-07-white-white-white-white","Envío estándar a España: 8,99 €",["36.5"]],
    ["Ekinsport","EK",119.99,"https://www.ekinsport.com/es/femme-nike-air-force-1-07-white-ni-dd8959-100?productId=246796&color-id=507&size-id=10929","Envío estándar gratis",["36","36.5","38","39","40.5","41","42.5","44.5"]],
      ["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-se-zapatillas-mujer-hbLYXYJ4/DD8959-100","Envío estándar gratis · Excluido de promociones",["36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5"]]
    ]
  },
  {
    "sku": "DD8959-001",
    "title": "Negro / Negro",
    "group": "Mujer",
    "colors": [
      "#212123"
    ],
    "shops": [["AFEW STORE","AF",77.99,"https://en.afew-store.com/products/nike-wmns-air-force-1-07-black-black-black-black","Envío estándar a España: 8,99 €",["37.5","38","38.5","39"]],
      ["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-Lq23ng/DD8959-001","Envío estándar gratis · Excluido de promociones",["35.5","36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5"]]
    ]
  },
  {
    "sku": "IV5197-200",
    "title": "Crema II / Oro / Sail",
    "group": "Mujer",
    "colors": [
      "#d7c49c",
      "#c3a061",
      "#f2eadc"
    ],
    "shops": [
      [
        "Nike",
        "NI",
        71.99,
        "https://www.nike.com/es/t/air-force-1-07-zapatillas-mujer-7uQT9hBg"
      ]
    ]
  },
  {
    "sku": "IV6039-001",
    "title": "Negro / Wolf Grey / Plata",
    "group": "Mujer",
    "colors": [
      "#201e21",
      "#888a8c",
      "#b8b8c5"
    ],
    "shops": [["AFEW STORE","AF",83.99,"https://en.afew-store.com/products/nike-wmns-air-force-1-07-black-metallic-silver-wolf-grey","Envío estándar a España: 8,99 €",["39"]],
      [
        "Nike",
        "NI",
        90.99,
        "https://www.nike.com/es/t/air-force-1-07-zapatillas-mujer-hjtc0QR2/IV6039-001"
      ],
      ["NOIRFONCE","NF",89.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-iv6039-001","Envío estándar gratis en Península",["36"]]
    ]
  },
  {
    "sku": "IV6039-002",
    "title": "Pure Platinum / Blanco / Plata",
    "group": "Mujer",
    "colors": [
      "#d0ced0",
      "#f2efeb",
      "#9c9ead"
    ],
    "shops": [
      ["Nike","NI",77.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-mujer-lJn9klT8","Oferta agotada",[],"2026-12-22T23:03:00Z"],
      ["Privalia","PR",79.99,"https://es.privalia.com/gr/product/915078/105877251","Precio socio · Envío por confirmar",["36","36.5"],"2026-12-23T06:00:00+01:00"]
    ]
  },
  {
    "sku": "IX7363-104",
    "title": "Orewood / Pale Ivory / Sanddrift / Tattoo",
    "group": "Mujer",
    "colors": [
      "#d3c4b0",
      "#eee3cf",
      "#b8a58d",
      "#6c5158"
    ],
    "shops": [
      ["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-mujer-v0ot8Z6a/IX7363-104","Envío estándar gratis · Excluido de promociones",["35.5","36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","50"]],
      ["AFEW STORE","AF",119.99,"https://en.afew-store.com/products/nike-wmns-air-force-1-07-lt-orewood-brn-tattoo-pale-ivory","Envío estándar a España: 8,99 €",["36.5","37.5","38","38.5","39","40","40.5","41"]]
    ]
  },
  {
    "sku": "IX7362-078",
    "title": "Vast Grey / Plata / Pencil Point",
    "group": "Mujer",
    "colors": [
      "#aaa9a4",
      "#bfc1c8",
      "#626269"
    ],
    "shops": [
      ["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-gris-105333","Envío estándar gratis en Península",["36.5","37.5","38","38.5","39","40","40.5","41"]],
      ["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-mujer-hjtc0QR2/IX7362-078","Envío estándar gratis · Excluido de promociones",["35.5","36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5"]]
    ]
  },
  {
    "sku": "IZ8908-100",
    "title": "Blanco / Oro metalizado",
    "group": "Mujer",
    "colors": [
      "#eeeae2",
      "#a78341"
    ],
    "shops": [
      ["Nike","NI",129.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-mujer-hjtc0QR2/IZ8908-100","Envío estándar gratis",["35.5","36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5"]],
      ["NOIRFONCE","NF",104.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-iz8908-100","Envío estándar gratis en Península",["36","36.5","37.5","38","38.5","39","40.5","42","43"]]
    ]
  }
];
const privateSportOffer=["Private Sport Shop","PS",54.99,"https://www.privatesportshop.es/catalog/product/view/id/5271539/","Precio socio · Tallas vistas: 47 / 48,5",["47","48.5"]];
const privateSportEditions=[
  {
    "sku": "IU7557-100",
    "title": "Blanco / Plata / Pure Platinum",
    "group": "Mujer",
    "colors": [
      "#f2ede4",
      "#b5b7c0",
      "#d6d5d9"
    ],
    "shops": [["NOIRFONCE","NF",80.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-pearl-swoosh-iu7557-100","Envío estándar gratis en Península",["45","46"]],["Otrium","OT",78.99,"https://www.otrium.es/product/nike-air-force-1-07-womens-shoes-white-metallic-silver","Precio socio · Envío estándar 10 € · Gratis desde 150 €",["35.5","36.5","42","42.5","43","44","44.5","46"]],["Privalia","PR",59.99,"https://es.privalia.com/gr/product/899549/105939443","Precio socio · Envío por confirmar",["45.5","46","47"],"2027-01-05T06:00:00+01:00"],["AFEW STORE","AF",90.99,"https://en.afew-store.com/products/nike-wmns-air-force-1-07-white-white-metallic-silverb","Envío estándar a España: 8,99 €",["36.5","37.5","38","38.5","40.5"]],
      [
        "Private Sport Shop",
        "PS",
        63.5,
        "https://www.privatesportshop.es/catalog/product/view/id/5206058/",
        "Precio socio · Tallas vistas: 35,5 / 42",
        [
          "35.5",
          "42"
        ]
      ]
    ]
  },
  {
    "sku": "IU7558-030",
    "title": "Gris",
    "group": "Mujer",
    "colors": [
      "#a4a4a7",
      "#d4d2d3"
    ],
    "shops": [
      [
        "Private Sport Shop",
        "PS",
        69.99,
        "https://www.privatesportshop.es/catalog/product/view/id/5271353/",
        "Precio socio · Tallas vistas: 38 / 38,5 / 40,5 / 41",
        [
          "38",
          "38.5",
          "40.5",
          "41"
        ]
      ]
    ]
  },
  {
    "sku": "IR8637-100",
    "title": "Florette · Blanco / Plata",
    "group": "Mujer",
    "colors": [
      "#efece8",
      "#a1a1af"
    ],
    "shops": [
      [
        "Private Sport Shop",
        "PS",
        52.99,
        "https://www.privatesportshop.es/catalog/product/view/id/5271330/",
        "Precio socio · Tallas vistas: 37,5 / 40 / 40,5 / 41 / 42 / 42,5",
        [
          "37.5",
          "40",
          "40.5",
          "41",
          "42",
          "42.5"
        ]
      ]
    ]
  },
  {
    "sku": "IR8637-001",
    "title": "Florette · Negro / Plata",
    "group": "Mujer",
    "colors": [
      "#2b2b2d",
      "#a5a7b3"
    ],
    "shops": [
      [
        "Private Sport Shop",
        "PS",
        59.99,
        "https://www.privatesportshop.es/catalog/product/view/id/5271309/",
        "Precio socio · Tallas vistas: 40 / 40,5 / 42 / 42,5",
        [
          "40",
          "40.5",
          "42",
          "42.5"
        ]
      ]
    ]
  }
];
const privaliaEditions=[
  {"sku":"IU7592-001","title":"LV8 · Negro (IU7592-001)","group":"Hombre","colors":["#17181a","#353638"],"shops":[["Privalia","PR",79.99,"https://es.privalia.com/gr/product/915078/104919026","Precio socio · Envío por confirmar",["36","36.5","37.5","38","38.5","39","49.5"],"2026-12-23T06:00:00+01:00"]]},
  {"sku":"IW3476-001","title":"LV8 · Negro (IW3476-001)","group":"Hombre","colors":["#17181a","#353638"],"shops":[["Nike","NI",129.99,"https://www.nike.com/es/t/air-force-1-07-lv8-zapatillas-CcXoUHU9/IW3476-001","Envío estándar gratis",["36","36.5","37.5","38","38.5","39","40","47","48.5"]],["Otrium","OT",96.99,"https://www.otrium.es/product/nike-air-force-1-07-lv8-mens-shoes-black-cool-grey","Precio socio · Envío estándar 10 € · Gratis desde 150 €",["38.5","39","46"]],["Privalia","PR",79.99,"https://es.privalia.com/gr/product/915078/104919040","Precio socio · Envío por confirmar",["38.5","39","49.5"],"2026-12-23T06:00:00+01:00"]]},
  {"sku":"IV6042-236","title":"Beige · Ante y cuero","group":"Mujer","colors":["#d7c8ad","#e9dfce"],"shops":[["Privalia","PR",74.99,"https://es.privalia.com/gr/product/915078/104919103","Precio socio · Envío por confirmar",["35.5","36"],"2026-12-23T06:00:00+01:00"]]},
  {"sku":"IV5197-600","title":"Vino / Blanco","group":"Mujer","colors":["#621f35","#f8f6f1"],"shops":[["Privalia","PR",67.99,"https://es.privalia.com/gr/product/915078/105877307","Precio socio · Envío por confirmar",["43","44","44.5"],"2026-12-23T06:00:00+01:00"]]},
  {"sku":"IV6027-100","title":"LV8 · Blanco","group":"Hombre","colors":["#f5f4ef","#e7e5df"],"shops":[]},
 {"sku":"IM5751-100","title":"LV8 · Blanco de tejido","group":"Hombre","colors":["#f5f4ef","#e7e5df"],"shops":[["Privalia","PR",74.99,"https://es.privalia.com/gr/product/915078/104919321","Precio socio · Envío por confirmar",["38.5"],"2026-12-22T08:00:00Z"],["11teamsports","11",83.9,"https://11teamsports.es/p/nike-air-force-1-07-lv8-sneaker-im5751-100","Envío gratis en pedidos superiores a 75 €",["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","47"]]]},
  {"sku":"FJ4146-134","title":"Blanco","group":"Hombre","colors":["#f6f2e9","#d8d6cf"],"shops":[["Privalia","PR",69.99,"https://es.privalia.com/gr/product/915078/105875748","Precio socio · Envío por confirmar",["49.5"],"2026-12-22T17:01:00Z"]]},
  {"sku":"FJ4146-133","title":"Blanco","group":"Hombre","colors":["#eeeae1","#ddd7c8"],"shops":[["Privalia","PR",69.99,"https://es.privalia.com/gr/product/915078/105875747","Precio socio · Envío por confirmar",["40"],"2026-12-23T06:00:00+01:00"]]},
 {"sku":"IO4842-500","title":"Violeta","group":"Mujer","colors":["#68516f","#b59fbe"],"shops":[["Basketball Emotion","BE",90.99,"https://www.basketballemotion.com/es/comprar/sneakers/nike/air-force-1-07-premium-mujer-bleached-lilac-bleached-lilac-white","Envío gratis a Península desde 60 € · Excluido de promociones",["37.5","38","38.5","40","40.5","41","42","42.5"]],["Privalia","PR",84.99,"https://es.privalia.com/gr/product/915078/105876398","Precio socio · Envío por confirmar",["35.5","36","38","39","40","40.5","41","42","42.5"],"2026-12-23T06:00:00+01:00"],["SNIPES","SN",100,"https://www.snipes.com/es-es/p/nike-air-force-1-07-morado-101125","Precio sin código",["36.5","37.5","38","38.5","39","40","40.5","41"]],["Privalia","PR",57.99,"https://es.privalia.com/gr/product/899549/105996370","Precio socio · Envío por confirmar",["42.5"],"2026-12-23T19:00:00Z"]]},
  {"sku":"II9807-002","title":"LV8 · Blanco / Beige","group":"Hombre","colors":["#eeeae1","#c8b698"],"shops":[["Privalia","PR",69.99,"https://es.privalia.com/gr/product/915078/105877986","Precio socio · Envío por confirmar",["39","40"],"2026-12-23T06:00:00+01:00"]]},
  {"sku":"IR0951-201","title":"LV8 Denim · Beige / Gris","group":"Hombre","colors":["#cdbc9c","#a7a4a0"],"shops":[["Privalia","PR",74.99,"https://es.privalia.com/gr/product/915078/104919135","Precio socio · Envío por confirmar",["38.5","39","40","49.5"],"2026-12-23T06:00:00+01:00"]]},
  {"sku":"IV4721-100","title":"SE · Blanco / Rosa pálido","group":"Mujer","colors":["#f4f0e9","#ead8da"],"shops":[["Privalia","PR",69.99,"https://es.privalia.com/gr/product/915078/105876091","Precio socio · Envío por confirmar",["44","44.5"],"2026-12-23T06:00:00+01:00"],["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-se-blanco-101135","Envío estándar gratis desde 85 €",["36.5","38","39","40","40.5"]]]},
  {"sku":"IV5732-001","title":"Gris","group":"Hombre","colors":["#a6a6a2","#e9e9e8"],"shops":[["Privalia","PR",69.99,"https://es.privalia.com/gr/product/915078/105876473","Precio socio · Envío por confirmar",["38.5","49.5"],"2026-12-23T06:00:00+01:00"]]},
  {"sku":"IR5596-900","title":"Plaid · Cuadros multicolor","group":"Mujer","colors":["#bc9e7f","#565657","#a75b5d"],"shops":[["Privalia","PR",59.99,"https://es.privalia.com/gr/product/915078/104919194","Precio socio · Envío por confirmar",["35.5"],"2026-12-23T06:00:00+01:00"]]},
  {"sku":"HV4406-001","title":"Beige claro · Ante","group":"Mujer","colors":["#d7c9b7","#efe4d9"],"shops":[["Privalia","PR",54.99,"https://es.privalia.com/gr/product/915078/105876948","Precio socio · Envío por confirmar",["35.5"],"2026-12-22T08:00:00Z"]]},
  {"sku":"II9807-300","title":"LV8 · Dusty Olive / Celadon","group":"Hombre","colors":["#8b8563","#b7be9e","#827753"],"shops":[["Privalia","PR",49.99,"https://es.privalia.com/gr/product/915078/104919498","Precio socio · Envío por confirmar",["39","40","40.5","41","42","42.5","44","44.5","45","47","47.5","49.5"],"2026-12-21T09:00:00Z"]]},
 {"sku":"IU7557-236","title":"Crema II / Plata metalizado / Blanco","group":"Mujer","colors":["#e5dac8","#c2c2bf","#faf9f2"],"shops":[["NOIRFONCE","NF",99.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-iu7557-236","Envío estándar gratis en Península",["36.5","38","38.5","40"]],["Privalia","PR",74.99,"https://es.privalia.com/gr/product/915078/105878176","Precio socio · Envío por confirmar",["36","36.5","37.5","38","39","40","41","42","42.5","43"],"2026-12-23T06:00:00+01:00"],["Privalia","PR",54.99,"https://es.privalia.com/gr/product/899549/105995887","Precio socio · Envío por confirmar",["44","44.5"],"2027-01-05T06:00:00+01:00"]]},
  {"sku":"IH7332-001","title":"Soft Pearl / White / Ghost","group":"Hombre","colors":["#ddd8cc","#f6f5f0","#dce0e8"],"shops":[["Privalia","PR",54.99,"https://es.privalia.com/gr/product/915078/104918637","Precio socio · Envío por confirmar",["38.5","39","40","40.5","41","47"],"2026-12-23T06:00:00+01:00"]]},
  {
    "sku": "IO4842-100",
    "title": "Blanco · Piel premium",
    "group": "Mujer",
    "colors": [
      "#eee9df",
      "#f4f1e8"
    ],
    "shops": [
      [
        "Privalia",
        "PR",
        59.99,
        "https://es.privalia.com/gr/product/915078/104919043",
        "Precio socio · Tallas vistas: 35,5 / 36 / 37,5 / 38,5 / 40,5 / 41 / 42 / 42,5 / 43 / 44 / 44,5",
        ["35.5","44","44.5"],
        "2026-12-23T06:00:00+01:00"
      ]
    ]
  },
  {
    "sku": "IV6306-010",
    "title": "Negro croco / Gris metalizado",
    "group": "Hombre",
    "colors": [
      "#212124",
      "#535259"
    ],
    "shops": [
      [
        "Privalia",
        "PR",
        79.99,
        "https://es.privalia.com/gr/product/915078/105877255",
        "Precio socio · Tallas vistas: 35,5 / 36 / 36,5 / 37,5 / 38 / 38,5 / 39 / 40 / 40,5 / 41 / 42 / 42,5 / 43 / 44 / 44,5 / 45",
        ["35.5","36","36.5","37.5","38","39"],
        "2026-12-23T06:00:00+01:00"
      ]
    ]
  },
  {
    "sku": "IV5732-003",
    "title": "Negro / Anthracite",
    "group": "Hombre",
    "colors": [
      "#222224",
      "#454447"
    ],
    "shops": [
      [
        "Privalia",
        "PR",
        54.99,
        "https://es.privalia.com/gr/product/915078/104919100",
        "Precio socio · Tallas vistas: 38,5 / 39 / 40 / 40,5 / 45 / 46 / 49,5",
        ["49.5"],
        "2026-12-23T06:00:00+01:00"
      ]
    ]
  }
];
const privaliaOfferBySku={"CT2302-002":["Privalia","PR",49.99,"https://es.privalia.com/gr/product/915078/104918773","Precio socio · Tallas vistas: 38,5 / 39 / 47 / 47,5 / 48,5 / 49,5",["38.5","39","47","47.5","48.5","49.5"],"2026-12-23T06:00:00+01:00"],"IV5197-200":["Privalia","PR",69.99,"https://es.privalia.com/gr/product/915078/105878103","Precio socio · Tallas vistas: 35,5 / 36 / 40,5 / 44,5",["35.5","36","44.5"],"2026-12-23T06:00:00+01:00"]};
const shopSizes={"8041580":["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5"],"8041591":["38.5","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46"],"8046580":["40","40.5","41","42.5","43","44","44.5","45","45.5","46","47"]};
const productSizes=s=>s[5]||Object.entries(shopSizes).find(([key])=>s[3].includes('color='+key))?.[1];
function postalFor(name,price){
 if(name==='size?')return price===90?'Por confirmar en cesta':price>90?'0 € estándar a Península':'4 € estándar a Península';
 if(name==='Unoporciento')return price>=49.99?'0 € estándar a Península':'3,95 € estándar a Península';
 if(name==='Gorilla Outlet')return 'Por confirmar en cesta';
 if(name==='Zalando')return '0 € estándar consultado';
 if(name==='NOIRFONCE')return price>=80?'0 € GLS en Península':'3,90 € GLS en Península';
 if(name==='Nike')return price>=99?'0 € estándar':'5 € sin cuenta · 0 € Nike Member';
 if(name==='Foot Locker')return '5,49 € sin FLX · 0 € con FLX';
 if(name==='Basketball Emotion')return price>=60?'0 € estándar a Península':'4,99 € estándar a Península';
 if(name==='11teamsports')return '0 € estándar';
 if(name==='AW LAB')return '0 € estándar';
 if(name==='SNIPES')return price>=85?'0 € estándar':'6,99 € estándar';
 if(name==='Ekinsport')return '0 € estándar indicado';
 if(name==='Otrium')return price>=150?'0 € estándar a España peninsular':'10 € estándar a España peninsular';
 if(name==='AFEW STORE')return '8,99 € estándar a España';
 if(name==='Footshop')return 'Desde 5,49 € según opción';
 if(name==='Privalia')return 'Desde 3,95 € · se confirma en la cesta';
 if(name==='Private Sport Shop')return 'Importe a confirmar en la tienda';
 return 'Importe a confirmar en la tienda';
}
// SNIPES excluded by owner 23 Dec 2026 until explicitly reinstated.
const currentShops=m=>m.shops.filter(s=>s[0]!=='SNIPES'&&s[0]!=='Dooers Sneakers'&&!(m.sku==='IV5197-200'&&s[0]==='Nike')&&(!s[6]||Date.now()<Date.parse(s[6]))&&(!s[7]||Date.now()<Date.parse(s[7])));
const footLockerDec15={
 "FJ4146-117": ["Foot Locker","FL",95,"https://www.footlocker.es/es/product/~/314109249004.html","Stock en tienda física · Envío no confirmado",["40","40.5","44","44.5","45","46","47.5"],"2026-12-23T19:00:00Z"],
 "IR8637-100": [
  "Foot Locker",
  "FL",
  95,
  "https://www.footlocker.es/es/product/~/315350114302.html",
  "Stock en tienda física · Envío no confirmado",
  [
   "35.5",
   "36",
   "36.5",
   "37.5",
   "38.5",
   "39",
   "40",
   "40.5",
   "41",
   "42",
   "42.5"
  ],"2026-12-23T07:05:00Z"
 ],
 "IR8637-001": ["Foot Locker","FL",100.0,"https://www.footlocker.es/es/product/~/315350173902.html","Tallas online consultadas",["35.5","36","36.5","38.5"]],
 "IV5732-100": ["Foot Locker","FL",80,"https://www.footlocker.es/es/product/~/314109774704.html","Stock en tienda física · Envío no confirmado",["45.5"],"2026-12-23T19:00:00Z"]
};
const snipesEditions=[
 {"sku":"IQ0133-101","title":"SE · Blanco","group":"Mujer","colors":["#f3f0e9","#d9d4c9"],"shops":[["SNIPES","SN",129.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-se-blanco-109173","Precio sin código",["36.5","37.5","38","38.5","39","40","40.5","41"]]]},
 {"sku":"CZ0270-106","title":"ESS · Blanco","group":"Mujer","colors":["#f6f2e8","#efede8"],"shops":[["SNIPES","SN",80.0,"https://www.snipes.com/es-es/p/nike-air-force-1-07-ess-blanco-99841","Envío estándar a Península: 6,99 €",["39","40","40.5"]]]},
 {"sku":"FJ4146-201","title":"Beige","group":"Hombre","colors":["#c7b8a6","#a99987"],"shops":[]},
 {"sku":"IV5102-100","title":"SE · Blanco","group":"Mujer","colors":["#f0eee6","#efeee8"],"shops":[["SNIPES","SN",80,"https://www.snipes.com/es-es/p/nike-air-force-1-07-se-blanco-101134","Precio sin código",["36.5","37.5","38","38.5","39","40","40.5"]]]},
 {"sku":"IR0951-001","title":"LV8 Denim · Gris claro","group":"Hombre","colors":["#c7c3b9","#a97b54"],"shops":[["SNIPES","SN",80.0,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-denim-beige-97835","Precio sin código",["42"],"2026-12-21T09:00:00Z"]]},
  {"sku":"II9807-700","title":"LV8 · Twine / Linen","group":"Hombre","colors":["#c2a983","#dfd1bd"],"shops":[["SNIPES","SN",70.0,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-beige-107036","Precio sin código",["40","40.5","41","42","44"]]]},
  {"sku":"II9807-100","title":"LV8 · Off-White / Summit White","group":"Hombre","colors":["#dbd9d3","#eae7e1"],"shops":[["SNIPES","SN",70.0,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-gris-97839","Precio sin código",["40"],"2026-12-21T09:00:00Z"]]},
  {"sku":"CT1990-100","title":"LX · Blanco / Hyper Royal","group":"Mujer","colors":["#f6f5f0","#244aaa"],"shops":[]},
];
const noirfonceVerifiedOffers={"IX7363-104":["NOIRFONCE","NF",80.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-ix7363-104","Envío estándar gratis en Península",["38.5"]],"IO4842-500":["NOIRFONCE","NF",85.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-prem-w-io4842-500","Envío estándar gratis en Península",["36.5","37.5","38","39"]],"IQ0136-600":["NOIRFONCE","NF",95.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-iq0136-600","Envío estándar gratis en Península",["36","36.5","38.5","41"]],"IO4842-100":["NOIRFONCE","NF",109.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-prem-w-io4842-100","Envío estándar gratis en Península",["36","36.5","37.5","40","40.5"]],"IQ0136-200":["NOIRFONCE","NF",99.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-iq0136-200","Envío estándar gratis en Península",["36","36.5","37.5","38","38.5","39","40","40.5"]],"IR0951-001":["NOIRFONCE","NF",63.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lv8-ir0951-001","Envío GLS a Península: 3,90 €",["38.5"]],"II9807-100":["NOIRFONCE","NF",63.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lv8-ii9807-100","Envío GLS a Península: 3,90 €",["38.5"]],"CJ9179-200":["NOIRFONCE","NF",104.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-wb-wheat-cj9179-200","Envío estándar gratis en Península",["36","37.5","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46"]],"FJ4146-117":["NOIRFONCE","NF",99.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-fj4146-117","Envío estándar gratis en Península",["40.5","42","42.5","44.5"]],"FJ4146-006":["NOIRFONCE","NF",107.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-fj4146-006","Envío estándar gratis en Península",["37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47.5"]]};
const sizeOfficialOffers={
  "CW2288-111":["size?","SZ",90.0,"https://www.sizeofficial.es/products/1267679","Envío por confirmar en pedidos de exactamente 90 €",["41","42","44","44.5","45","46","47","47.5"]],
  "DD8959-100":["size?","SZ",85.0,"https://www.sizeofficial.es/products/1267779","Envío estándar a Península: 4 €",["36","36.5","37.5","38","38.5"]],
  "CJ9179-200":["size?","SZ",95.0,"https://www.sizeofficial.es/products/15957172","Envío gratis a Península",["39","40.5","41","42","42.5","43"]],
  "FJ4146-006":["size?","SZ",120,"https://www.sizeofficial.es/products/19788841","Envío gratis a Península",["39","40.5","41","42.5","43","44","44.5","45","45.5","46","47.5"]],
  "CJ9179-002":["size?","SZ",120,"https://www.sizeofficial.es/products/19723905","Envío gratis a Península",["39"]],
  "IW2353-001":["size?","SZ",130.0,"https://www.sizeofficial.es/products/19765937","Envío gratis a Península",["41"]],
  "FJ4146-100":["size?","SZ",120,"https://www.sizeofficial.es/products/19609958","Envío gratis a Península",["41","42","42.5"]]
};
const snipesDec22Offers={"IR0951-201":["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-beige-101430","Envío estándar gratis desde 85 €",["41","44.5"]],"FJ4146-007":["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-beige-105577","Envío estándar gratis desde 85 €",["40","40.5","41","42","42.5","43","44","44.5","45","46","47.5"]],"IU7592-001":["SNIPES","SN",129.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-negro-101434","Envío estándar gratis desde 85 €",["41"],"2026-12-22T18:07:00Z"],"IV3472-001":["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-gris-105514","Envío estándar gratis desde 85 €",["40","40.5","41","42","42.5","44","44.5"]],"IX7786-001":["SNIPES","SN",129.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-gris-105510","Envío estándar gratis desde 85 €",["40","40.5","41","42","42.5","43","44","44.5","45","46"]],"IM5751-200":["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-beige-101428","Envío estándar gratis desde 85 €",["40","42","42.5","44"]],"FJ4146-006":["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-negro-105574","Envío estándar gratis desde 85 €",["41","42","42.5","43","44","44.5","45","46"]]};
const footshopVerifiedDec28={"IU7558-030":["Footshop","FS",110.49,"https://www.footshop.es/es/zapatillas-mujer/461311-nike-w-air-force-1-07-phantom-metallic-silver-pure-platinum.html","Desde 5,49 € según opción",["36","38.5","44","44.5"]],"DM0211-001":["Footshop","FS",90.99,"https://www.footshop.es/es/zapatillas-hombre/240934-nike-air-force-1-07-fresh-black-anthracite-black-black.html","Desde 5,49 € según opción",["35.5"]],"IR0951-001":["Footshop","FS",108.49,"https://www.footshop.es/es/zapatillas-hombre/461173-nike-air-force-1-07-lv8-denim-vast-grey-vast-grey-summit-white.html","Desde 5,49 € según opción",["45"]],"DD8959-100":["Footshop","FS",114.49,"https://www.footshop.es/es/zapatillas-mujer/170962-nike-air-force-1-07-white-white-white.html","Desde 5,49 € según opción",["36"]],"DD8959-103":["Footshop","FS",108.99,"https://www.footshop.es/es/zapatillas-mujer/170965-nike-w-air-force-1-07-white-black-white-white.html","Desde 5,49 € según opción",["36.5"]]};
const catalog=[
 {"sku":"IU5573-002","title":"LV8 · Photon Dust / Negro / Varsity Red","group":"Hombre","colors":["#d6d5d0","#18171a","#bb2028"],"shops":[["Nike","NI",129.99,"https://www.nike.com/es/t/air-force-1-07-lv8-zapatillas-hombre-xq0JAW59/IU5573-002","Envío estándar gratis",["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]]]},
 {"sku":"IV3415-001","title":"LV8 Tech · Strata Grey / Bomber Grey","group":"Hombre","colors":["#9f9e9b","#bcbab8","#e0dfdd"],"shops":[["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-lv8-zapatillas-hombre-oEJhgh9m/IV3415-001","Envío estándar gratis · Excluido de promociones",["36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]]]},
 {"sku":"IV3415-002","title":"LV8 Tech · Anthracite / Summit White","group":"Hombre","colors":["#242527","#44474a","#eeede8"],"shops":[["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-lv8-zapatillas-hombre-oEJhgh9m/IV3415-002","Envío estándar gratis · Excluido de promociones",["36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]]]},
 {"sku":"JA7384-001","title":"Negro / Taupe","group":"Hombre","colors":["#b28b60","#1c1b19"],"shops":[["Nike","NI",129.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-hombre-1VL07sZ5/JA7384-001","Envío estándar gratis",["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]]]},
 {"sku":"IR2429-601","title":"SE Premium+ · Burdeos / Oro metalizado","group":"Mujer","colors":["#7d183b","#ad8a4b"],"shops":[["Nike","NI",139.99,"https://www.nike.com/es/t/air-force-1-07-se-premium-zapatillas-mujer-PzXQnVmt/IR2429-601","Envío estándar gratis",["36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5"]]]},
 {"sku":"JF5504-076","title":"Premium · Geyser Grey / Light Smoke Grey","group":"Hombre","colors":["#a8b8b4","#efefeb"],"shops":[["Nike","NI",129.99,"https://www.nike.com/es/t/air-force-1-07-premium-zapatillas-hombre-Cvewg6Ah/JF5504-076","Envío estándar gratis",["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]]]},
 {"sku":"JA8533-133","title":"Sail / Pale Ivory / Oro metalizado","group":"Hombre","colors":["#e9e9e1","#a8aba7"],"shops":[["Nike","NI",129.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-hombre-QqlrzciQ/JA8533-133","Envío estándar gratis",["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]]]},
 {"sku":"DX5883-100","title":"EasyOn · Triple White","group":"Mujer","colors":["#f5f5f3","#eeeeec"],"shops":[["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-easyon-zapatillas-mujer-20Y9Lfal/DX5883-100","Envío estándar gratis",["35.5","36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5"]]]},
 {"sku":"IU5573-001","title":"LV8 · Black / Anthracite","group":"Hombre","colors":["#111113","#343435"],"shops":[["Nike","NI",129.99,"https://www.nike.com/es/t/air-force-1-07-lv8-zapatillas-hombre-xq0JAW59/IU5573-001","Envío estándar gratis",["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]]]},
 {"sku":"HF4084-100","title":"SP x A Ma Maniére · Triple White","group":"Mujer","colors":["#f5f4f1","#e9e9e3"],"shops":[["NOIRFONCE","NF",129.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-hf4084-100","Envío estándar gratis en Península",["37.5","38.5","39"]]]},
 {"sku":"IR8637-600","title":"Florette · Pink Rise / Pink Foam","group":"Mujer","colors":["#eaa3bc","#eeafc7"],"shops":[["Foot Locker","FL",95.0,"https://www.footlocker.es/product/nike-air-force-1-07-florette-mujer-zapatillas/315350174702.html","Envío estándar 5,49 € sin FLX · Gratis con FLX",["35.5"]]]},
 {"sku":"IR5596-001","title":"Essential · Black / Tough Red","group":"Mujer","colors":["#171719","#992a33"],"shops":[["Nike","NI",129.99,"https://www.nike.com/es/t/air-force-1-07-plaid-zapatillas-mujer-2OuGSzcE/IR5596-001","Envío estándar gratis",["35.5","36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5"]],["Foot Locker","FL",90.0,"https://www.footlocker.es/product/nike-air-force-1-07-essential-mujer-zapatillas/315350259602.html","Envío estándar 5,49 € sin FLX · Gratis con FLX",["36","36.5","37.5","38","38.5","39","40","40.5","42"]]]},
 {"sku":"DM0211-100","title":"Fresh · Triple White","group":"Hombre","colors":["#f5f4f1"],"shops":[["Otrium","OT",86.99,"https://www.otrium.es/product/nike-air-force-1-07-fresh-mens-shoes-white","Precio socio · Envío estándar 10 € · Gratis desde 150 €",["48.5"]]]},
 {"sku":"FJ4146-005","title":"Light Bone / Negro","group":"Hombre","colors":["#e6e5d6","#222323"],"shops":[["Basketball Emotion","BE",83.99,"https://www.basketballemotion.com/es/comprar/sneakers/nike/air-force1-07-light-bone-black","Envío gratis a Península desde 60 € · Excluido de promociones",["44","45","46","47","49.5"]]]},
 {"sku":"AQ3692-004","title":"Paranoise 3.0 · PEACEMINUSONE · Negro / Emerald / Multicolor","group":"Hombre","colors":["#242424","#1b9c84","#e4568c","#e7c84c"],"shops":[["NOIRFONCE","NF",134.99,"https://noirfonce.eu/es-es/products/nike-air-force-107-paranoise-aq3692-004","Envío estándar gratis en Península",["45.5","46","47"]]]},
 {"sku":"DR9503-001","title":"Premium · Wolf Grey / Summit White","group":"Mujer","colors":["#aab0b3","#f5f4ed"],"shops":[["NOIRFONCE","NF",53.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-prm-dr9503-001","Envío GLS a Península: 3,90 €",["36"]]]},
 {"sku":"FJ4146-137","title":"Blanco / Negro / Gum Light Brown","group":"Hombre","colors":["#f5f4ed","#222222","#c19b6d"],"shops":[["NOIRFONCE","NF",107.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-fj4146-137","Envío estándar gratis en Península",["38.5","39","41","42.5","43","44","46"]]]},
 {"sku":"DC9486-118","title":"Next Nature Blanco / Linen","group":"Mujer","colors":["#f7f6f1","#dbd1bd","#ffffff"],"shops":[["Basketball Emotion","BE",77.99,"https://www.basketballemotion.com/es/comprar/zapatilla/nike/air-force-1-07-next-nature-mujer-white-linen-white","Envío gratis a Península desde 60 €",["40","41"]]]},
 {"sku":"IM6533-602","title":"Silt Red / Malt · Pana","group":"Mujer","colors":["#bc777b","#d1b598","#f6f5f0"],"shops":[["Basketball Emotion","BE",64.99,"https://www.basketballemotion.com/es/comprar/zapatilla/nike/air-force-1-07-mujer-silt-red-malt-white-metallic-silver","Envío gratis a Península desde 60 €",["42.5","43","44"]]]},
 {"sku":"DV3808-111","title":"Next Nature · Blanco / Washed Coral","group":"Mujer","colors":["#f7f6f1","#efc4ad"],"shops":[["Basketball Emotion","BE",47.99,"https://www.basketballemotion.com/es/comprar/zapatilla/nike/air-force-1-07-next-nature-white-washed-coral-white","Envío estándar a Península: 4,99 € · Gratis desde 60 €",["36"]]]},
 {"sku":"IR0952-100","title":"LV8 · Blanco / Swoosh negro","group":"Hombre","colors":["#f7f6f1","#202020"],"shops":[["11teamsports","11",83.9,"https://11teamsports.es/p/nike-air-force-1-07-lv8-sneaker-ir0952-100","Envío gratis desde 75 €",["41","42","42.5","43","44","45.5"],"2026-12-23T19:00:00Z"]]},
  {"sku":"IB7695-200","title":"Leopard · Baroque Brown / Sesame / Sail","group":"Mujer","colors":["#b28b5b","#26221f","#e8e1d3"],"shops":[["Privalia","PR",59.99,"https://es.privalia.com/gr/product/899549/105939585","Precio socio · Envío por confirmar",["35.5","44","44.5","48.5","50"],"2027-01-05T06:00:00+01:00"]]},
  {"sku":"IQ9964-600","title":"SE · Silt Red / Pink Foam / Oro","group":"Mujer","colors":["#d9b8b1","#f5ede6","#c5a363"],"shops":[["Privalia","PR",44.99,"https://es.privalia.com/gr/product/899549/105998856","Precio socio · Envío por confirmar",["44"],"2027-01-05T06:00:00+01:00"]]},
  {"sku":"CZ0270-105","title":"ESS · Blanco / Dorado","group":"Mujer","colors":["#f5f4ed","#d6bf8c"],"shops":[["11teamsports","11",119.99,"https://11teamsports.es/p/nike-wmns-air-force-1-07-ess-cz0270-105","Envío gratis en pedidos superiores a 75 €",["38","38.5","39","40","40.5","42.5"]]]},
 {"sku":"JA5714-900","title":"SE Leopard · Multicolor / Bucktan / Desert Ochre / Negro","group":"Mujer","colors":["#b58a54","#98642e","#171717"],"shops":[["Nike","NI",129.99,"https://www.nike.com/es/t/air-force-1-07-se-leopard-zapatillas-mujer-XOevZdXR/JA5714-900","Envío estándar gratis",["36","36.5","38.5","40","43","44","44.5"]]]},
 {"sku":"IX5100-500","title":"SE Velvet · Barely Grape / Plata metalizado","group":"Mujer","colors":["#d7c6db","#d4d4d7"],"shops":[["Nike","NI",129.99,"https://www.nike.com/es/t/air-force-1-07-se-velvet-zapatillas-mujer-v0ot8Z6a/IX5100-500","Envío estándar gratis",["35.5","36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46"]]]},
 {"sku":"IQ0135-100","title":"SE Shagreen · Sail / Sail","group":"Mujer","colors":["#f0ebe1","#dbd5c9"],"shops":[["Nike","NI",139.99,"https://www.nike.com/es/t/air-force-1-07-se-zapatillas-mujer-v0ot8Z6a/IQ0135-100","Envío estándar gratis",["35.5","36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5"]]]},
 {"sku":"IV6028-100","title":"LV8 · Blanco / Negro / Reflect Silver","group":"Hombre","colors":["#f0efea","#222222","#b9bec3"],"shops":[["Nike","NI",129.99,"https://www.nike.com/es/t/air-force-1-07-lv8-zapatillas-hombre-CcXoUHU9/IV6028-100","Envío estándar gratis · Excluido de promociones",["35.5","36","36.5","37.5","38","38.5","39","40","40.5","41","45.5","46","47","47.5","48.5","49.5"]]]},
 {"sku":"IM5751-200","title":"LV8 · Beige","group":"Hombre","colors":["#d0bea6","#b19a82"],"shops":[["Privalia","PR",59.99,"https://es.privalia.com/gr/product/915078/104919439","Precio socio · Envío por confirmar",["39","48.5","49.5"],"2026-12-23T06:00:00+01:00"],["11teamsports","11",83.9,"https://11teamsports.es/p/nike-air-force-1-07-lv8-sneaker-im5751-200","Envío gratis desde 75 €",["39","40","43","44","44.5"],"2026-12-23T19:00:00Z"]]},
 {"sku":"IR2429-100","title":"SE Premium+ · Pale Ivory / Metallic Gold","group":"Mujer","colors":["#e9dfcc","#ac8c51"],"shops":[["AFEW STORE","AF",139.99,"https://en.afew-store.com/products/nike-wmns-air-force-1-07-se-premium-pale-ivory-pale-ivory-metallic-gold","Envío estándar a España: 8,99 €",["36.5","37.5","38","38.5","39","40","40.5"]]]},
 ...[{"sku":"HF1939-100","title":"LV8 · Blanco / Sea Glass","group":"Hombre","colors":["#f0f2e7","#5f755e"],"shops":[]},{"sku":"FJ4211-001","title":"Negro / Photon Dust / Blanco","group":"Hombre","colors":["#202022","#b8b8b8"],"shops":[["NOIRFONCE","NF",82.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-fj4211-001","Envío estándar gratis en Península",["45.5"]]]},{"sku":"FD9748-001","title":"Light Smoke Grey / Midnight Navy","group":"Mujer","colors":["#bbbdc1","#242b43"],"shops":[["NOIRFONCE","NF",71.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-fd9748-001","Envío GLS a Península: 3,90 €",["36"]]]},{"sku":"DQ7582-101","title":"SE · Sail / Malachite / Metallic Gold","group":"Mujer","colors":["#f6efe3","#156e50","#c4a058"],"shops":[["NOIRFONCE","NF",47.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-se-dq7582-101","Envío GLS a Península: 3,90 €",["35.5"]]]}],
 {"sku":"FJ4146-100","title":"Blanco / Light Smoke Grey","group":"Hombre","colors":["#f8f6f1","#bfc1c4"],"shops":[]},
 {"sku":"FQ8714-001","title":"LV8 · Phantom / Malachite","group":"Hombre","colors":["#d9d8cd","#1f5436","#b68d50"],"shops":[["NOIRFONCE","NF",55.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lv8-fq8714-001","Envío GLS a Península: 3,90 €",["38.5"]]]},
 {"sku":"II9807-200","title":"LV8 · Marrón","group":"Hombre","colors":["#85634a","#b48d61"],"shops":[["Privalia","PR",74.99,"https://es.privalia.com/gr/product/915078/104919373","Precio socio · Envío por confirmar",["38.5","40"],"2026-12-23T06:00:00+01:00"]]},
 {"sku":"IU5604-201","title":"LV8 · Beige · Ante y malla","group":"Hombre","colors":["#b5a28a","#d7cdbf"],"shops":[["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-beige-109132","Envío estándar gratis desde 85 €",["41","42","42.5","43","44","44.5","45","46"]]]},
 {"sku":"IR3544-700","title":"LV8 · Beige","group":"Hombre","colors":["#c7af91","#e6dac6"],"shops":[["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-beige-109044","Envío estándar gratis desde 85 €",["41","42","42.5","43","44","44.5","45","46"]]]},
 {"sku":"HQ2037-101","title":"LV8 · Marrón / Sail","group":"Hombre","colors":["#755343","#efe9dc"],"shops":[["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-marron-105575","Precio sin código",["40","41","42","42.5","43","44"]],["11teamsports","11",89.99,"https://11teamsports.es/p/nike-air-force-1-07-lv8-sneaker-hq2037-101","Envío gratis desde 75 €",["47.5"],"2026-12-23T19:00:00Z"]]},
 {"sku":"IM5752-600","title":"LV8 Sport · University Red","group":"Hombre","colors":["#b81e31"],"shops":[]},
 {"sku":"IO1914-235","title":"Mosswood Brown","group":"Mujer","colors":["#675445"],"shops":[["Privalia","PR",52.99,"https://es.privalia.com/gr/product/899549/105937946","Precio socio · Envío por confirmar",["35.5"],"2027-01-05T06:00:00+01:00"],["NOIRFONCE","NF",63.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-io1914-235","Envío GLS a Península: 3,90 €",["36.5","37.5","38"]]]},
 {"sku":"FB3355-200","title":"Cacao Wow / Hemp / Sail","group":"Hombre","colors":["#584234","#c0a789","#eee4ce"],"shops":[["NOIRFONCE","NF",55.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-fb3355-200","Envío GLS a Península: 3,90 €",["38.5"]]]},
 {"sku":"FJ4801-400","title":"Blue Patent · Cobalt Bliss","group":"Mujer","colors":["#9ac3ed"],"shops":[]},
 {"sku":"HM9605-001","title":"Astronomy Blue · Negro","group":"Hombre","colors":["#233643"],"shops":[["NOIRFONCE","NF",80.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-hm9605-001","Envío estándar gratis en Península",["36.5"]]]},
 {"sku":"FB8251-700","title":"SE · Bronzine / Playful Pink","group":"Mujer","colors":["#ad8651"],"shops":[["NOIRFONCE","NF",71.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-se-w-fb8251-700","Envío GLS a Península: 3,90 €",["37.5"]]]},
 {"sku":"IX5099-600","title":"SE · Arctic Pink","group":"Mujer","colors":["#f1c9d4"],"shops":[["Basketball Emotion","BE",103.99,"https://www.basketballemotion.com/es/comprar/sneakers/nike/air-force-1-07-se-sff-mujer-arctic-pink-arctic-pink-mtlc-summit-wht","Envío gratis a Península desde 60 € · Excluido de promociones",["35.5","36","36.5","38","38.5","39","40","41","42.5","43","44.5"]],["NOIRFONCE","NF",116.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-se-sff-w-ix5099-600","Envío estándar gratis en Península",["36","39","44.5"]]]},
 {"sku":"HV4406-600","title":"Burgundy Crush · Burdeos","group":"Mujer","colors":["#522e38"],"shops":[["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-mujer-v0ot8Z6a/HV4406-600","Envío estándar gratis · Excluido de promociones",["35.5","36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5"]],["Foot Locker","FL",110.0,"https://www.footlocker.es/product/nike-air-force-1-07-essential-mujer-zapatillas/315349773002.html","Envío estándar 5,49 € sin FLX · Gratis con FLX",["36.5","37.5","38","38.5","39","40","40.5"]],["AFEW STORE","AF",110.99,"https://en.afew-store.com/products/nike-wmns-air-force-1-07-burgundy-crush-burgundy-crush-black","Envío estándar a España: 8,99 €",["37.5","38","38.5","39","40"]]]},
 {"sku":"IO0442-200","title":"Field Brown · Marrón / Sail","group":"Mujer","colors":["#785c49"],"shops":[["AFEW STORE","AF",113.99,"https://en.afew-store.com/products/nike-wmns-air-force-1-07-field-brown-sail-field-brown","Envío estándar a España: 8,99 €",["37.5","38","38.5","40"]]]},
 {"sku":"FV6519-200","title":"Premium · Safari Oil Green","group":"Mujer","colors":["#747858","#c9a58e"],"shops":[["NOIRFONCE","NF",71.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-prm-w-fv6519-200","Envío GLS a Península: 3,90 €",["36"]]]},
 {"sku":"CJ9179-001","title":"WB · Negro","group":"Hombre","colors":["#232323"],"shops":[["NOIRFONCE","NF",71.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-wb-cj9179-001","Envío GLS a Península: 3,90 €",["38.5"]]]},
 {"sku":"IM5750-001","title":"Edge · Negro","group":"Hombre","colors":["#232323"],"shops":[["Otrium","OT",88.99,"https://www.otrium.es/product/nike-air-force-1-07-edge-mens-shoes-black-metallic-silver","Precio socio · Envío estándar 10 € · Gratis desde 150 €",["47"]],["NOIRFONCE","NF",98.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-edge-im5750-001","Envío estándar gratis en Península",["38.5","40"]]]},
 {"sku":"IM6485-121","title":"Summit White · Blanco","group":"Mujer","colors":["#ebe8df"],"shops":[["NOIRFONCE","NF",71.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lo-w-im6485-121","Envío GLS a Península: 3,90 €",["36.5"]]]},
 {"sku":"IM5750-101","title":"Edge · Stars","group":"Unisex","colors":["#edece5"],"shops":[["NOIRFONCE","NF",99.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-edge-im5750-101","Envío estándar gratis en Península",["37.5"],"2026-12-22T18:07:00Z"]]},
 {"sku":"IH4461-100","title":"Sail · Crema","group":"Unisex","colors":["#e8e2d4"],"shops":[["NOIRFONCE","NF",55.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-ih4461-100","Envío GLS a Península: 3,90 €",["38.5"]]]},
 {"sku":"II7398-100","title":"Sail Pony Hair · Crema","group":"Mujer","colors":["#e5dfce"],"shops":[["NOIRFONCE","NF",69.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-ii7398-100","Envío GLS a Península: 3,90 €",["36.5","37.5"]]]},
 {"sku":"HV4406-200","title":"Mink Brown · Marrón","group":"Mujer","colors":["#725748"],"shops":[["AFEW STORE","AF",89.99,"https://en.afew-store.com/products/nike-wmns-air-force-1-07-mink-brown-mink-brown-black","Envío estándar a España: 8,99 €",["37.5","38","38.5","39","40"]],]},
 {"sku":"DO9456-100","title":"LX · Coconut Milk","group":"Mujer","colors":["#e6dfc9"],"shops":[["NOIRFONCE","NF",63.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lx-do9456-100","Envío GLS a Península: 3,90 €",["36","36.5"]]]},
 {"sku":"DZ2708-400","title":"LX · Star Blue","group":"Mujer","colors":["#5782aa"],"shops":[["NOIRFONCE","NF",80.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lx-dz2708-400","Envío estándar gratis en Península",["39"]]]},
 {"sku":"FZ3782-386","title":"LX · Oil Green","group":"Mujer","colors":["#75816c"],"shops":[["NOIRFONCE","NF",71.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lx-w-fz3782-386","Envío GLS a Península: 3,90 €",["35.5"]]]},
 {"sku":"DV7186-300","title":"LX · Mica Green","group":"Unisex","colors":["#a3ad8b"],"shops":[["NOIRFONCE","NF",53.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lx-dv7186-300","Envío GLS a Península: 3,90 €",["36"]]]},
 {"sku":"IM8062-368","title":"LX · Leaf Camo","group":"Unisex","colors":["#686b49"],"shops":[["NOIRFONCE","NF",47.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lx-im8062-368","Envío GLS a Península: 3,90 €",["36"]]]},
 {"sku":"IH1943-002","title":"LX Vibram · Black","group":"Unisex","colors":["#2a2928"],"shops":[["NOIRFONCE","NF",80.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-lx-vibram-ih1943-002","Envío estándar gratis en Península",["39"]]]},
 {"sku":"DQ7658-101","title":"LV8 · Sail / Malachite Gold","group":"Unisex","colors":["#ede9db","#25754c"],"shops":[["NOIRFONCE","NF",59.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lv8-dq7658-101","Envío GLS a Península: 3,90 €",["38.5"]]]},
 {"sku":"IM5752-300","title":"LV8 Sport · Fir","group":"Unisex","colors":["#274a39"],"shops":[["NOIRFONCE","NF",80.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-lv8-sport-im5752-300","Envío estándar gratis en Península",["38.5"]]]},
 {"sku":"IR0951-002","title":"LV8 · Denim","group":"Unisex","colors":["#43464b"],"shops":[]},
 {"sku":"IM5752-400","title":"LV8 Sport · Old Royal","group":"Unisex","colors":["#2851af"],"shops":[["NOIRFONCE","NF",71.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-lv8-sport-im5752-400","Envío GLS a Península: 3,90 €",["45.5"]]]},
 {"sku":"IW1234-100","title":"LV8 · Blanco / Swoosh con tachuelas","group":"Mujer","colors":["#f2eee9","#d9d9d7"],"shops":[["SNIPES","SN",129.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-blanco-101090","Envío estándar gratis desde 85 €",["36.5","37.5","38","38.5","39","40","40.5","41"]]]},
 {"sku":"DM0211-001","title":"Fresh · Triple Black","group":"Hombre","colors":["#262626"],"shops":[["NOIRFONCE","NF",79.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-fresh-dm0211-001","Envío GLS a Península: 3,90 €",["36","36.5"]]]},
 {"sku":"IM5750-100","title":"Edge · Blanco","group":"Hombre","colors":["#f0eeea"],"shops":[["NOIRFONCE","NF",109.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-edge-im5750-100","Envío estándar gratis en Península",["45.5","47","47.5"]]]},
 {"sku":"HV4406-601","title":"Silt Red / Particle Pink","group":"Mujer","colors":["#965d5a","#aa746e","#cd918e"],"shops":[["AFEW STORE","AF",91.99,"https://en.afew-store.com/products/nike-wmns-air-force-1-07-silt-red-silt-red-particle-pink","Envío estándar a España: 8,99 €",["40","40.5"]]]},
 {"sku":"IV5754-100","title":"LV8 · Blanco / Light Orewood Brown / Marakesh","group":"Hombre","colors":["#f2ede1","#c5b097","#a6684c"],"shops":[["AFEW STORE","AF",95.99,"https://en.afew-store.com/products/nike-nike-air-force-1-07-lv8-white-lt-orewood-brn-marakesh","Envío estándar a España: 8,99 €",["44.5","45","45.5","46","47","47.5","48.5"]]]},
 {"sku":"FZ6684-001","title":"LV8 EMB · Light Pumice / Pale Ivory","group":"Hombre","colors":["#b6b7a5","#e4dfce","#868c7b"],"shops":[["NOIRFONCE","NF",62.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lv8-emb-fz6684-001","Envío estándar a Península: 3,90 €",["38.5"]]]},
 {"sku":"FZ4617-001","title":"Negro / University Gold / Gris Humo","group":"Unisex","colors":["#272727","#d3a233","#535252"],"shops":[["NOIRFONCE","NF",63.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-fz4617-001","Envío estándar a Península: 3,90 €",["38.5"]]]},
 {"sku":"DV3808-102","title":"SE · Coconut Milk / Chlorophyll","group":"Mujer","colors":["#eae2ca","#709746","#dcd5bd"],"shops":[["NOIRFONCE","NF",74.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-se-dv3808-102","Envío estándar a Península: 3,90 €",["36","36.5"]]]},
 {"sku":"FV6519-001","title":"Premium · Safari Phantom / Plata","group":"Mujer","colors":["#d7cdbf","#f0e9de","#c6c6bf"],"shops":[["NOIRFONCE","NF",47.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-prm-w-fv6519-001","Envío estándar a Península: 3,90 €",["36","36.5"]]]},
 {"sku":"FQ8714-002","title":"LV8 · Phantom / Gris Humo Claro","group":"Hombre","colors":["#e6dfcd","#aaaeb2","#b57c3b"],"shops":[["NOIRFONCE","NF",47.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lv8-fq8714-002","Envío estándar a Península: 3,90 €",["38.5"]]]},
 {"sku":"HQ1966-200","title":"Light Khaki / Negro","group":"Hombre","colors":["#c7ab86","#272725","#e7d0ac"],"shops":[["NOIRFONCE","NF",63.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lv8-hq1966-200","Envío estándar a Península: 3,90 €",["38.5"]]]},
 {"sku":"HV9405-001","title":"LV8 · Wolf Grey","group":"Hombre","colors":["#a0a0a3","#c7c7c9","#eeeef0"],"shops":[["NOIRFONCE","NF",80.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lv8-hv9405-001","Envío estándar gratis en Península",["47.5"]]]},
 {"sku":"FJ4170-003","title":"LV8 · Light Silver / Light Pumice","group":"Hombre","colors":["#c9ccc4","#d7ddd4","#f3f0e7"],"shops":[["NOIRFONCE","NF",80.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lv8-fj4170-003","Envío estándar gratis en Península",["46"]]]},
 {"sku":"HM9659-001","title":"Negro / Antracita / Blanco","group":"Mujer","colors":["#242427","#464648","#f2f1e9"],"shops":[["NOIRFONCE","NF",71.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-hm9659-001","Envío estándar a Península: 3,90 €",["35.5"]]]},
 {"sku":"IV3415-100","title":"LV8 · Blanco","group":"Hombre","colors":["#f0ede7","#f8f6f1"],"shops":[["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-lv8-zapatillas-hombre-oEJhgh9m/IV3415-100","Envío estándar gratis · Excluido de promociones",["36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]],["Foot Locker","FL",95,"https://www.footlocker.es/product/nike-air-force-1-low-hombre-zapatillas/314110003804.html","Envío estándar 5,49 € sin FLX · Gratis con FLX",["44"]],["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-blanco-105587","Envío estándar gratis desde 85 €",["41"],"2026-12-23T03:03:00Z"]]},
 {"sku":"IW7885-200","title":"LV8 · Verde","group":"Hombre","colors":["#5d6550","#9c9983","#c9c4a8"],"shops":[["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-lv8-zapatillas-hombre-81aAwDSp/IW7885-200","Envío estándar gratis",["38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]],["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-verde-109143","Envío estándar gratis desde 85 €",["40","40.5","41","42","42.5","43","44","44.5","45","46","47.5"]]]},
 {"sku":"IQ9965-001","title":"SE · Valentine’s Day","group":"Mujer","colors":["#262526","#f1e4e6","#b13f63"],"shops":[["Privalia","PR",59.99,"https://es.privalia.com/gr/product/899549/105939941","Precio socio · Envío por confirmar",["35.5"],"2027-01-05T06:00:00+01:00"],["NOIRFONCE","NF",71.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-low-se-w-iq9965-001","Envío estándar a Península: 3,90 €",["38.5"]]]},
 {"sku":"IQ0275-030","title":"Phantom","group":"Mujer","colors":["#d7cfc0","#e7dfd3","#cbbfad"],"shops":[["NOIRFONCE","NF",71.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-iq0275-030","Envío estándar a Península: 3,90 €",["36.5"]]]},
 {"sku":"IB6388-100","title":"LV8 · Dusty Cactus / Blanco","group":"Hombre","colors":["#f2eee8","#4a9695","#e2ddd5"],"shops":[["NOIRFONCE","NF",63.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lv8-ib6388-100","Envío estándar a Península: 3,90 €",["38.5"]]]},
 {"sku":"IO0442-001","title":"Cow Print","group":"Unisex","colors":["#e7e0d4","#252322","#d9cbbb"],"shops":[["NOIRFONCE","NF",134.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-io0442-001","Envío estándar gratis en Península",["37.5","39","40.5","44.5"]]]},
 {"sku":"II7398-001","title":"Off Noir Pony Hair","group":"Mujer","colors":["#212121","#282626","#373333"],"shops":[["NOIRFONCE","NF",80.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-ii7398-001","Envío estándar gratis en Península",["36.5"]]]},
 {"sku":"FJ4146-200","title":"Parachute Beige","group":"Unisex","colors":["#b69f83","#b6a48c","#d3c4ae"],"shops":[["NOIRFONCE","NF",63.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-fj4146-200","Envío estándar a Península: 3,90 €",["38.5"]]]},
 {"sku":"DO6701-236","title":"Cordura · Cream II / Black","group":"Hombre","colors":["#e9dfcc","#f0e9dc","#222222"],"shops":[["NOIRFONCE","NF",109.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-lo-07-do6701-236","Envío estándar gratis en Península",["38","38.5","39","40.5"]]]},
 {"sku":"IX5099-001","title":"SE SFF · Ghost / Football Grey","group":"Mujer","colors":["#d2d7e3","#bfc6d7","#ecedf2"],"shops":[["NOIRFONCE","NF",95.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-se-sff-w-ix5099-001","Envío estándar gratis en Península",["36","36.5"]]]},
 {"sku":"IV3416-006","title":"Tech Essential · Grey Fog / Platinum","group":"Hombre","colors":["#a6a8ac","#dfdcda","#d74144"],"shops":[["NOIRFONCE","NF",99.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-tech-ess-iv3416-006","Envío estándar gratis en Península",["38.5","40","45.5"]]]},
 {"sku":"IV3416-301","title":"Tech Essential · Tarp Green","group":"Hombre","colors":["#57654d"],"shops":[["NOIRFONCE","NF",105.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-tech-ess-iv3416-301","Envío estándar gratis en Península",["38.5","40","47.5"]]]},
 {"sku":"IV6822-399","title":"LX Icon · Green Apple","group":"Unisex","colors":["#659544"],"shops":[["Otrium","OT",96.99,"https://www.otrium.es/product/nike-air-force-1-07-lx-mens-shoes-green-apple-chlorophyll","Precio socio · Envío estándar 10 € · Gratis desde 150 €",["38.5","40.5","47"]],["AFEW STORE","AF",123.99,"https://en.afew-store.com/products/nike-air-force-1-07-lx-green-apple-green-apple-chlorophyll","Envío estándar a España: 8,99 €",["42","42.5","44.5"]],["NOIRFONCE","NF",116.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-lx-iv6822-399","Envío estándar gratis en Península",["45","47.5"]]]},
 {"sku":"FQ8714-004","title":"LV8 · Black Gum","group":"Hombre","colors":["#262524","#b88358"],"shops":[["NOIRFONCE","NF",71.99,"https://noirfonce.eu/es-es/products/nike-air-force-107-lv8-fq8714-004","Envío GLS a Península: 3,90 €",["38.5"]]]},
 {"sku":"FJ4146-114","title":"Blanco / Smokey Blue","group":"Hombre","colors":["#f3f2ec","#78909e"],"shops":[["Basketball Emotion","BE",107.99,"https://www.basketballemotion.com/es/comprar/zapatilla/nike/air-force-1-07-white-smokey-blue","Envío gratis a Península desde 60 € · Excluido de promociones",["45","46","47","47.5","49.5"]],["Ekinsport","EK",107.99,"https://www.ekinsport.com/es/air-force-1-07-white-smokey-blue-ni-fj4146-114","Envío estándar gratis para pedidos superiores a 60 €",["46","47"]]]},
 {"sku":"IU5604-300","title":"LV8 · Verde · Ante y malla","group":"Hombre","colors":["#687361","#d5d5c8"],"shops":[["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-verde-109133","Envío estándar gratis desde 85 €",["41","42","42.5","43","44","44.5","45","46"]]]},
 {"sku":"IU7592-078","title":"LV8 · Vast Grey / Gris claro","group":"Unisex","colors":["#c4c2bd","#e6e3dd"],"shops":[["AFEW STORE","AF",117.99,"https://en.afew-store.com/products/nike-air-force-1-07-lv8-vast-grey-sail","Envío estándar a España: 8,99 €",["44","44.5","46"]],["NOIRFONCE","NF",99.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lv8-iu7592-078","Envío estándar gratis en Península",["36.5","41"]],["SNIPES","SN",129.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-vastgrey-sail-air-force-1-07-lv8-gris-101436","Envío estándar gratis desde 85 €",["43","44"]]]},
 {"sku":"IQ0136-100","title":"Sail / Light Bone · Ante","group":"Mujer","colors":["#e8ddcb","#c5b7a4"],"shops":[["NOIRFONCE","NF",104.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-w-iq0136-100","Envío estándar gratis en Península",["36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44"]]]},
 {"sku":"IR1981-100","title":"White Croc · Blanco","group":"Hombre","colors":["#f2eee7"],"shops":[["NOIRFONCE","NF",89.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-white-croc-ir1981-100","Envío estándar gratis en Península",["45"]]]},
 {"sku":"IQ5228-100","title":"LV8 · Blanco / Plata metalizado","group":"Hombre","colors":["#f3f0e9","#b8b8ba"],"shops":[]},
 {"sku":"CJ9179-200","title":"WB · Flax / Marrón trigo","group":"Hombre","colors":["#b79057","#a57a49"],"shops":[["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-wb-zapatillas-hombre-OTZ4C77A/CJ9179-200","Envío estándar gratis · Excluido de promociones",["36","36.5","37.5","38.5","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5","50.5","51.5"]],["Basketball Emotion","BE",107.99,"https://www.basketballemotion.com/es/comprar/zapatilla/nike/air-force-1-07-wb-flax-wheat-gum-light-brown-black","Envío gratis a Península desde 60 € · Excluido de promociones",["40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5","50.5"]],["AFEW STORE","AF",101.99,"https://en.afew-store.com/products/nike-air-force-1-07-wb-flax-wheat-gumlight-brown-black","Envío estándar a España: 8,99 €",["42","42.5","43","44","44.5","45.5","47","47.5","48.5"]],["Ekinsport","EK",107.99,"https://www.ekinsport.com/es/air-force-1-07-wb-flax-wheat-gum-light-brown-black-ni-cj9179-200","Envío estándar gratis",["40","41","42","42.5","43","44","45","45.5","46","47.5","48.5","49.5","50.5"]]]},
 {"sku":"IO9803-200","title":"Realtree · Rattan / Seal Brown","group":"Hombre","colors":["#bda382","#594936"],"shops":[["NOIRFONCE","NF",119.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-io9803-200","Envío estándar gratis en Península",["41","42","43"]]]},
 {"sku":"IW2353-001","title":"LE · Family Reunion Air Soul","group":"Hombre","colors":["#2c2525","#883e3c"],"shops":[["NOIRFONCE","NF",115.99,"https://noirfonce.eu/es-es/products/nike-force-1-07-le-iw2353-001","Envío estándar gratis en Península",["40","41","42","42.5","43","44","44.5","45","45.5","46"]],["AFEW STORE","AF",117.99,"https://en.afew-store.com/products/nike-air-force-1-07-le-black-black-black-cinnamon","Envío estándar a España: 8,99 €",["43","44","44.5","45.5","46"]]]},
 {"sku":"HQ2037-100","title":"LV8 · Blanco / Azul Royal","group":"Hombre","colors":["#f3f2ec","#234282"],"shops":[["Ekinsport","EK",83.99,"https://www.ekinsport.com/es/air-force-1-07-lv8-white-deep-royal-blue-ni-hq2037-100","Envío estándar gratis en Península · No acumulable con códigos",["49.5"]],["Basketball Emotion","BE",83.99,"https://www.basketballemotion.com/es/comprar/zapatilla/nike/air-force-1-07-lv8-white-deep-royal-blue","Envío gratis a Península desde 60 €",["47.5","48.5","49.5"]]]},
 {"sku":"II7630-001","title":"LV8 · Antracita / Blanco / Naranja","group":"Mujer","colors":["#2c2d31","#eae7df","#c96b32"],"shops":[["NOIRFONCE","NF",80.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lv8-ii7630-001","Envío estándar gratis en Península",["36","36.5","38"]]]},
 {"sku":"IX7786-001","title":"LV8 · Iron Grey / Sail","group":"Hombre","colors":["#615d58","#ebe3d3"],"shops":[["AFEW STORE","AF",96.99,"https://en.afew-store.com/products/nike-air-force-1-07-lv8-iron-grey-sail","Envío estándar a España: 8,99 €",["42","44.5"]],["NOIRFONCE","NF",105.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lv8-ix7786-001","Envío estándar gratis en Península",["36.5","37.5","38","38.5","39","40.5","41","42.5","44","45"]]]},
 {"sku":"IQ0136-600","title":"Rust Pink / Particle Rose","group":"Mujer","colors":["#a96365","#d69c9b"],"shops":[["AFEW STORE","AF",89.99,"https://en.afew-store.com/products/nike-wmns-air-force-1-07-rust-pink-particle-rose","Envío estándar a España: 8,99 €",["37.5","38","38.5","39","40","40.5","41"]]]},
 {"sku":"IQ0136-200","title":"Cacao Wow / Soft Pearl / Team Green","group":"Mujer","colors":["#46392d","#e7e0d1","#295040"],"shops":[["AFEW STORE","AF",89.99,"https://en.afew-store.com/products/nike-wmns-air-force-1-07-cacao-wow-soft-pearl-team-green","Envío estándar a España: 8,99 €",["37.5","38","38.5","39","40","40.5","41"]]]},
 {"sku":"FJ4146-006","title":"Negro / Coconut Milk / Velvet Brown","group":"Hombre","colors":["#222022","#cfbf9f","#48362d"],"shops":[["AFEW STORE","AF",119.99,"https://en.afew-store.com/products/nike-air-force-1-07-black-coconut-milk-velvet-brown","Envío estándar a España: 8,99 €",["42","42.5","43","44","44.5","45","46","47","47.5","48.5"]],["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-zapatillas-hombre-n8juM1H2/FJ4146-006","Envío estándar gratis · Excluido de promociones",["36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]]]},
 {"sku":"IX0155-100","title":"SE · Blanco / Vast Grey / Plata","group":"Mujer","colors":["#f6f5f0","#c3c0bd"],"shops":[["AFEW STORE","AF",129.99,"https://en.afew-store.com/products/nike-wmns-air-force-1-07-se-white-vast-grey-metallic-silver","Envío estándar a España: 8,99 €",["36.5","37.5","38","38.5","39","40","40.5","41"]]]},
 {"sku":"IV3472-002","title":"LV8 · Negro / Antracita","group":"Hombre","colors":["#1b1b1b","#373636"],"shops":[["AFEW STORE","AF",119.99,"https://en.afew-store.com/products/nike-air-force-1-07-lv8-black-black-anthracite","Envío estándar a España: 8,99 €",["41","44","44.5","45","45.5","46","47","47.5"]]]},
 {"sku":"IV3472-001","title":"LV8 · Iron Grey","group":"Hombre","colors":["#656461","#424140"],"shops":[["AFEW STORE","AF",119.99,"https://en.afew-store.com/products/nike-air-force-1-07-lv8-iron-grey-iron-grey-dk-smoke-grey","Envío estándar a España: 8,99 €",["41","42","43","44","44.5"]]]},
 {"sku":"CJ9179-002","title":"WB · Wolf Grey / Negro","group":"Hombre","colors":["#989b9b","#222325"],"shops":[["Nike","NI",119.99,"https://www.nike.com/es/t/air-force-1-07-wb-zapatillas-hombre-OTZ4C77A/CJ9179-002","Envío estándar gratis · Excluido de promociones",["35.5","36","36.5","37.5","38","38.5","39","40","40.5","41","42","42.5","43","44","44.5","45","45.5","46","47","47.5","48.5","49.5"]],["NOIRFONCE","NF",63.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-wb-cj9179-002","Envío GLS a Península: 3,90 €",["38.5"]],["Zalando","ZA",95.99,"https://www.zalando.es/nike-sportswear-air-force-1-07-zapatillas-wolf-greyblack-ni115o00d-c11.html?size=42","Envío estándar gratis · Precio solo en tallas indicadas",["40.5","42","43"]],["AFEW STORE","AF",89.99,"https://en.afew-store.com/products/nike-air-force-1-07-wb-wolf-grey-wolf-grey-black","Envío estándar a España: 8,99 €",["40.5"]]]},
 {"sku":"IX7786-289","title":"LV8 · Cave Stone","group":"Hombre","colors":["#625850","#302e2c"],"shops":[["NOIRFONCE","NF",114.99,"https://noirfonce.eu/es-es/products/nike-air-force-1-07-lv8-ix7786-289","Envío estándar gratis en Península",["39","40.5","44"]]]},
 {"sku":"HJ4465-700","title":"LV8 · Buff Gold / Sail","group":"Hombre","colors":["#c5a664","#e9e3d3"],"shops":[["Zalando","ZA",89.99,"https://www.zalando.es/nike-sportswear-air-force-1-zapatillas-buff-goldsail-ni112o12k-b11.html?size=42","Envío estándar gratis · Vende Oxígeno Ibersport",["42"]]]},
 {"sku":"IX7798-276","title":"LV8 · Neutral Olive / Black","group":"Hombre","colors":["#6a694e","#262322","#795542"],"shops":[["SNIPES","SN",129.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-lv8-verde-105511","Envío estándar gratis desde 85 €",["40","40.5","41","42","42.5","43","44","44.5","45","46","47.5"]]]},
 {"sku":"IQ0134-100","title":"Blanco / Swoosh marrón oliva","group":"Mujer","colors":["#f5f4ed","#84734b"],"shops":[["SNIPES","SN",119.99,"https://www.snipes.com/es-es/p/nike-air-force-1-07-blanco-105326","Envío estándar gratis desde 85 €",["36.5","37.5","38","38.5","39","40","40.5","41"]]]},
 ...snipesEditions,
 ...models.map((m,i)=>({...m,group:'Hombre',colors:[['#efede1'],['#272725'],['#eceae0','#262528']][i],shops:[...m.shops,...shopAdditions[m.sku]]})),
 ...archiveModels.map(m=>({...m,shops:[...m.shops,...(m.sku==='CT2302-002'?[privateSportOffer]:[]),...(privaliaOfferBySku[m.sku]?[privaliaOfferBySku[m.sku]]:[])]})),
 ...privateSportEditions,
 ...privaliaEditions,
 {sku:'IV5732-100',title:'Blanco / Game Royal',group:'Hombre',colors:['#f6f5f0','#244aaa'],shops:[]}
].map(m=>{const extra=[m.sku==="IO4842-100"?["11teamsports","11",114.8,"https://11teamsports.es/p/nike-air-force-1-07-sneaker-women-io4842-100","Envío gratis en pedidos superiores a 75 €",["41"]]:null,footshopVerifiedDec28[m.sku],snipesDec22Offers[m.sku],footLockerDec15[m.sku],noirfonceVerifiedOffers[m.sku],sizeOfficialOffers[m.sku],null].filter(Boolean);return extra.length?({...m,shops:[...m.shops,...extra]}):m;}).filter(m=>!m.shops.some(o=>o[0]==='SNIPES')||currentShops(m).length>0).map(m=>({...m,shops:m.shops.filter(o=>o[0]!=='SNIPES')}));
if(document.currentScript?.hasAttribute('data-radar-catalog')){
 globalThis.FORMA07_RADAR_CATALOG=catalog.map(m=>({sku:m.sku,title:m.title,offers:currentShops(m).map(o=>[...o.slice(0,5),productSizes(o)||[]])}));
}else{
const offersInSize=(shops,wanted)=>wanted?shops.filter(offer=>productSizes(offer)?.includes(wanted)):shops;
const sortedSizes=values=>[...new Set(values)].sort((a,b)=>Number(a)-Number(b));
let includePersonal=false;
function quoteOffer(offer,sku){
 const [merchant,,price,,ship]=offer;
 const ctx=savingContext(merchant,ship);
 const operation=globalThis.FORMA07_SAVINGS?.bestOperation(merchant,sku,price,ctx,includePersonal);
 if(operation)return {offer,operation};
 const shipping=ctx.delivery(price),total=shipping.kind!=='unknown'?(Math.round(price*100)+Math.round(shipping.amount*100))/100:null;
 return {offer,operation:{merchant,price,merch:price,shipping,total,payNow:total,coupon:null,cash:null}};
}
function compareQuote(a,b){
 const x=a.operation,y=b.operation;
 if(x.total===null||y.total===null){
  if(x.total!==null)return -1;
  if(y.total!==null)return 1;
  return x.price-y.price||x.merchant.localeCompare(y.merchant);
 }
 return x.total-y.total||Number(x.shipping.kind==='minimum')-Number(y.shipping.kind==='minimum')||x.payNow-y.payNow||Number(Boolean(x.personal))-Number(Boolean(y.personal))||x.merchant.localeCompare(y.merchant);
}
function rankOffers(shops,sku){return shops.map(o=>quoteOffer(o,sku)).sort(compareQuote);}
function catalogueByPrice(term,group,wanted){
 return catalog.map((model,index)=>{
  const shops=offersInSize(currentShops(model),wanted), ranked=rankOffers(shops,model.sku);
  return {model,index,shops,ranked,winner:ranked[0]?.operation||null};
 }).filter(({model,shops})=>(!wanted||shops.length>0)&&(!group||model.group===group)&&term.split(/\s+/).every(t=>normalize(model.title+' '+model.sku+' '+model.group).includes(t)))
   .sort((a,b)=>a.winner&&b.winner?compareQuote({operation:a.winner},{operation:b.winner})||a.index-b.index:a.winner?-1:b.winner?1:a.index-b.index);
}
let comparison=-1;

const euro=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'});
const size=q('#size');
let active=0;
const safeURL=x=>{try {const u=new URL(x);return u.protocol==='https:'?u.href:'#';}catch{return '#';}};
function el(tag,txt,cls){const node=document.createElement(tag);if(txt)node.textContent=txt;if(cls)node.className=cls;return node;}
function photoLinks(m){
 const image=globalThis.FORMA07_ORIGINALS?.[m.sku];
 if(image?.gallery)return image;
 const match=m.shops.find(x=>x[0]==='Nike')||m.shops.find(x=>!x[5])||m.shops[0];
 return match?{gallery:match[3],source:match[0],member:/^(Privalia|Private Sport Shop)$/.test(match[0])}:null;
}
function externalPhoto(text,href,kind){
 const a=el('a',text,kind);a.href=safeURL(href);a.target='_blank';a.rel='noopener noreferrer';return a;
}
const photoHosts=new Set(['static.nike.com','www.nike.sa','asset.snipes.com','i1.t4s.cz','assets.footlocker.com','images.footlocker.com','media.veepee.com']);
function originalSource(value){
 try{
  const u=new URL(value);
  if(u.protocol!=='https:'||u.port||u.username||u.password)return '';
  const retailerCdn=u.hostname==='cdn.shopify.com'&&/^\/s\/files\/1\/(?:0933\/1060|2718\/4356)\/files\/[^/]+$/i.test(u.pathname);
  const ekinPhoto=u.hostname==='www.ekinsport.com'&&/^\/media\/catalog\/product\/N\/I\/NI_[A-Z0-9]{6}-\d{3}_[A-F0-9]+_\d+\.jpg$/i.test(u.pathname);
  const ekinFlax=["https://www.ekinsport.com/media/opti_image/webp/catalog/product/cache/2a6b0744b87cbe1990f7a65c1fd3659e/n/i/ni_cj9179-200_0.webp","https://www.ekinsport.com/media/opti_image/webp/catalog/product/cache/2a6b0744b87cbe1990f7a65c1fd3659e/n/i/ni_cj9179-200_1.webp","https://www.ekinsport.com/media/opti_image/webp/catalog/product/cache/2a6b0744b87cbe1990f7a65c1fd3659e/n/i/ni_cj9179-200_2.webp"].includes(u.href);
  const noirfonceCatalogPhoto=["https://noirfonce.eu/cdn/shop/products/nike-air-force-1-07-lx-coconut-milk-light-bone-lemon-wash-do9456-100.jpg?v=1783370301","https://noirfonce.eu/cdn/shop/files/nike-air-force-1-07-lx-w-star-blue-sail-gum-light-brown-dz2708-400.jpg?v=1712865249","https://noirfonce.eu/cdn/shop/files/nike-air-force-1-07-lx-w-oil-green-pale-ivory-terra-blush-sesame-fz3782-386.jpg?v=1703847620","https://noirfonce.eu/cdn/shop/products/nike-air-force-1-07-lx-mica-green-coconut-milk-photon-dust-dv7186-300.jpg?v=1682024009","https://noirfonce.eu/cdn/shop/files/Nike_Air_Force_1_07_LX_IM8062-368.jpg?v=1763376482","https://noirfonce.eu/cdn/shop/files/Nike_Air_Force_1_07_Lx_Vibram_IH1943-002.jpg?v=1784629370","https://noirfonce.eu/cdn/shop/products/nike-air-force-1-07-lv8-sail-malachitte-white-metallic-gold-dq7658-101.jpg?v=1720793819","https://noirfonce.eu/cdn/shop/files/b_1_fcb9a10f-5418-4df2-9fe6-c9e1e174b204.jpg?v=1780916656","https://noirfonce.eu/cdn/shop/files/Nike_Air_Force_1_07_Lv8_IR0951-002.jpg?v=1779102049","https://noirfonce.eu/cdn/shop/files/b_1_825833df-61d7-4c8f-9ef2-bc2e4f664ebb.jpg?v=1780916443","https://noirfonce.eu/cdn/shop/products/nike-air-force-1-07-fresh-black-black-black-dm0211-001.jpg?v=1666878502","https://noirfonce.eu/cdn/shop/files/e_fed6bb7f-b5ce-45b1-89fe-0a4091444d20.jpg?v=1783160405","https://noirfonce.eu/cdn/shop/files/e_1_a65b5655-6199-4568-8493-a375043a9bfd.jpg?v=1793177003","https://noirfonce.eu/cdn/shop/files/Nike_Zapatilla_Air_Force_1_Icon_Verde_1.jpg?v=1786626676","https://noirfonce.eu/cdn/shop/files/Nike_Air_Force_1_07_LV8_Black_Summit_White_-_Gum_Light_Brown_FQ8714-004.jpg?v=1726485746","https://noirfonce.eu/cdn/shop/files/b_1_aa621e7f-4fd2-42b8-833a-d597ae7133b3.jpg?v=1783159901","https://noirfonce.eu/cdn/shop/files/IQ0136-100_1.jpg?v=1789826154","https://noirfonce.eu/cdn/shop/files/Nike_Air_Force_1_07_IR1981-100.jpg?v=1778497972","https://noirfonce.eu/cdn/shop/files/Nike_Air_Force_1_07_LV8_IQ5228-100.jpg?v=1772019926"].includes(u.href);
  return u.href==="https://lookbook.otrium.com/product-visuals/uploads/2026/11/9eb0749f-7fd8-4ab3-a18c-88ed21443cd6.jpeg"||u.href==="https://lookbook.otrium.com/product-visuals/uploads/2026/11/437412e5-53d4-4b13-99e6-1ec97c6b8bd0.jpeg"||u.href==="https://www.basketballemotion.com/imagesarticulos/338022/750/sneakers-nike-air-force1-07-gris-0.jpg"||["https://cdn.shopify.com/s/files/1/0933/1060/products/nike-air-force-1-07-lt-smoke-grey-midnight-navy-summit-white-fd9748-001.jpg?v=1673611480","https://cdn.shopify.com/s/files/1/0933/1060/products/nike-air-force-1-07-se-sail-malachite-white-metallic-gold-dq7582-101.jpg?v=1783370361"].includes(u.href)||u.href==="https://cdn.shopify.com/s/files/1/0921/0911/1619/files/sz_689803_a.jpg?v=1792572717"||u.href==="https://unoporciento.es/37911-product_main_2x/nike-zapatillas-air-force-1-07-de-piel-blancas-y-negras-para-mujer.jpg"||u.href==="https://www.basketballemotion.com/imagesarticulos/270146/750/zapatilla-nike-air-force-1-07-next-nature-blanco-0.webp"||u.href==="https://www.basketballemotion.com/imagesarticulos/283060/750/zapatilla-nike-air-force-1-07-mujer-rojo-0.webp"||u.href==="https://www.basketballemotion.com/imagesarticulos/308196/750/zapatilla-nike-air-force-1-07-next-nature-mujer-blanco-0.webp"||photoHosts.has(u.hostname)||retailerCdn||ekinPhoto||ekinFlax||noirfonceCatalogPhoto?u.href:'';
 }catch{return '';}
}
// Preserve the original shoe photograph; frame the photographed subject, not its surrounding whitespace.
const photoFrames=new Map(Object.entries(globalThis.FORMA07_FRAMING||{}).map(([url,frame])=>[originalSource(url),frame]));
function setOriginalImage(img,src){
 const parent=img.parentElement, url=originalSource(src), framing=photoFrames.get(url);
 parent.classList.toggle('shoe-frame',Boolean(framing));
 if(framing){
  const [aspect,left,top,right,bottom]=framing;
  img.style.setProperty('--subject-width',String(1/(right-left)));
  img.style.setProperty('--subject-height',String(aspect/(bottom-top)));
  img.style.setProperty('--subject-x',`${-50*(left+right)}%`);
  img.style.setProperty('--subject-y',`${-50*(top+bottom)}%`);
 }else{
  for(const name of ['--subject-width','--subject-height','--subject-x','--subject-y'])img.style.removeProperty(name);
 }
 img.hidden=!url;
 parent.classList.toggle('original-image-missing',!url);
 if(url)img.src=url;else img.removeAttribute('src');
}
const stagePicture=q('#original-hero-picture');
stagePicture.addEventListener('error',()=>{
 stagePicture.hidden=true;
 stagePicture.parentElement.classList.add('original-image-missing');
});
function photoAlbum(m){
 const l=photoLinks(m);
 return [...new Set([l?.photo,...(l?.angles||[])].map(originalSource).filter(Boolean))];
}
function openHeroPhotos(m,i){
 const links=photoLinks(m), views=q('#stage-links'), angleLinks=q('#photo-angles');
 views.replaceChildren();angleLinks.replaceChildren();
 q('#stage-index').textContent=String(i+1).padStart(2,'0')+' / '+String(catalog.length).padStart(2,'0');
 const album=photoAlbum(m),label=q('#detail-text');
 const primary=album.length?externalPhoto('Abrir foto original ↗',album[0],'photo-primary'):null;
 if(primary)views.append(primary);
 if(links?.gallery&&!/(^|\.)snipes\.com$/i.test(new URL(links.gallery).hostname))views.append(externalPhoto('Galería en '+(links.gallerySource||links.source)+' ↗',links.gallery,'photo-secondary'));
 stagePicture.alt='Nike Air Force 1 ’07 · '+m.title+' · '+m.sku;
 function showAngle(n){
  setOriginalImage(stagePicture,album[n]);
  if(primary)primary.href=safeURL(album[n]);
  for(const [k,b] of [...angleLinks.children].entries())b.setAttribute('aria-pressed',String(k===n));
  const source=links?.anglesSource&&n>0?links.anglesSource:links?.source;
  label.textContent=album.length>1?'Foto '+(n+1)+' de '+album.length+' · '+source:album.length?'Foto original · '+source:'Foto no disponible';
 }
 album.forEach((src,n)=>{
  const button=el('button',null,'angle-link');button.type='button';button.setAttribute('aria-label','Ver foto '+(n+1)+' de '+m.sku);
  const img=el('img');img.alt='';img.loading='lazy';img.decoding='async';img.addEventListener('error',()=>img.hidden=true);
  button.append(img,el('span',String(n+1)));setOriginalImage(img,src);button.addEventListener('click',()=>showAngle(n));angleLinks.append(button);
 });
 angleLinks.hidden=album.length<2;showAngle(0);
}
const studioGrid=q('#models'),studioSearch=q('#studio-search'),studioMore=q('#studio-more');
const studioPreviewCount=6;
let studioExpanded=false;
function renderStudioChoices(){
 const term=normalize(studioSearch.value);
 const options=catalog.map((m,i)=>[m,i]).filter(([m])=>term.split(/\s+/).every(t=>normalize(m.title+' '+m.sku+' '+m.group).includes(t)));
 const indices=term||studioExpanded?options:options.slice(0,studioPreviewCount);
 studioGrid.replaceChildren();
 for(const [m,i] of indices){
  const button=el('button',null,'model');button.type='button';button.dataset.index=i;
  button.setAttribute('aria-pressed',String(i===active));button.setAttribute('aria-label','Ver '+m.title+', '+m.sku+' en el Estudio');
  const cover=el('span',null,'studio-thumb');const img=el('img');img.alt='';img.loading='lazy';img.decoding='async';img.addEventListener('error',()=>mutedPhoto(img));
  cover.append(img,el('span','Sin foto','real-image-fallback'));setOriginalImage(img,photoAlbum(m)[0]);
  const label=el('span',null,'studio-model-text');label.append(el('strong',m.title),el('code',m.sku));button.append(cover,label);studioGrid.append(button);
  button.addEventListener('click',()=>{
   selectModel(i);const preview=q('#visual');
   if(preview.getBoundingClientRect().top< -100||preview.getBoundingClientRect().top>window.innerHeight-180){
    preview.scrollIntoView({block:'start'});preview.focus({preventScroll:true});
   }
  });
 }
 q('#studio-count').textContent=options.length?indices.length+' de '+options.length+' diseños':'Ningún diseño coincide con la búsqueda.';
 studioMore.hidden=Boolean(term)||options.length<=studioPreviewCount;
 studioMore.textContent=studioExpanded?'Mostrar menos diseños':'Ver los '+catalog.length+' diseños';
 studioMore.setAttribute('aria-expanded',String(studioExpanded));
}
studioSearch.addEventListener('input',renderStudioChoices);
studioMore.addEventListener('click',()=>{
 studioExpanded=!studioExpanded;renderStudioChoices();
 if(studioExpanded)studioGrid.children[studioPreviewCount]?.focus({preventScroll:true});
});
const pricesPanel=q('#precios');
let comparisonOrigin=null;
const sizeMen=['35.5','36','36.5','37.5','38','38.5','39','40','40.5','41','42','42.5','43','44','44.5','45','45.5','46','47','47.5','48.5','49.5'];
const sizeWomen=sizeMen.filter(v=>Number(v)<=44.5);
function setSizes(){
 const current=size.value;
 size.replaceChildren(new Option('Sin seleccionar',''));
 const model=catalog[comparison], baseline=model.group==='Mujer'?sizeWomen:sizeMen;
 const sizes=sortedSizes([...baseline,...currentShops(model).flatMap(offer=>productSizes(offer)||[])]);
 sizes.forEach(v=>size.add(new Option(v.replace('.',','),v)));
 if(sizes.includes(current))size.value=current;
}

function comparisonUrl(index,wanted=''){
 const query=new URLSearchParams({sku:catalog[index].sku});
 if(wanted)query.set('talla',wanted);
 return '?'+query.toString()+'#precios';
}
function chooseComparison(index,move=false,origin=null,wanted){

 if(index<0||index>=catalog.length)return;
 comparison=index;
 pricesPanel.hidden=false;
 if(origin)comparisonOrigin=origin;
 const model=catalog[index], source=photoLinks(model);
 const img=q('#choice-image');
 img.alt='Nike Air Force 1 ’07 · '+model.title+' · '+model.sku;
 setOriginalImage(img,source?.photo);
 q('#price-group').textContent=model.group;
 setSizes();
 if(wanted!==undefined)size.value=[...size.options].some(o=>o.value===wanted)?wanted:'';
 renderOffers();
 if(move){
  const title=q('#price-title');title.focus({preventScroll:true});
  q('#precios').scrollIntoView({block:'start'});
 }
}
function returnToDesigns(){
 comparison=-1;pricesPanel.hidden=true;q('#offers').replaceChildren();
 const target=comparisonOrigin?.isConnected?comparisonOrigin:studioSearch;
 const hash=target.closest('#catalogo')?'#catalogo':'#estudio';
 history.replaceState(null,'',location.pathname+hash);
 target.focus({preventScroll:true});target.scrollIntoView({block:'center'});
 comparisonOrigin=null;
}
function mutedPhoto(img){img.hidden=true;img.parentElement.classList.add('original-image-missing');}
q('#choice-image').addEventListener('error',e=>mutedPhoto(e.currentTarget));
q('#change-design').addEventListener('click',returnToDesigns);
const studioDeal=q('.studio-deal-link');
studioDeal.addEventListener('click',event=>{
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();chooseComparison(active,true,event.currentTarget);history.replaceState(null,'',comparisonUrl(active,size.value));
});
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const search=q('#catalog-search'),gender=q('#catalog-group'),catalogSize=q('#catalog-size'),grid=q('#catalog-items');
const availableCatalogSizes=sortedSizes(catalog.flatMap(m=>currentShops(m).flatMap(offer=>productSizes(offer)||[])));
availableCatalogSizes.forEach(v=>catalogSize?.add(new Option(v.replace('.',','),v)));
function showCatalog(){
 const term=normalize(search.value), group=gender.value, wanted=catalogSize?.value||'';
 const shown=catalogueByPrice(term,group,wanted);
 q('#catalog-count').textContent=shown.length+' de '+catalog.length+' referencias'+(wanted?' · Talla EU '+wanted.replace('.',','):'');
 const empty=q('#catalog-empty');
 empty.textContent=wanted?'No hay ofertas con la talla EU '+wanted.replace('.',',')+' para estos filtros. Prueba otra talla o ajusta la búsqueda.':'No hay referencias para esa búsqueda. Prueba otro color o código.';
 empty.hidden=shown.length!==0;
 grid.replaceChildren();
 for(const {model:m,index:i,shops,ranked,winner} of shown){
  const li=el('li',null,'catalog-card');
  const content=el('div',null,'catalog-card-body'), label=el('p',null,'catalog-code');
  label.append(el('code',m.sku),el('span',m.group));content.append(label,el('h3',m.title));
  const cost=el('p',null,'catalog-cost');
  if(winner){
   if(winner.total===null)cost.append(el('span','Producto','catalog-price-prefix'),el('strong',euro.format(winner.price),'catalog-price-value'));
   else cost.append(el('span',winner.shipping.kind==='minimum'?'Desde':wanted?'Total': 'Desde','catalog-price-prefix'),el('strong',euro.format(winner.total),'catalog-price-value'),el('small',winner.shipping.kind==='minimum'?'Coste mínimo estimado':winner.cash?'Tras cashback · envío incluido':'Envío incluido','catalog-price-caption'));
  }else cost.append(el('span','Sin oferta vigente','catalog-price-empty'));
  content.append(cost);
  if(winner){
   const unknownAlternative=winner.total!==null&&ranked.some(x=>x.operation.total===null);
   const compact=globalThis.FORMA07_SAVINGS?.operationBadge(winner,unknownAlternative);
   if(compact)content.append(compact);
  }
  const anchor=el('a',shops.length>1?'Comparar precios':shops.length?'Ver precio consultado':'Ver referencia','catalog-link');anchor.href=comparisonUrl(i,wanted);
  anchor.setAttribute('aria-label',anchor.textContent+' de '+m.sku);
  anchor.addEventListener('click',event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();chooseComparison(i,true,event.currentTarget,wanted);history.replaceState(null,'',comparisonUrl(i,size.value));});
  const actions=el('div',null,'catalog-actions'), links=photoLinks(m);
  if(originalSource(links?.photo)){
   const cover=externalPhoto('',links.photo,'catalog-real-cover');
   cover.setAttribute('aria-label','Abrir foto original de '+m.sku+' en '+links.source);
   const img=el('img');img.alt='Nike Air Force 1 ’07 · '+m.title+' · '+m.sku;img.loading='lazy';img.decoding='async';
   const fallback=el('span','Abrir foto en '+links.source+' ↗︎','real-image-fallback');cover.append(img,fallback);
   img.addEventListener('error',()=>{img.hidden=true;cover.classList.add('original-image-missing');});
   setOriginalImage(img,links.photo);li.append(cover);
  }
  actions.append(anchor);content.append(actions);li.append(content);grid.append(li);

 }
}
search.addEventListener('input',showCatalog);gender.addEventListener('change',showCatalog);catalogSize?.addEventListener('change',showCatalog);

const visualMatches={"CW2288-111":"https://www.zalando.es/nike-sportswear-air-force-1-07-zapatillas-white-ni112n022-a11.html","CT2302-100":"https://www.zalando.es/nike-sportswear-air-force-1-zapatillas-whiteblack-ni112o0h3-a11.html"};
function renderVisualMatch(m,wanted){
 const box=q('#visual-offer');
 const url=!wanted&&visualMatches[m.sku];box.hidden=!url;
 const link=q('#visual-offer-link');
 if(url){link.href=safeURL(url);link.setAttribute('aria-label','Ver coincidencia visual de '+m.sku+' en Zalando (abre otra pestaña)');}
 else link.removeAttribute('href');
 const extra=q('#visual-savings');if(extra){extra.replaceChildren();if(url){const card=globalThis.FORMA07_SAVINGS?.offer('Zalando',null,null);if(card)extra.append(card);}}
}
function estimateDelivery(name,price){
 if(name==='size?'&&price===90)return ['Total con envío','Por confirmar en cesta'];
 const known={ 'Basketball Emotion':[price>=60?0:4.99,''], 'size?':[price>90?0:4,''], Unoporciento:[price>=49.99?0:3.95,''], Zalando:[0,''], '11teamsports':[0,''], Ekinsport:[0,''], 'AW LAB':[0,''], 'SNIPES':[price>=85?0:6.99,''], 'AFEW STORE':[8.99,''], Otrium:[price>=150?0:10,''], 'NOIRFONCE':[price>=80?0:3.90,''],
  'Foot Locker':[5.49,' sin FLX'], Footshop:[5.49,' mínimo'], Privalia:[3.95,' mínimo'] };
 const info=name==='Nike'?[price>=99?0:5,price>=99?'':' sin cuenta']:known[name];
 if(!info)return ['Total con envío',name==='Gorilla Outlet'?'Por confirmar en cesta':'Por confirmar'];
 const amount=euro.format((Math.round(price*100)+Math.round(info[0]*100))/100);
 return ['Total estimado'+info[1],info[1]===' mínimo'?'Desde '+amount:amount];
}
// Same delivery thresholds as the displayed comparison; calculate again after a coupon.
function savingsDelivery(name,price,ship){
 if(!Number.isFinite(price)||price<0||/stock en tienda f[ií]sica/i.test(ship||''))return {kind:'unknown',amount:null};
 const mins={'Footshop':5.49,'Privalia':3.95};
 if(Object.prototype.hasOwnProperty.call(mins,name))return {kind:'minimum',amount:mins[name]};
 if(/(?:env[ií]o|portes)[^·]{0,40}(?:por confirmar|no confirmado|pendiente|sin confirmar)|stock en tienda f[ií]sica/i.test(ship||''))return {kind:'unknown',amount:null};
 if(name==='11teamsports'&&price<75||name==='Ekinsport'&&price<=60)return {kind:'unknown',amount:null};
 if(name==='size?'&&price===90)return {kind:'unknown',amount:null};
 const exact={'Basketball Emotion':price>=60?0:4.99,'size?':price>90?0:4,'Unoporciento':price>=49.99?0:3.95,'Zalando':0,'11teamsports':0,'Ekinsport':0,'AW LAB':0,'AFEW STORE':price>=250?0:price>=140?5.99:8.99,'Otrium':price>=150?0:10,'NOIRFONCE':price>=80?0:3.90,'Nike':price>=99?0:5,'Foot Locker':5.49};
 if(Object.prototype.hasOwnProperty.call(exact,name))return {kind:'exact',amount:exact[name]};
 return {kind:'unknown',amount:null};
}
function savingContext(name,ship){
 return {delivery:subtotal=>savingsDelivery(name,subtotal,ship),fullPrice:false,online:!/stock en tienda f[ií]sica/i.test(ship||'')};
}
function offerMetric(label,value,cls){
 const node=el('div',null,'offer-metric '+cls);
 node.append(el('small',label),el('strong',value));return node;
}
function offerSizes(available,wanted=""){
 const row=el('div',null,'offer-sizes');
 if(!available?.length){
  row.classList.add('offer-sizes-unknown');
  row.append(el('strong','Tallas EU sin comprobar'),el('span',wanted?'Confirma la '+wanted.replace('.',',')+' en la tienda.':'Consulta la disponibilidad en la tienda.'));
  return row;
 }
 row.append(el('strong','Tallas EU disponibles al consultar'));
 const chips=el('ul',null,'offer-size-chips');chips.setAttribute('aria-label','Tallas EU disponibles al consultar');
 [...new Set(available)].sort((a,b)=>Number(a)-Number(b)).forEach(talla=>{
  const selected=talla===wanted,chip=el('li',talla.replace('.',','),'offer-size-chip');
  if(selected){chip.classList.add('offer-size-selected');chip.setAttribute('aria-label','Talla '+talla.replace('.',',')+', tu selección');}
  chips.append(chip);
 });
 row.append(chips);return row;
}
function renderOffers(){
 if(comparison<0)return;
 const m=catalog[comparison],wanted=size.value,shops=currentShops(m);renderVisualMatch(m,wanted);q('#price-title').textContent=m.title;q('#price-sku').textContent=m.sku;
 const list=q('#offers');list.replaceChildren();
 const ranked=rankOffers(offersInSize(shops,wanted),m.sku);
 const hasUnknown=ranked.some(x=>x.operation.total===null);
 q('#price-note').textContent=(wanted?'Talla EU '+wanted.replace('.',',')+' · ':'')+(ranked.length?ranked.length+' ofertas, de menor a mayor coste estimado (portes mínimos cuando se conocen; cashback condicionado).'+(hasUnknown?' Los portes pendientes quedan al final.':''):'Sin ofertas vigentes para esta talla o referencia.');
 if(!ranked.length&&shops.length)list.append(el('li','No hay un precio consultado para esta talla. Prueba otra talla.','price-note'));
 ranked.forEach(({offer,operation:op},index)=>{
  const [name,initials,price,url,ship]=offer;
  const until=offer.slice(6).find(x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}T/.test(x));
  const availability=productSizes(offer);
  const li=el('li',null,'offer'),merchant=el('div',null,'merchant'),icon=el('span',initials);icon.setAttribute('aria-hidden','true');merchant.append(icon,el('span',name));
  const link=el('a',wanted?'Ver talla':'Ver en tienda');link.href=safeURL(url);link.target='_blank';link.rel='noopener noreferrer';
  link.setAttribute('aria-label',(wanted?'Comprobar talla '+wanted.replace('.',',')+' en ':'Ver en ')+name+' (abre otra pestaña)');
  const store=el('div',null,'offer-store');store.append(merchant);
  if(index===0&&ranked.length>1&&op.total!==null){
   li.classList.add('offer-lowest');store.append(el('span',ranked.some(x=>x.operation.shipping.kind==='minimum')?'Menor coste mínimo estimado':hasUnknown?'Menor coste calculable':'Menor coste estimado','offer-rank'));
  }
  if(/Precio socio/i.test(ship||''))store.append(el('small','Precio socio · requiere cuenta','offer-condition'));
  if(until)store.append(el('small','Campaña hasta el '+new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'short',timeZone:'Europe/Madrid'}).format(new Date(until)),'offer-condition'));
  const stageCash=globalThis.FORMA07_SAVINGS?.operationStages(name,m.sku,price,savingContext(name,ship),includePersonal)?.cash?.cash||op.cash;
  if(stageCash){
   const cashbackLink=el('a','Activar cashback en '+stageCash.item.brand+' ↗','offer-direct');cashbackLink.href=safeURL(stageCash.item.href);cashbackLink.target='_blank';cashbackLink.rel='noopener noreferrer';store.append(cashbackLink,el('small','Si quieres el cashback, entra en la tienda desde el portal activado; el enlace directo no garantiza su seguimiento.','offer-condition'));
  }
  const metrics=el('div',null,'offer-metrics');
  const shipLabel=op.shipping.kind==='exact'?op.shipping.amount===0?'Gratis':euro.format(op.shipping.amount):op.shipping.kind==='minimum'?'Desde '+euro.format(op.shipping.amount)+' · confirma en cesta':'Por confirmar en cesta';
  const panel=globalThis.FORMA07_SAVINGS?.operationPanel(name,m.sku,price,savingContext(name,ship),includePersonal);
  li.append(store);
  if(!panel){
   metrics.append(offerMetric('Producto',euro.format(price),'offer-product'),offerMetric('Envío',shipLabel,'offer-delivery'),offerMetric('Total con envío',op.total===null?'Por confirmar':(op.shipping.kind==='minimum'?'Desde ':'')+euro.format(op.total),'offer-total'));
   li.append(metrics);
  }else li.classList.add('has-savings-hero');
  li.append(link);
  if(panel)li.append(panel);
  li.append(offerSizes(availability,wanted));
  list.append(li);
 });
}
function selectModel(i){
 active=i;
 studioDeal.href=comparisonUrl(i);
 const m=catalog[i];
 studioGrid.querySelectorAll('button[data-index]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.index)===i)));
 q('#hero-sku').textContent=m.sku;
 q('#stage-color').textContent=m.title;
 const offers=rankOffers(currentShops(m),m.sku), best=offers[0]?.operation;
 q('#stage-price').textContent=best?(best.total===null?euro.format(best.price):'Desde '+euro.format(best.total)):'Sin oferta';
 q('#stage-price-note').textContent=best?best.merchant+' · '+(best.total===null?'Envío por confirmar':best.shipping.kind==='minimum'?'Envío desde '+euro.format(best.shipping.amount)+' · confirma en cesta':best.cash?'Tras cashback, envío incluido':'Envío incluido'):'Sin precio consultado vigente';
 openHeroPhotos(m,i);
}
const personalToggles=[q('#catalog-personal'),q('#compare-personal')].filter(Boolean);
personalToggles.forEach(control=>control.addEventListener('change',()=>{
 includePersonal=control.checked;
 personalToggles.forEach(x=>x.checked=includePersonal);
 showCatalog();renderOffers();selectModel(active);
}));
size.addEventListener('change',()=>{
 renderOffers();
 if(comparison>=0&&location.hash==='#precios')history.replaceState(null,'',comparisonUrl(comparison,size.value));
});
renderStudioChoices();selectModel(0);showCatalog();
function openPriceHash(){
 if(location.hash!=='#precios'||!pricesPanel.hidden)return;
 const query=new URLSearchParams(location.search);
 const sku=(query.get('sku')||'').trim().toUpperCase();
 const index=catalog.findIndex(model=>model.sku===sku);
 const wanted=(query.get('talla')||'').trim().replace(',','.');
 if(index>=0){selectModel(index);chooseComparison(index,true,null,wanted);}
 else chooseComparison(active,true);
}
window.addEventListener('hashchange',openPriceHash);openPriceHash();


}
