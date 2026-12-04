import * as T from 'three';
import {GUI} from 'three/addons/libs/lil-gui.module.min.js';
import {state as defaultState} from './state.js';
import {materials as defaultMaterials} from './materials.js';
import {lighting as defaultLighting} from './appearance.js';
import {createEditorChrome} from './editor-chrome.js';
import {mergeSettings,completeOptionalSettings} from './settings.js';

// isActive(): shortcuts + double-click only act while it returns true (pa-index: only while the KV editor is on).
// onHide(hidden): replaces the built-in "hide GUI" (pa-index: leaves the KV editor). Both optional — the standalone app is unchanged.
export function setupUI({canvas,world,cameras,logo,lab,resize,render,state:activeState,materials:activeMaterials,lighting:activeLighting,isActive=()=>true,onHide}) {
  const state=activeState||defaultState,M=activeMaterials||defaultMaterials,lighting=activeLighting||defaultLighting;
  const {scene,renderer,key,hemisphere,floor,grid}=world;
  const metadata=lab.metadata||{},sceneId=metadata.id||'weyoung-lab';
  const gui=new GUI({container:document.getElementById('gui'),title:'WEYOUNG / SCENE CONTROLS',width:310});
  const controllers=new Map();
  function add(folder,object,prop,name,min,max,step) {
    const c=folder.add(object,prop,min,max,step).name(name);
    controllers.set(`${folder._title}/${prop}`,c);
    return c;
  }
  function folder(name,parent=gui) {return parent.addFolder(name).close();}
  function color(parent,object,property,label) {
    const proxy={[property]:'#'+object[property].getHexString()};
    return parent.addColor(proxy,property).name(label).onChange(v=>object[property].set(v));
  }
  let toastTimer;
  function toast(text) {const node=document.getElementById('toast');node.textContent=text;node.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove('show'),2600);}
  let chrome;
  function hideGUI(hidden) {if(onHide)onHide(hidden);else chrome?.hide(hidden);}
  function download(blob,filename) {const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}

  const playback=folder('01 · Chuyển động');playback.open();
  add(playback,state,'running','Tự chạy');
  add(playback,state,'speed','Tốc độ toàn cảnh',0,3,.05);
  add(playback,state,'energy','Năng lượng',0,1,.01);
  if(lab.conveyors)add(playback,state,'conveyorSpeed','Băng chuyền (m/s)',0,1.5,.01);
  add(playback,state,'flowSpeed','Dòng chảy trong ống',0,3,.05);
  add(playback,state,'moleculeSpeed','Tốc độ phân tử',0,3,.05);
  for(const [property,label,min,max,step] of metadata.extraControls||[])add(playback,state,property,label,min,max,step);
  playback.add({pulse:()=>state.pulse=1},'pulse').name('Phát xung năng lượng');

  const general=folder('02 · Cảnh & render');
  // metadata.customBackground (pa-index): trang tự dựng control nền (màu đơn / gradient) qua extendUI → bỏ "Màu nền" mặc định
  if(!metadata.customBackground)color(general,scene,'background','Màu nền').onChange(v=>{scene.background.set(v);scene.fog.color.set(v);});
  if(world.hasGround){
    color(general,floor.material,'color','Màu sàn');
    add(general,floor,'visible','Hiện sàn');add(general,grid,'visible','Lưới tọa độ');
    add(general,floor.material,'roughness','Độ nhám sàn',0,1,.01);
    add(general,floor.material,'metalness','Ánh kim sàn',0,1,.01);
  }
  add(general,renderer,'toneMappingExposure','Phơi sáng',.1,2,.01);
  const renderOptions={tone:'ACES',pixelRatio:Math.min(devicePixelRatio,1.7)};
  general.add(renderOptions,'tone',['ACES','Neutral','Linear']).name('Tone mapping').onChange(v=>{
    renderer.toneMapping={ACES:T.ACESFilmicToneMapping,Neutral:T.NeutralToneMapping,Linear:T.LinearToneMapping}[v];
  });
  add(general,renderOptions,'pixelRatio','Độ phân giải preview',.5,2,.1).onChange(v=>{renderer.setPixelRatio(v);resize();});
  add(general,scene.fog,'near','Sương bắt đầu',10,100,1);
  add(general,scene.fog,'far','Sương kết thúc',110,250,1);

  const light=folder('03 · Ánh sáng');
  add(light,scene,'environmentIntensity','Cường độ môi trường',0,4,.05);
  const lightOptions={rotation:lighting.environmentRotation,azimuth:lighting.sunAzimuth,elevation:lighting.sunElevation};
  add(light,lightOptions,'rotation','Xoay môi trường (°)',-180,180,1).onChange(v=>scene.environmentRotation.y=T.MathUtils.degToRad(v));
  add(light,key,'intensity','Đèn chính',0,20,.1);color(light,key,'color','Màu đèn chính');
  function sunPosition(){const a=T.MathUtils.degToRad(lightOptions.azimuth),e=T.MathUtils.degToRad(lightOptions.elevation);key.position.set(20*Math.cos(e)*Math.sin(a),20*Math.sin(e),20*Math.cos(e)*Math.cos(a));}
  add(light,lightOptions,'azimuth','Hướng đèn (°)',-180,180,1).onChange(sunPosition);
  add(light,lightOptions,'elevation','Độ cao đèn (°)',5,90,1).onChange(sunPosition);
  add(light,hemisphere,'intensity','Ánh sáng bao quanh',0,5,.05);
  color(light,hemisphere,'color','Màu trời');color(light,hemisphere,'groundColor','Màu hắt từ sàn');
  add(light,key,'castShadow','Bóng đổ').onChange(()=>scene.traverse(o=>{if(o.material)o.material.needsUpdate=true;}));
  add(light,key.shadow,'normalBias','Chống lỗi bóng',0,.15,.001);

  const materialFolders=folder('04 · Vật liệu');
  function material(name,material) {
    const f=folder(name,materialFolders);
    color(f,material,'color','Màu vật liệu');
    for(const [prop,label,max] of [['roughness','Độ nhám',1],['metalness','Ánh kim',1],['transmission','Truyền sáng',1],['thickness','Độ dày quang học',4],['ior','Chiết suất IOR',2.333],['envMapIntensity','Phản xạ môi trường',8],['clearcoat','Lớp phủ bóng',1],['clearcoatRoughness','Nhám lớp phủ',1]]) {
      if(typeof material[prop]==='number')add(f,material,prop,label,prop==='ior'?1:0,max,.01).onChange(()=>material.needsUpdate=true);
    }
    if(material.isMeshPhysicalMaterial)add(f,material,'opacity','Độ đục',.1,1,.01).onChange(v=>{material.transparent=v<1;material.needsUpdate=true;});
    return f;
  }
  material('Kính · dùng chung toàn cảnh',M.glass);
  material('Chrome / kim loại',M.chrome);material('Xanh lá',M.green);material('Xanh tím',M.blue);
  material('Thân máy / đế trắng',M.white);material('Kim loại tối',M.dark);
  if(lab.conveyors){material('Chuỗi phân tử',M.dna);material('Đất trồng',M.soil);}
  color(materialFolders,M.glow,'color','Màu đèn báo');
  if(metadata.opticalControls){
    const optical=folder('Logo · xuyên sáng & phát quang',materialFolders);
    for(const [property,label,min,max,step] of metadata.opticalControls)add(optical,state,property,label,min,max,step);
    for(const [property,label] of metadata.opticalColors||[])optical.addColor(state,property).name(label);
  }

  const liquid=folder('05 · Chất lỏng & bọt khí');
  color(liquid,logo.uniforms.uTop,'value','Màu mặt nước');
  color(liquid,logo.uniforms.uMid,'value','Màu giữa');
  color(liquid,logo.uniforms.uBottom,'value','Màu đáy');
  add(liquid,state,'liquidLevel','Mực chất lỏng',...(metadata.liquidRange||[.15,3.3]),.01);
  add(liquid,state,'waveAmplitude','Biên độ sóng',0,.25,.005);
  add(liquid,state,'waveSpeed','Tốc độ sóng',0,3,.05);
  add(liquid,state,'liquidFresnel','Phản sáng viền',0,1,.01);
  add(liquid,state,'liquidFoam','Viền bọt mặt nước',0,1,.01);
  add(liquid,state,'bubbleCount','Số bọt khí',0,metadata.maxBubbles||150,1);
  add(liquid,state,'bubbleSize','Kích thước bọt',.2,3,.05);
  add(liquid,state,'bubbleSpeed','Tốc độ bọt',0,3,.05);

  const cameraFolder=folder('06 · Camera');
  const cameraOptions={view:'Toàn cảnh'};
  const views=metadata.views||{'Toàn cảnh':'overview','Logo':'core','Băng chuyền trái':'conveyor','Băng chuyền phải':'rightConveyor','Phân tử':'molecules','Cây':'botanical','Bình phản ứng':'reactor'};
  cameraFolder.add(cameraOptions,'view',Object.keys(views)).name('Góc nhìn nhanh').onChange(v=>cameras.view(views[v]));
  add(cameraFolder,cameras.camera,'fov','Góc nhìn FOV',15,75,.1).onChange(()=>cameras.camera.updateProjectionMatrix());
  const position=folder('Vị trí camera',cameraFolder),target=folder('Điểm nhìn',cameraFolder);
  for(const axis of ['x','y','z']) {
    add(position,cameras.camera.position,axis,axis.toUpperCase(),axis==='y'&&world.hasGround?.3:-45,45,.05).listen().onChange(()=>cameras.cancelTransition());
    add(target,cameras.controls.target,axis,axis.toUpperCase(),-15,15,.05).listen().onChange(()=>cameras.cancelTransition());
  }
  add(cameraFolder,cameras.controls,'autoRotate','Tự xoay camera');
  add(cameraFolder,cameras.controls,'autoRotateSpeed','Tốc độ xoay',-3,3,.05);
  cameraFolder.add({reset:()=>cameras.view('overview')},'reset').name('Về toàn cảnh');

  const objects=folder('07 · Bố cục từng cụm');
  function objectFolder(object,name) {
    const f=folder(name,objects);add(f,object,'visible','Hiển thị');
    for(const a of ['x','y','z'])add(f,object.position,a,`Vị trí ${a.toUpperCase()}`,-20,20,.05);
    const t={scale:object.scale.x,rotation:T.MathUtils.radToDeg(object.rotation.y)};
    add(f,t,'scale','Tỉ lệ',.2,2.5,.01).onChange(v=>object.scale.setScalar(v));
    add(f,t,'rotation','Xoay Y (°)',-180,180,1).onChange(v=>object.rotation.y=T.MathUtils.degToRad(v));
  }
  objectFolder(logo.group,'Logo trung tâm');
  objectFolder(lab.root,metadata.title?'Toàn bộ hệ thống Incubator':'Toàn bộ phòng thí nghiệm');
  lab.conveyors?.lines.forEach(line=>objectFolder(line.root,line.root.name));
  const names={molecules:'Vòng / phân tử',reactor:'Bình / ống nghiệm',botanical:'Cây'};
  let index=0;
  for(const object of lab.root.children) {
    if(object.isGroup && object!==lab.conveyors?.group && object!==logo.group) objectFolder(object,`${String(++index).padStart(2,'0')} · ${object.name||names[object.userData.specimen]||'Hệ ống / phụ kiện'}`);
  }

  // metadata.extendUI (pa-index): trang thêm control riêng vào các thư mục sẵn có — gọi TRƯỚC khi chụp thông số ban đầu
  // nên Lưu JSON / Mở JSON / Khôi phục mặc định đều gồm các control này.
  if(typeof metadata.extendUI==='function')metadata.extendUI({gui,folders:{playback,general,light,materials:materialFolders,liquid,camera:cameraFolder,objects},add,folder,color});

  const files=folder('08 · Lưu & xuất');
  const actions={
    save(){download(new Blob([JSON.stringify({version:1,scene:sceneId,settings:gui.save()},null,2)],{type:'application/json'}),`${sceneId}-scene.json`);toast('Đã lưu toàn bộ thông số cảnh.');},
    open(){document.getElementById('settings-file').click();},
    png(){if(render)render();else renderer.render(scene,cameras.camera);canvas.toBlob(blob=>{if(blob)download(blob,`${sceneId}-scene.png`);else toast('Không xuất được ảnh.');},'image/png');},
    reset(){gui.load(initial);cameras.view('overview',true);state.pulse=0;chrome?.refresh();toast('Đã khôi phục thông số ban đầu.');},
    hide(){hideGUI(true);},
  };
  files.add(actions,'save').name('Lưu thông số JSON');files.add(actions,'open').name('Mở thông số JSON');
  files.add(actions,'png').name('Xuất PNG khung cảnh');files.add(actions,'reset').name('Khôi phục mặc định');files.add(actions,'hide').name('Ẩn GUI · phím H');
  if(metadata.defaultSettings){
    const defaults=mergeSettings(gui.save(),metadata.defaultSettings);validate(defaults);gui.load(defaults);
    cameras.view('overview',true);
  }
  const initial=gui.save();
  // Validate all controller values before applying, preventing partial or out-of-range imports.
  function validate(saved,folder=gui) {
    if(!saved||typeof saved!=='object'||!saved.controllers||!saved.folders)throw Error('Cấu trúc thông số không hợp lệ.');
    for(const c of folder.controllers) {
      if(typeof c.getValue()==='function')continue;
      const value=saved.controllers[c._name];
      if(value===undefined)throw Error(`Thiếu thông số ${c._name}.`);
      const expected=c.save();
      if(typeof value!==typeof expected)throw Error(`Sai kiểu ${c._name}.`);
      if(typeof value==='number'&&(!Number.isFinite(value)||(c._min!==undefined&&value<c._min)||(c._max!==undefined&&value>c._max)))throw Error(`Giá trị ngoài giới hạn: ${c._name}.`);
      if(c._values&&!c._values.includes(value))throw Error(`Lựa chọn không hợp lệ: ${c._name}.`);
      if(typeof value==='string'&&typeof expected==='string'&&expected.startsWith('#')&&!/^#[\da-f]{6}$/i.test(value))throw Error(`Màu không hợp lệ: ${c._name}.`);
    }
    for(const child of folder.folders)validate(saved.folders[child._title],child);
  }
  document.getElementById('settings-file').onchange=async event=>{
    const file=event.target.files[0];if(!file)return;
    try {const data=JSON.parse(await file.text());if(data.version!==1||data.scene!==sceneId)throw Error('Tệp thông số không thuộc scene đang mở.');const settings=completeOptionalSettings(data.settings,initial,metadata.optionalControllers);validate(settings);gui.load(settings);cameras.cancelTransition();cameras.controls.update();chrome?.refresh();toast('Đã áp dụng thông số cảnh.');}
    catch(error){toast(error.message||'Không đọc được thông số.');}
    event.target.value='';
  };
  chrome=createEditorChrome({gui,folders:{playback,general,light,materials:materialFolders,liquid,camera:cameraFolder,objects,files},state,canvas,renderer,actions,resize,initiallyOpen:metadata.openPanel!==false,notes:metadata.notes});
  document.addEventListener('keydown',event=>{
    if(!isActive()||/INPUT|TEXTAREA|SELECT/.test(event.target.tagName))return;
    if(event.code==='KeyH')hideGUI(onHide?true:!document.body.classList.contains('gui-hidden'));
    if(event.code==='Space'){event.preventDefault();state.running=!state.running;gui.controllersRecursive().forEach(c=>c.updateDisplay());chrome.sync();}
  });
  // Double click selects a camera preset without obscuring the viewport with labels.
  const ray=new T.Raycaster(),pointer=new T.Vector2();
  canvas.addEventListener('dblclick',event=>{
    if(!isActive())return;
    const r=canvas.getBoundingClientRect();pointer.set((event.clientX-r.left)/r.width*2-1,-(event.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,cameras.camera);
    for(const hit of ray.intersectObjects(scene.children,true)) {
      let object=hit.object;
      while(object){if(object.userData.specimen){cameras.view(object.userData.specimen==='conveyor'&&hit.point.x>0?'rightConveyor':object.userData.specimen);return;}object=object.parent;}
    }
  });
  return {gui,controllers,toast,actions,validate,chrome};
}
