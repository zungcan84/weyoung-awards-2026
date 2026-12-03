import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {materials as M,mesh,cylinder} from './materials.js';
import {palette as P,lighting as L} from './appearance.js';

export function createWorld(canvas,{detailed=false,suspended=false}={}) {
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
  renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=detailed?T.PCFShadowMap:T.PCFSoftShadowMap;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=L.exposure;
  const scene=new T.Scene();
  scene.background=new T.Color(P.background);
  scene.fog=new T.Fog(P.background,40,120);

  const pmrem=new T.PMREMGenerator(renderer), room=new RoomEnvironment();
  room.traverse(object=>{
    if(object.material?.isMeshBasicMaterial) object.material.color.multiplyScalar(L.softboxMultiplier);
  });
  const env=pmrem.fromScene(room,.04);
  scene.environment=env.texture;
  scene.environmentIntensity=L.environmentIntensity;
  scene.environmentRotation.y=T.MathUtils.degToRad(L.environmentRotation);
  room.dispose(); pmrem.dispose();

  const hemisphere=new T.HemisphereLight('#ffffff',L.hemisphereGround,L.hemisphereIntensity);
  scene.add(hemisphere);
  const key=new T.DirectionalLight('#ffffff',L.sunIntensity);
  const az=T.MathUtils.degToRad(L.sunAzimuth), el=T.MathUtils.degToRad(L.sunElevation);
  key.position.set(20*Math.cos(el)*Math.sin(az),20*Math.sin(el),20*Math.cos(el)*Math.cos(az));
  key.castShadow=true; key.shadow.mapSize.set(2048,2048);
  Object.assign(key.shadow.camera,{left:-15,right:15,top:15,bottom:-15,far:45});
  key.shadow.bias=-.0004; key.shadow.normalBias=.035; key.shadow.radius=detailed?3.5:9;
  scene.add(key);

  const floor=mesh(new T.PlaneGeometry(180,180),new T.MeshStandardMaterial({
    color:P.floor,roughness:0,metalness:0,
  }),scene);floor.rotation.x=-Math.PI/2;
  let platform=null;
  if(!suspended){platform=cylinder(scene,[0,.13,0],3.25,.26,M.white,3.25,detailed?96:24);cylinder(scene,[0,.035,0],3.32,.05,M.chrome,3.32,detailed?96:24);}
  const line=new T.GridHelper(70,70,'#cfcfcf','#dfdfdf');
  line.position.y=.005; line.material.transparent=true; line.material.opacity=.1;
  scene.add(line);
  if(suspended){floor.visible=false;line.visible=false;scene.remove(floor,line);}
  return {renderer,scene,platform,floor,grid:line,key,hemisphere,hasGround:!suspended};
}
