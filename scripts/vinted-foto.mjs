import {execFile} from "node:child_process";
import {promisify} from "node:util";
import {mkdtemp,writeFile,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
const exec=promisify(execFile);
const skuRe=/\b(?:[A-Z]{2}\d{4}|\d{6})\s*[-–—]\s*\d{3}\b/gi;
export function labelCodes(text){
 return new Set((text.match(skuRe)??[]).map(s=>s.replace(/\s/g,"").replace(/[–—]/g,"-").toUpperCase()));
}
export function photoUrls(raw){
 const array=Array.isArray(raw?.images)?raw.images:[];
 const host=/^(?:(?:images?\d*|www)\.)?(?:vinted\.(?:es|fr|com|net|be|de|it|pt|nl|pl|co\.uk)|vinted-static\.com)$/i;
 const urls=[...new Set(array.map(x=>typeof x==="string"?x:x?.full_size_url??x?.url??x?.image_url).flatMap(value=>{
  let u;try{u=new URL(value);}catch{return [];}
  return u.protocol==="https:"&&!u.port&&!u.username&&!u.password&&host.test(u.hostname)?[u.href]:[];
 }))];
 return [...new Set([urls.at(-1),urls.at(-2),urls[1],urls[0],urls.at(-3)].filter(Boolean))].slice(0,4);
}
async function scan(url){
 let dir;
 try{
  const response=await fetch(url,{redirect:"error",signal:AbortSignal.timeout(3800),headers:{Accept:"image/jpeg,image/png,image/webp"}});
  if(!response.ok||!/^image\/(?:jpeg|png|webp)(?:;|$)/i.test(response.headers.get("content-type")||"")||!response.body)return new Set();
  const chunks=[];let total=0;const reader=response.body.getReader();
  while(true){const {value,done}=await reader.read();if(done)break;total+=value.length;if(total>4500000){await reader.cancel();return new Set();}chunks.push(value);}
  dir=await mkdtemp(join(tmpdir(),"force07-ocr-"));
  const file=join(dir,"input");await writeFile(file,Buffer.concat(chunks));
  const {stdout}=await exec("tesseract",[file,"stdout","-l","eng","--psm","11"],{timeout:3200,maxBuffer:64000,env:{...process.env,COMPSAPI_KEY:"",OMP_THREAD_LIMIT:"1"}});
  return labelCodes(stdout);
 }catch{return new Set();}
 finally{if(dir)await rm(dir,{recursive:true,force:true});}
}
export async function inspectPhotos(rows,max=18){
 const picks=rows.filter(x=>photoUrls(x.raw).length).slice(0,max),found=new Map();
 let i=0;
 await Promise.all(Array.from({length:5},async()=>{while(i<picks.length){
  const row=picks[i++],codes=new Set();
  for(const u of photoUrls(row.raw)){for(const code of await scan(u))codes.add(code);if(codes.size)break;}
  if(codes.size)found.set(row.url,codes);
 }}));
 return found;
}
