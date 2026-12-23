const vm=require('vm'),fs=require('fs'),assert=require('assert'); const files=Object.fromEntries(['modelo/modelo.js','model-article-link.js'].map(x=>[x,fs.readFileSync(x,'utf8')])); const studio=fs.readFileSync('studio-v16.js','utf8'),photo=fs.readFileSync('original-photos.js','utf8');
const runs=[];
function element(){return {hidden:false,textContent:'',children:[],style:{},setAttribute(n,v){this[n]=v},append(...a){this.children.push(...a)},addEventListener(n,v){this.events??={};this.events[n]=v}}}
function create(sku){
 const elements=new Map(),d={title:'',head:element(),currentScript:{hasAttribute:s=>s==='data-radar-catalog'},getElementById(id){if(!elements.has(id))elements.set(id,element());return elements.get(id)},querySelector:s=>element(),createElement:()=>element()};
 const c=vm.createContext({document:d,URL,URLSearchParams,location:{search:'?sku='+sku,origin:'https://force07.es',pathname:'/modelo/'},console});
 vm.runInContext(photo,c);vm.runInContext(studio,c);vm.runInContext(files['modelo/modelo.js'],c);
 return {c,d,elements};
}
const base=create('CW2288-111');const models=base.c.FORMA07_RADAR_CATALOG;
assert(models.length>0);
let shown=0,photos=0;const leads=new Set();
for(const m of models){
 const {d,elements,c}=create(m.sku);
 assert.equal(elements.get('model-ref').textContent,'Ref. '+m.sku);
 assert.equal(elements.get('model-title').textContent,m.title);
 assert.equal(elements.get('model-article').hidden,false);
 assert.equal(elements.get('model-compare').href,'../?sku='+m.sku+'#precios');
 const prices=m.offers.map(o=>o[2]).filter(p=>Number.isFinite(p)&&p>0);
 const expected=prices.length?'Desde '+new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(Math.min(...prices)):'Consultar disponibilidad';
 assert.equal(elements.get('model-compare').textContent,expected+' →');
 assert(d.title.includes(m.sku));if(!m.offers.some(o=>o[0]==='SNIPES'))assert(!/snipes\.com/i.test(elements.get('photo-source')?.href||''));
 assert(elements.get('model-lead').textContent.length>40);
 assert(elements.get('model-style').textContent.length>45);
 leads.add(elements.get('model-lead').textContent);
 if(c.FORMA07_ORIGINALS[m.sku]?.photo){assert.equal(elements.get('model-photo').src,c.FORMA07_ORIGINALS[m.sku].photo);photos++}
 shown++;
}
assert(create('ZZZZ-999').elements.get('model-not-found').hidden===false);
assert(leads.size>models.length*.8);
function fakeCard(sku,photo){
 const card={children:[],classes:[],classList:{add(x){card.classes.push(x)}},querySelector(sel){return sel==='.catalog-code code'?{textContent:sku}:sel==='.model-article-link'?card.children.find(c=>c.className==='model-article-link'):sel==='.catalog-real-cover'&&photo?{after(link){card.children.push(link)}}:null},prepend(a){card.children.unshift(a)}};return card;
} 
let cards=[fakeCard('CW2288-111',true),fakeCard('ZZZZ-999',false)];let trigger;
const grid={querySelectorAll:()=>cards};
const d={querySelector:()=>grid,createElement:()=>element()};
const c=vm.createContext({document:d,URLSearchParams,MutationObserver:class{constructor(a){trigger=a}observe(){}}});
vm.runInContext(files['model-article-link.js'],c);
assert.equal(cards[0].children.length,1);assert.equal(cards[0].children[0].href,'./modelo/?sku=CW2288-111');assert.equal(cards[1].children.length,1);
trigger();assert.equal(cards[0].children.length,1);
cards=[fakeCard('AA1111-100',true)];trigger();assert.equal(cards[0].children[0].href,'./modelo/?sku=AA1111-100');
console.log(JSON.stringify({tested:shown,exactPhotos:photos,distinctLeads:leads.size,linkTests:'ok'}))