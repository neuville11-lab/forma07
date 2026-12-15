(() => {
 const dialog=document.querySelector('#orbit-dialog'), trigger=document.querySelector('#open-orbit'), slot=document.querySelector('#orbit-slot'), status=document.querySelector('#orbit-status');
 if(!dialog||!trigger||!slot||!status)return;
 const angles=[...dialog.querySelectorAll('[data-orbit]')], defaultOrbit='-28deg 69deg 105%';
 const engineURL='https://cdn.jsdelivr.net/npm/@google/model-viewer@4.1.0/dist/model-viewer.min.js';
 const meshURL='https://cdn.jsdelivr.net/npm/meshoptimizer@0.22.0/meshopt_decoder.js';
 let model=null, timer=0, generation=0, engine;
 const configure=()=>engine ||= import(engineURL).then(()=>{customElements.get('model-viewer').meshoptDecoderLocation=meshURL;}).catch(err=>{engine=null;throw err;});
 const disable=flag=>angles.forEach(button=>button.disabled=flag);
 const updateStatus=value=>{status.textContent=value;status.hidden=!value;};
 trigger.addEventListener('click',async ()=>{
  if(dialog.open)return;
  dialog.showModal();
  const ticket=++generation, current=()=>ticket===generation&&dialog.open;
  disable(true);updateStatus('Cargando el modelo 3D…');
  const failed=()=>{if(current()){disable(true);updateStatus('No se pudo cargar el 3D. Puedes volver al Estudio y ver las imágenes.');}};
  timer=setTimeout(()=>{if(current())updateStatus('El modelo está tardando en cargar. Puedes cerrar el visor o esperar.');},15000);
  try{
   await configure();
   if(!current())return;
   model=document.createElement('model-viewer');
   for(const [key,value] of Object.entries({src:'air-force-1.glb',alt:'Modelo tridimensional orientativo de una Nike Air Force 1 baja','camera-controls':'','camera-orbit':defaultOrbit,'min-camera-orbit':'auto 0deg 60%','max-camera-orbit':'auto 180deg 140%',orientation:'0deg 0deg 180deg','interaction-prompt':'none','touch-action':'none',exposure:'0.8','shadow-intensity':'0','loading':'eager'})) model.setAttribute(key,value);
   model.addEventListener('load',()=>{if(current()){clearTimeout(timer);updateStatus('');disable(false);}},{once:true});
   model.addEventListener('error',()=>{clearTimeout(timer);failed();},{once:true});
   slot.prepend(model);
  }catch{clearTimeout(timer);failed();}
 });
 angles.forEach(button=>button.addEventListener('click',()=>{
  if(!model||button.disabled)return;
  const camera=model.getCameraOrbit(), theta=camera.theta*180/Math.PI, phi=camera.phi*180/Math.PI, a=button.dataset.orbit;
  model.cameraOrbit=a==='reset'?defaultOrbit:a==='top'?`${theta}deg 5deg ${camera.radius}m`:a==='sole'?`${theta}deg 175deg ${camera.radius}m`:`${theta+(a==='left'?-45:45)}deg ${phi}deg ${camera.radius}m`;
 }));
 document.querySelector('#close-orbit').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});
 dialog.addEventListener('close',()=>{generation++;clearTimeout(timer);model?.remove();model=null;disable(true);updateStatus('');trigger.focus({preventScroll:true});});
})();
