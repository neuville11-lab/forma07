/* Normalize the photographed subject without changing the original file, URL, color or aspect ratio. */
(() => {
 'use strict';
 const selectors='.original-hero-media>img,.studio-thumb>img,.angle-link>img,.catalog-real-cover>img,.choice-picture>img';
 const absolute=value=>{try{return new URL(value,location.href).href}catch{return ''}};
 const known=new Map(Object.entries(globalThis.FORMA07_FRAMING||{}).map(([url,bounds])=>[absolute(url),bounds]));
 const allowed=new Set();
 const measured=new Map(), queued=[], observed=new WeakMap();
 let running=0;
 const set=(img,bounds)=>{
  const parent=img.parentElement;
  if(!parent||!bounds)return;
  const [aspect,left,top,right,bottom]=bounds;
  if(!(aspect>0&&right>left&&bottom>top))return;
  img.style.setProperty('--subject-width',1/(right-left));
  img.style.setProperty('--subject-height',aspect/(bottom-top));
  img.style.setProperty('--subject-x',(-50*(left+right))+'%');
  img.style.setProperty('--subject-y',(-50*(top+bottom))+'%');
  parent.classList.add('shoe-frame');
 };
 const median=values=>{values.sort((a,b)=>a-b);return values[Math.floor(values.length/2)]};
 function analyze(image){
  const aspect=image.naturalWidth/image.naturalHeight, whole=[aspect,0,0,1,1];
  if(!Number.isFinite(aspect)||aspect<=0)return null;
  const factor=Math.min(1,320/Math.max(image.naturalWidth,image.naturalHeight));
  const w=Math.max(1,Math.round(image.naturalWidth*factor)),h=Math.max(1,Math.round(image.naturalHeight*factor));
  if(w<12||h<12)return whole;
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const context=canvas.getContext('2d',{willReadFrequently:true});
  if(!context)return whole;
  context.drawImage(image,0,0,w,h);
  const a=context.getImageData(0,0,w,h).data;
  const corners=[];
  for(const [x0,y0] of [[0,0],[w-5,0],[0,h-5],[w-5,h-5]])for(let y=y0;y<y0+5;y++)for(let x=x0;x<x0+5;x++){
   const i=(y*w+x)*4;corners.push([a[i],a[i+1],a[i+2],a[i+3]]);
  }
  const bg=[0,1,2,3].map(k=>median(corners.map(c=>c[k])));
  const transparent=bg[3]<100;
  const maxdiff=(v,z)=>Math.max(...v.slice(0,3).map((x,k)=>Math.abs(x-z[k])));
  // Do not crop lifestyle scenes or backgrounds that are not approximately uniform.
  if(!transparent&&corners.filter(c=>maxdiff(c,bg)>20).length>corners.length*.15)return whole;
  let rowBG=Array(h).fill(bg);
  if(!transparent){
   const edge=Math.max(2,Math.round(w*.022)), rows=[];
   for(let y=0;y<h;y++){
    const l=[0,1,2].map(c=>median(Array.from({length:edge},(_,x)=>a[(y*w+x)*4+c])));
    const r=[0,1,2].map(c=>median(Array.from({length:edge},(_,x)=>a[(y*w+w-1-x)*4+c])));
    const avg=l.map((v,k)=>(v+r[k])/2);
    if(maxdiff(l,r)<8&&maxdiff(avg,bg)<20)rows.push([y,avg]);
   }
   if(rows.length>h*.6){
    let j=0;
    for(let y=0;y<h;y++){
     while(j+1<rows.length&&rows[j+1][0]<y)j++;
     const before=rows[j],after=rows[Math.min(j+1,rows.length-1)];
     const t=after[0]===before[0]?0:Math.min(1,Math.max(0,(y-before[0])/(after[0]-before[0])));
     rowBG[y]=before[1].map((v,k)=>v*(1-t)+after[1][k]*t);
    }
   }
  }
  const active=new Uint8Array(w*h),colCounts=new Uint32Array(w),rowCounts=new Uint32Array(h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=(y*w+x)*4,b=rowBG[y];
   const diff=Math.max(Math.abs(a[i]-b[0]),Math.abs(a[i+1]-b[1]),Math.abs(a[i+2]-b[2]));
   if(a[i+3]>10&&(transparent||diff>3.5)){active[y*w+x]=1;colCounts[x]++;rowCounts[y]++}
  }
  let left=w,right=-1,top=h,bottom=-1,n=0;
  // Remove isolated background pixels without excluding the low-contrast edge of a white shoe.
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   if(active[y*w+x]&&rowCounts[y]>=2&&colCounts[x]>=2){
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);n++;
   }
  }
  if(n<w*h*.008||right-left<w*.18||bottom-top<h*.15||(right-left)/Math.max(1,bottom-top)>3.5)return whole;
  const padding=.035;
  return [aspect,Math.max(0,left/w-padding),Math.max(0,top/h-padding),Math.min(1,(right+1)/w+padding),Math.min(1,(bottom+1)/h+padding)];
 }
 function drain(){
  while(running<2&&queued.length){
   const {url,resolve}=queued.shift();
   if(!allowed.has(url)||/snipes/i.test(url)){resolve(null);continue}
   running++;
   const probe=new Image();probe.crossOrigin='anonymous';probe.decoding='async';
   let settled=false;
   const finish=frame=>{if(settled)return;settled=true;clearTimeout(timer);running--;resolve(frame);probe.onload=probe.onerror=null;drain()};
   const timer=setTimeout(()=>finish(null),9000);
   probe.onload=()=>{try{finish(analyze(probe))}catch{finish(null)}};
   probe.onerror=()=>finish(null);
   probe.src=url;
  }
 }
 function lookup(url){
  if(known.has(url))return Promise.resolve(known.get(url));
  if(!allowed.has(url)||/snipes/i.test(url))return Promise.resolve(null);
  if(!measured.has(url))measured.set(url,new Promise(resolve=>{queued.push({url,resolve});drain()}));
  return measured.get(url);
 }
 const io=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   io.unobserve(entry.target);
   const img=entry.target,url=absolute(img.getAttribute('src'));
   if(!url||!allowed.has(url)||known.has(url)||/snipes/i.test(url)||!img.naturalWidth)continue;
   lookup(url).then(frame=>{if(frame&&img.isConnected&&absolute(img.getAttribute('src'))===url&&!img.hidden)set(img,frame)});
  }
 },{rootMargin:'100px'}):null;
 function register(img){
  const url=absolute(img.getAttribute('src'));
  if(!url||img.hidden||observed.get(img)===url)return;
  observed.set(img,url);
  if(known.has(url)){set(img,known.get(url));return}
  if(!io||!allowed.has(url)||/snipes/i.test(url))return;
  const ready=()=>{if(img.isConnected&&absolute(img.getAttribute('src'))===url&&img.naturalWidth&&!img.hidden){io.unobserve(img);io.observe(img)}};
  if(img.complete)ready();else img.addEventListener('load',ready,{once:true});
 }
 function scan(node){if(node.nodeType!==1)return;if(node.matches(selectors))register(node);node.querySelectorAll(selectors).forEach(register)}
 document.addEventListener('DOMContentLoaded',()=>{
  try{
   const originals=globalThis.FORMA07_ORIGINALS||{};
   // The existing catalogue determines which designs currently have offers. Do not interrogate retired shops.
   if(typeof catalog!=='undefined'&&typeof currentShops==='function'){
    for(const model of catalog)if(currentShops(model).length){
     const record=originals[model.sku];if(!record)continue;
     for(const value of [record.photo,...(record.angles||[])]){
      const url=absolute(value);if(value&&url.startsWith('https://')&&!/snipes/i.test(url))allowed.add(url);
     }
    }
   }
  }catch{ /* No new probes if the current catalogue cannot be read. */ }
  scan(document.documentElement);
  new MutationObserver(records=>{for(const r of records){if(r.type==='attributes'){if(r.target.matches(selectors))register(r.target)}else r.addedNodes.forEach(scan)}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
 });
})();