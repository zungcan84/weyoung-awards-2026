// Floating white tool chrome, matching the user's Hero Render UI.
// The controller tree remains in ui.js so saved projects keep their schema.
const paths={
 move:'<path d="M5 9 2 12l3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>',
 material:'<circle cx="13.5" cy="6.5" r="1.2"/><circle cx="17.5" cy="10.5" r="1.2"/><circle cx="8.5" cy="7.5" r="1.2"/><circle cx="6.5" cy="12.5" r="1.2"/><path d="M12 2a10 10 0 0 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A5.6 5.6 0 0 0 22 9.8C22 5.5 17.5 2 12 2z"/>',
 light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 camera:'<path d="M21 20H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2z"/><circle cx="12" cy="13" r="4"/>',
 layers:'<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 export:'<path d="M12 15V3m-5 5 5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>',
 animation:'<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
 pause:'<path d="M9 5v14M15 5v14"/>',play:'<path d="m8 4 12 8-12 8z" fill="currentColor" stroke="none"/>',
 next:'<path d="m9 6 6 6-6 6"/>',previous:'<path d="m15 6-6 6 6 6"/>',
 controls:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5" fill="white"/><circle cx="15" cy="17" r="2.5" fill="white"/>',
};
function icon(name){return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name]}</svg>`;}

export function createEditorChrome({gui,folders,state,canvas,renderer,actions,resize,initiallyOpen=true,notes={}}) {
 const $=id=>document.getElementById(id);
 const panel=$('gui-panel'),tab=$('mode-tab'),layers=$('layers-list');
 const config={
  move:{title:'Di chuyển',note:'Chỉnh vị trí, tỉ lệ và xoay từng cụm. Nhấp đúp vào vật để đưa camera lại gần.',folders:[folders.objects]},
  material:{title:'Chất liệu & màu',note:'Toàn bộ kính dùng chung một vật liệu, kể cả kính trên logo.',folders:[folders.materials,folders.liquid]},
  light:{title:'Ánh sáng & môi trường',note:'Điều chỉnh đèn, phản xạ môi trường, nền và sàn.',folders:[folders.light,folders.general]},
  camera:{title:'Camera',note:'Kéo để xoay · Shift + kéo để dời · Cuộn để zoom.',folders:[folders.camera]},
  animation:{title:'Chuyển động & năng lượng',note:'Điều chỉnh dòng chảy, năng lượng và tốc độ toàn cảnh.',folders:[folders.playback]},
  files:{title:'Lưu & xuất',note:'Xuất PNG khung cảnh. Lưu JSON để mở lại toàn bộ thông số.',folders:[folders.files]},
  layers:{title:'Layer',note:'Bật / tắt từng cụm trong cảnh và ảnh xuất.',folders:[]},
 };
 for(const key in notes)if(config[key])config[key].note=notes[key];   // per-page wording (pa-index: wheel scrolls the page, Ctrl + wheel zooms)
 let mode='move',open=innerWidth>700&&initiallyOpen;
 const buttons=new Map();
 function makeButton(parent,id,label,symbol,extra='') {
  const b=document.createElement('button');b.id=id;b.className=`round-button ${extra}`;
  b.setAttribute('aria-label',label);b.innerHTML=icon(symbol)+`<span class="button-tip" aria-hidden="true">${label}</span>`;
  $(parent).appendChild(b);return b;
 }
 const settings=[['move','Di chuyển','move'],['material','Chất liệu & màu','material'],['light','Ánh sáng & môi trường','light']];
 for(const [key,title,symbol] of settings){const b=makeButton('mode-switch',`mode-${key}`,title,symbol);b.dataset.mode=key;b.onclick=()=>select(key);buttons.set(key,b);}
 for(const [parent,key,title,symbol,extra] of [
  ['dock-top-right','files','Lưu & xuất','export','export'],
  ['dock-bottom-left','layers','Layer','layers',''],
  ['dock-bottom-right','animation','Chuyển động & năng lượng','animation',''],
  ['dock-bottom-right','camera','Camera','camera',''],
 ]){const b=makeButton(parent,`mode-${key}`,title,symbol,extra);b.dataset.mode=key;b.onclick=()=>{if(mode===key&&open)collapse();else select(key);};buttons.set(key,b);}
 const play=makeButton('dock-bottom-center','play-button','Tạm dừng chuyển động','pause','play');
 play.onclick=()=>{state.running=!state.running;gui.controllersRecursive().forEach(c=>c.updateDisplay());sync();};
 $('collapse-panel').innerHTML=icon('next');$('collapse-panel').onclick=collapse;
 $('show-gui').innerHTML=icon('controls');$('show-gui').onclick=()=>hide(false);
 tab.onclick=()=>select(mode);
 $('save-settings').onclick=actions.save;$('reset-settings').onclick=()=>{actions.reset();refresh();};
 // This is a visibility view onto existing controllers, never a second state tree.
 const layerInputs=[];
 for(const child of folders.objects.folders) {
  const controller=child.controllers.find(c=>c.property==='visible');if(!controller)continue;
  const label=document.createElement('label'),input=document.createElement('input'),name=document.createElement('span');
  input.type='checkbox';input.checked=controller.getValue();input.setAttribute('aria-label',child._title);
  name.textContent=child._title.replace(/^\d+ · /,'');
  input.onchange=()=>controller.setValue(input.checked);
  label.append(input,name);layers.appendChild(label);layerInputs.push([input,controller]);
 }
 // Make names in the panel read naturally without changing saved-folder identifiers.
 for(const folder of gui.foldersRecursive())if(folder!==gui&&folder.$title){const label=folder._title.replace(/^\d+ · /,'');folder.$title.textContent=label;folder.$title.setAttribute('aria-label',label);}
 function refresh() {
  const active=config[mode];
  panel.dataset.mode=mode;$('panel-title').textContent=active.title;$('panel-note').textContent=active.note;
  for(const folder of gui.folders)folder.domElement.hidden=!active.folders.includes(folder);
  $('gui').hidden=mode==='layers';layers.hidden=mode!=='layers';
  $('panel-actions').hidden=mode==='files';
  panel.hidden=!open;tab.hidden=open;tab.innerHTML=icon('previous')+`<span>${active.title}</span>`;
  for(const [key,b] of buttons){b.setAttribute('aria-pressed',String(mode===key));b.setAttribute('aria-expanded',String(mode===key&&open));b.setAttribute('aria-controls','gui-panel');}
  document.body.classList.toggle('panel-open',open);
  layerInputs.forEach(([input,c])=>input.checked=c.getValue());sync();
 }
 function select(next) {mode=next;open=true;gui.open();config[mode].folders.forEach(f=>f.open());refresh();panel.scrollTop=0;}
 function collapse() {open=false;refresh();tab.focus({preventScroll:true});}
 function hide(hidden) {document.body.classList.toggle('gui-hidden',hidden);$('show-gui').hidden=!hidden;resize();sync();}
 function sync() {
  const symbol=state.running?'pause':'play',label=state.running?'Tạm dừng chuyển động':'Tiếp tục chuyển động';
  if(play.dataset.symbol!==symbol){play.dataset.symbol=symbol;play.innerHTML=icon(symbol)+`<span class="button-tip" aria-hidden="true">${label}</span>`;play.setAttribute('aria-label',label);play.setAttribute('aria-pressed',String(!state.running));}
  const w=Math.round(canvas.clientWidth*renderer.getPixelRatio()),h=Math.round(canvas.clientHeight*renderer.getPixelRatio());
  $('frame-label').textContent=`${w} × ${h}  ·  PREVIEW`;
 }
 gui.onChange(()=>{layerInputs.forEach(([input,c])=>input.checked=c.getValue());sync();});
 const observer=new ResizeObserver(sync);observer.observe(canvas);
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&open)collapse();});
 if(open)select('move');else refresh();
 return {select,collapse,hide,refresh,sync,get mode(){return mode},get open(){return open}};
}
