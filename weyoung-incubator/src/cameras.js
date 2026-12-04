import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
export function createCamera(canvas,customViews=null){
 const camera=new T.PerspectiveCamera(customViews?34:38,canvas.clientWidth/canvas.clientHeight,.1,160);
 const controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.dampingFactor=.06;
 controls.minDistance=3;controls.maxDistance=55;controls.maxPolarAngle=customViews?Math.PI-.12:Math.PI*.485;
 controls.minPolarAngle=.12;controls.enablePan=true;controls.rotateSpeed=.6;
 const views=customViews||{overview:{position:[7.2,9,29],target:[0,2,0]},core:{position:[4,4.8,11],target:[0,2.3,0]},
 molecules:{position:[3.8,4.2,10.2],target:[.3,.8,4.2]},botanical:{position:[7,3.7,8.4],target:[3.8,.5,3.4]},
 reactor:{position:[-6,6.2,8],target:[-2.5,4,-2]},conveyor:{position:[-10,4.4,6],target:[-7.2,1,-2.8]},
 rightConveyor:{position:[11,4.4,6],target:[7.2,1,-2.8]}};
 let transition=null,activeView='overview';
 function view(name,instant=false){
   activeView=name;
   const v=views[name]||views.overview,pos=new T.Vector3(...v.position),target=new T.Vector3(...v.target);
   if(customViews){const scale=name==='overview'?Math.max(1,1.4/camera.aspect):(innerWidth<650?1.35:1);pos.sub(target).multiplyScalar(scale).add(target);}
   else if(innerWidth<650){if(name==='overview')pos.set(10,11,35);else pos.sub(target).multiplyScalar(1.8).add(target);}
   if(instant){transition=null;camera.position.copy(pos);controls.target.copy(target);controls.update()}
   else transition={from:camera.position.clone(),fromTarget:controls.target.clone(),pos,target,t:0};
 }
 controls.addEventListener('start',()=>{transition=null;activeView=null;});view('overview',true);
 return {camera,controls,view,cancelTransition(){transition=null;activeView=null;},update(dt){
   if(transition){transition.t=Math.min(1,transition.t+dt*.85);const t=transition.t*transition.t*(3-2*transition.t);
     camera.position.lerpVectors(transition.from,transition.pos,t);controls.target.lerpVectors(transition.fromTarget,transition.target,t);
     if(transition.t===1)transition=null;}controls.update();
 },resize(){camera.aspect=canvas.clientWidth/canvas.clientHeight;camera.updateProjectionMatrix();if(customViews&&activeView==='overview')view('overview',true);}};
}
