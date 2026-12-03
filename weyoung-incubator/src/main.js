import './style.css';
import * as T from 'three';
import {state,tick} from './state.js';
import {createWorld} from './world.js';
import {createLogo} from './logo.js';
import {createLaboratory} from './laboratory.js';
import {createCamera} from './cameras.js';
import {setupUI} from './ui.js';
import {materials} from './materials.js';
import {activeScene,setupSceneSelector} from './scene-selector.js';
async function start(){
  const embed=new URLSearchParams(location.search).get('embed')==='1';
  if(embed)document.body.classList.add('embed-mode');
  const canvas=document.getElementById('scene');
  const world=createWorld(canvas,{detailed:activeScene==='incubator',suspended:activeScene==='incubator'}),{renderer,scene}=world;
  let logo,lab,views=null;
  if(activeScene==='incubator') {
    const {createIncubator}=await import('./incubator/scene.js');
    ({logo,lab,views}=await createIncubator(scene));
  } else {
    logo=await createLogo(scene);lab=createLaboratory(scene,logo);
  }
  const cameras=createCamera(canvas,views);
  let effects=null;
  if(activeScene==='incubator'){
    const {createIncubatorEffects}=await import('./incubator/effects.js');
    effects=createIncubatorEffects(renderer,scene,cameras.camera,state,lab.specimen.logo);
  }
  setupSceneSelector();
  const resize=()=>{renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);cameras.resize();effects?.resize();};
  resize();
  const render=()=>{
    logo.update(state);lab.update(state);if(effects)effects.render();else renderer.render(scene,cameras.camera);
  };
  const ui=setupUI({canvas,world,cameras,logo,lab,resize,render});
  const clock=new T.Clock();
  renderer.setAnimationLoop(()=>{
    const dt=Math.min(clock.getDelta(),.05);
    if(document.hidden)return;
    tick(dt);cameras.update(dt);render();
  });
  window.addEventListener('resize',resize);
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();ui.toast('Kết nối đồ họa bị gián đoạn. Vui lòng tải lại trang.');renderer.setAnimationLoop(null);
  });
  render();document.getElementById('loading').classList.add('done');
  window.__lab={state,scene,cameras,renderer,world,logo,lab,ui,materials,render,activeScene,effects,embed};
}
start().catch(error=>{
  console.error(error);
  document.getElementById('loading').textContent=`Không mở được cảnh: ${error.message}. Vui lòng tải lại trang.`;
});
