"use strict";
(()=>{
 const $=id=>document.getElementById(id);
 const normalized=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const href=s=>{try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password?u.href:'';}catch{return '';}};
 const text=(id,s)=>{$(id).textContent=s;};
 const show=(id,v)=>{$(id).hidden=!v;};
 const query=new URLSearchParams(location.search);
 const sku=(query.get('sku')||'').trim().toUpperCase();
 const items=globalThis.FORMA07_RADAR_CATALOG||[];
 const m=items.find(x=>x.sku===sku);
 if(!m){show('model-not-found',true);return;}
 // The public catalogue is the source of truth; a new reference gets an article as soon as it appears there.
 const raw=typeof catalog!=='undefined'?catalog.find(x=>x.sku===sku):null;
 const exactPhoto=globalThis.FORMA07_ORIGINALS?.[sku];
 const title=m.title;
 const n=normalized(title);
 const palette=title.split('/').map(x=>x.trim()).filter(Boolean);
 const listedEdition=(title.match(/(?:^|\b)(Next Nature|Tech Essential|LX Icon|LX Vibram|SE Shagreen|SE Velvet|SE Premium\+|SE SFF|LV8 Sport|LV8 Denim|LV8 EMB|Fresh|Edge|Premium|LV8|SE|LX|WB|ESS|LE)(?=\s|·|$)/i)||[])[1];
 const classic={
  'CW2288-111':['El blanco integral es la firma más reconocible de las AF1. Sin cambios de color que compitan por atención, destacan las proporciones, las costuras y el Swoosh del modelo.','Con vaqueros de color medio y camiseta blanca se mantiene limpio el conjunto. Con pantalón negro o azul marino, el contraste convierte la zapatilla en el punto luminoso.'],
  'CW2288-001':['El negro uniforme da protagonismo a la propia forma en lugar de la combinación cromática. Es una opción de apariencia más sobria que la triple blanca.','Prueba vaquero oscuro, pantalón cargo antracita o un conjunto monocromo. Un detalle blanco en la parte superior puede equilibrar el negro de la zapatilla.'],
  'CT2302-100':['Blanco y negro hacen que el contraste sea el centro del diseño. Es una manera clara de cambiar el aspecto de la Air Force sin abandonar su estética clásica.','Funciona especialmente bien con vaquero azul, pantalón negro o ropa blanca y negra que recoja el contraste.'],
  'CT2302-002':['El negro y el blanco invierten el protagonismo del contraste clásico. La combinación oscura y clara resalta la lectura gráfica del diseño.','Escoge un pantalón negro recto y una camiseta blanca, o deja que el detalle blanco dialogue con una chaqueta clara.'],
  'DD8959-100':['Este diseño blanco integral apuesta por una paleta sin contraste de color. La forma y los detalles de panel son los protagonistas.','Con denim azul claro, vestidos de corte sencillo o pantalones rectos crema se consigue una estética luminosa.'],
  'DD8959-001':['El negro total conserva una estética monocroma y discreta. La referencia destaca por el color uniforme, no por una mezcla llamativa.','Pantalones negros y una parte superior gris crean continuidad; un abrigo claro aporta contraste sin cargar el conjunto.'],
  'DD8959-103':['La combinación de blanco y negro organiza el diseño en dos tonos netos. El contraste aporta carácter sin complicar la combinación con ropa.','Vaqueros rectos, pantalón negro o prendas en tonos neutros permiten repetir la gama de color sin saturarla.']
 };
 const traits=[
  [/pony hair/,'Textura como protagonista','La denominación Pony Hair pone el foco en el acabado de aspecto piloso. Observa en la fotografía la textura y el contraste con los paneles y la suela; no deducimos su composición exacta del nombre.','Para que el acabado sobresalga, acompáñalo de prendas lisas: punto, algodón o denim sin estampados grandes.'],
  [/leopard|cow print|realtree|leaf camo|camo/,'El lenguaje del estampado','La referencia se distingue por el motivo que da nombre a esta versión. En lugar de competir con otro estampado, merece la pena dejar que la imagen de la zapatilla sea el centro del conjunto.','Combínala con pantalones y prendas lisas. Los tonos tierra, negros o crema suelen dialogar especialmente bien con este tipo de motivo.'],
  [/pana|corduroy/,'Pana y color','La ficha identifica la pana como detalle de diseño. Su relieve visual aporta una lectura diferente frente a acabados lisos. La composición exacta depende de la ficha del fabricante.','El contraste con prendas de algodón liso y denim recto permite apreciar la textura. Evita mezclar demasiados relieves en el mismo conjunto.'],
  [/ante y malla/,'Contraste de acabados','En el nombre del diseño figuran ante y malla. La mezcla de superficies es una de sus claves visuales; comprueba el detalle de cada panel en la ficha original.','Un pantalón técnico o denim sencillo y una parte superior neutra ayudan a destacar la diferencia de acabados.'],
  [/ante|suede/,'El detalle del ante','La referencia del catálogo se identifica por el detalle de ante: su apariencia mate cambia la lectura de la paleta. Confirma su composición y cuidados en la ficha de esta referencia.','Con pantalón de sarga o denim de lavado suave se puede mantener un conjunto discreto sin ocultar el acabado.'],
  [/denim/,'Inspiración vaquera','Denim es la palabra que identifica esta versión. El diseño traslada el lenguaje visual del tejido vaquero a la zapatilla; la composición exacta requiere consultar la ficha.','Combínala con prendas lisas o escoge un denim de diferente tono, de forma que la zapatilla no desaparezca visualmente en el conjunto.'],
  [/shagreen|croc/,'Relieve y textura','La denominación de esta referencia destaca un acabado texturizado. La fotografía original permite apreciar mejor su relieve que una imagen pequeña de catálogo.','Escoge prendas de textura visual sencilla; el acabado de la zapatilla recibe más atención con un pantalón liso.'],
  [/velvet/,'Un acabado con personalidad','Velvet identifica el acabado visual de esta variante. Comprueba en la ficha el material preciso y sus indicaciones de cuidado.','El color y la textura ya aportan suficiente detalle: combina con prendas lisas en tonos sobrios para que se vean bien.'],
  [/metallic|metalizado|reflect silver|plata|oro|dorado|tachuela/,'Detalles que llaman la atención','Los detalles metálicos o de contraste indicados en el nombre introducen un punto de luz en la paleta. La foto permite ver dónde se concentran los acabados; no implican por sí mismos propiedades reflectantes certificadas.','Una base de prendas neutras deja que los detalles capten la mirada. Puedes repetir el tono metálico en un pequeño accesorio sin sobrecargar el conjunto.'],
  [/cordura/,'Una lectura técnica','La denominación Cordura es el rasgo distintivo que figura en la referencia. Consulta la composición y las instrucciones específicas de la tienda antes de atribuir prestaciones al material.','Pantalón cargo, chaqueta sencilla y colores lisos permiten aprovechar su estética de inspiración técnica.'],
  [/vibram/,'Una edición diferenciada','La denominación LX Vibram distingue esta versión en el catálogo. Comprueba la construcción y la suela en la fotografía de origen y las prestaciones en la ficha exacta.','Prueba una composición urbana sencilla, con ropa de silueta recta y tonos que acompañen la zapatilla sin competir con sus detalles.'],
  [/fresh/,'La lectura Fresh','Fresh distingue esta variante dentro de la familia. Su paleta y acabado se aprecian en la fotografía; las diferencias de material respecto de otras AF1 deben confirmarse en la ficha exacta.','Un conjunto monocromo permite ver el acabado y las proporciones de esta versión sin añadir contraste innecesario.'],
  [/next nature/,'La edición Next Nature','Esta referencia pertenece a la denominación Next Nature. Sus materiales y el porcentaje específico de contenido reciclado deben comprobarse en la ficha exacta de Nike o de la tienda.','Si buscas un conjunto versátil, deja que la combinación cromática de esta edición destaque con denim o prendas lisas en un tono complementario.'],
  [/valentine|family reunion|florette/,'Una identidad propia','La denominación especial diferencia esta edición dentro del catálogo. La fotografía original es la mejor guía para reconocer sus detalles gráficos concretos.','Combínala con prendas lisas y repite como mucho uno de los colores de su diseño en un accesorio.'],
  [/piel premium/,'El acabado elegido','El catálogo identifica la piel premium como detalle de esta referencia. Conviene contrastar composición y cuidados en su ficha original.','Prendas de líneas sencillas dejan que el acabado sea el punto de interés.'],
  [/tejido/,'El tejido como detalle','El nombre de esta referencia destaca su tejido. La fotografía original permite apreciar qué zonas presentan un acabado diferente; verifica los materiales exactos en la ficha.','Combínalo con prendas lisas y de color neutro para mantener visible la diferencia de superficies.']
 ];
 const matched=traits.find(t=>t[0].test(n));
 const specs={
  'CW2288-111':['Nike indica amortiguación Air, mediasuela de espuma, puntera ventilada y suela de goma con dibujo de giro de baloncesto.','https://www.nike.com/es/t/air-force-1-07-zapatillas-hombre-n8juM1H2/CW2288-111'],
  'CW2288-001':['La ficha de Nike describe amortiguación Air, cuello acolchado, espuma en la mediasuela y suela de goma con punto de giro.','https://www.nike.com/es/t/air-force-1-07-zapatillas-hombre-n8juM1H2/CW2288-001'],
  'CT2302-100':['Nike especifica refuerzos de piel cosidos, sistema Air, cuello bajo acolchado, mediasuela de espuma y perforaciones en la puntera.','https://www.nike.com/es/t/air-force-1-07-zapatillas-n8juM1H2/CT2302-100'],
  'DD8959-100':['Para esta versión, Nike señala piel suave con costuras, amortiguación Air, mediasuela de espuma y suela de goma.','https://www.nike.com/es/t/air-force-1-07-zapatillas-HDhFXL/DD8959-100'],
  'IV6028-100':['Nike identifica un diseño que combina cuero y tela, con suela de goma de inspiración baloncesto.','https://www.nike.com/es/t/air-force-1-07-lv8-zapatillas-CcXoUHU9/IV6028-100'],
  'IV3472-002':['Nike destaca la ventilación de la puntera perforada y una suela de goma con el dibujo de giro característico.','https://www.nike.com/es/t/air-force-1-07-lv8-zapatillas-hombre-yzCadBK2/IV3472-002'],
  'IW7885-200':['La página de Nike indica parte superior de lona, perforaciones delante y una suela de goma con diseño propio del baloncesto.','https://www.nike.com/es/t/air-force-1-07-lv8-zapatillas-hombre-81aAwDSp/IW7885-200']
 };
 const neutral=/blanco|white|negro|black|sail|phantom|ivory|grey|gray|gris|cream|crema|bone|platinum|pumice|linen/.test(n);
 const earth=/marr[oó]n|brown|khaki|beige|cacao|hemp|sesame|tan|flax|trigo|olive|rattan|twine|stone|sand|safari|orewood|malt|mocha/.test(n);
 const red=/red|pink|rosa|burdeos|burgundy|grape|violeta|purple|coral|rose/.test(n);
 const blue=/blue|azul|royal|navy|ghost/.test(n);
 const green=/green|verde|fir|malachite|chlorophyll|cactus|olive|glass/.test(n);
 const styleIdeas=[];
 if(earth)styleIdeas.push('Una base en crema, vaquero medio o arena recoge bien el carácter de los tonos tierra.');
 if(red)styleIdeas.push('Una prenda superior gris, blanca o azul marino hace que los tonos rosados, rojos o violáceos destaquen.');
 if(blue)styleIdeas.push('El vaquero de distinto lavado o el pantalón beige permiten dar espacio a los tonos azulados.');
 if(green)styleIdeas.push('Las prendas crema, negras o de denim oscuro pueden acompañar las notas verdes sin igualarlas exactamente.');
 if(neutral&&!styleIdeas.length)styleIdeas.push('Un pantalón recto azul, negro o crema mantiene el conjunto sencillo y deja que las diferencias de tono destaquen.');
 if(!styleIdeas.length)styleIdeas.push('Escoge ropa lisa que recoja un solo tono de la zapatilla. Deja el resto del conjunto en una gama neutra para no competir con el diseño.');
 const uniqueColor=palette.length>1?'La paleta reúne '+palette.join(', ')+'. En la foto se distingue cómo se reparten esos tonos: conviene mirarla de perfil y fijarse en los paneles, el Swoosh y la línea de la suela.':'La identidad de esta referencia se concentra en «'+title+'». La fotografía completa permite apreciar mejor las proporciones y los detalles del diseño.';
 const lead=classic[sku]?.[0]||'Una interpretación de la Air Force 1 ’07 que gira en torno a '+title+'. '+(matched?'Su principal interés visual está en la denominación y los acabados de esta edición.':palette.length>1?'La combinación de tonos es su rasgo distintivo.':'Su identidad cromática y los detalles visibles le dan carácter propio.');
 text('model-title',title);
 document.title='Nike Air Force 1 ’07 · '+title+' ('+sku+') | Force07';
 document.querySelector('meta[name=description]').content='Guía de diseño Nike Air Force 1 ’07 '+title+', referencia '+sku+'. Fotografía original, detalles e ideas para combinarla.';
 const canonical=document.createElement('link');canonical.rel='canonical';canonical.href=location.origin+location.pathname+'?'+new URLSearchParams({sku}).toString();document.head.append(canonical);
 text('model-lead',lead);
 text('model-ref','Ref. '+sku);
 if(raw?.group){text('model-group',raw.group);show('model-group',true);}
 if(listedEdition){text('model-edition',listedEdition);show('model-edition',true);}
 text('detail-heading',matched?.[1]||'El carácter del diseño');
 text('model-visual',classic[sku]?'Una clave para identificarla: '+title+' · '+sku+'.':uniqueColor);
 const editionNote=listedEdition&&!matched?'La denominación '+listedEdition+' identifica esta edición en el catálogo. Consulta la ficha original para conocer las diferencias de construcción, materiales o ajuste.':'El nombre y la asociación con la referencia '+sku+' identifican esta variante. Comprueba la ficha original para conocer la composición y las características técnicas.';
 text('model-detail',matched?.[2]||editionNote);
 if(specs[sku]){text('spec-text',specs[sku][0]);$('spec-source').href=specs[sku][1];show('verified-specs',true);}
 text('model-style',classic[sku]?.[1]||[matched?.[3],...styleIdeas].filter(Boolean).join(' '));
 const swatches=Array.isArray(raw?.colors)?raw.colors.filter(c=>/^#[0-9a-f]{6}$/i.test(c)):[]; 
 if(swatches.length){for(const color of swatches){const c=document.createElement('span');c.style.backgroundColor=color;c.title=color;$('model-colors').append(c);}show('model-colors',true);}
 const photo=href(exactPhoto?.photo);
 const gallery=href(exactPhoto?.gallery);
 const excludedSource=gallery&&/(^|\.)snipes\.com$/i.test(new URL(gallery).hostname)&&!m.offers.some(o=>o[0]==='SNIPES');
 const permittedGallery=excludedSource?'':gallery;
 const original=permittedGallery||href(m.offers.find(o=>o[0]==='Nike')?.[3])||href(m.offers[0]?.[3]);
 if(original){$('photo-source').href=original;show('photo-source',true);}
 text('photo-credit',exactPhoto?.source?'Fotografía original · '+exactPhoto.source:'Fotografía original del catálogo');
 if(photo){
  const img=$('model-photo');img.alt='Nike Air Force 1 ’07 '+title+' · '+sku;
  img.addEventListener('error',()=>{show('model-photo',false);show('photo-unavailable',true);},{once:true});
  img.src=photo;show('model-photo',true);
 }else show('photo-unavailable',true);
 const count=new Set(m.offers.map(o=>o[0])).size;
 const prices=m.offers.map(o=>o[2]).filter(p=>Number.isFinite(p)&&p>0);
 const min=prices.length?Math.min(...prices):null;
 const priceLabel=min===null?'Consultar disponibilidad':'Desde '+new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(min);
 text('model-stock',min!==null?'Precio del producto, sin envío. Consulta '+count+(count===1?' tienda':' tiendas')+' en el comparador y confirma tu talla.':'Ahora mismo no hay precios vigentes publicados para esta referencia. Puedes volver a consultar su disponibilidad en el comparador.');
 const compare=$('model-compare');
 compare.href='../?'+new URLSearchParams({sku}).toString()+'#precios';
 compare.textContent=priceLabel+' →';
 compare.setAttribute('aria-label',priceLabel+'. Ver precios y tallas de '+title+' ('+sku+').');
 show('model-article',true);
})();