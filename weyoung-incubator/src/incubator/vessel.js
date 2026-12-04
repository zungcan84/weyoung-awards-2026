import * as T from 'three';
import {materials as M,mesh,torus} from '../materials.js';
import {palette as P} from '../appearance.js';
import {chamber} from './state.js';

function createWater(root,state) {
  const r=chamber.innerRadius;
  const uniforms={uTime:{value:0},uEnergy:{value:state.energy},uPulse:{value:0},
    uLevel:{value:state.liquidLevel},uWave:{value:state.waveAmplitude},uWaveSpeed:{value:1},uFresnel:{value:.16},uFoam:{value:.18},
    uTop:{value:new T.Color(P.green)},uMid:{value:new T.Color(P.green)},uBottom:{value:new T.Color(P.green)}};
  // A low-density liquid layer tints the opaque specimen without hiding it.
  // Depth writing stays off on nested transparent surfaces; the opaque specimen still occludes bubbles.
  const material=new T.MeshPhysicalMaterial({color:P.green,roughness:.12,metalness:0,
    transparent:true,opacity:.085,depthWrite:false,side:T.FrontSide,clearcoat:.25,envMapIntensity:1.1});
  material.name='Green nutrient water';
  const water=mesh(new T.SphereGeometry(r,80,48),material,root);water.castShadow=false;water.renderOrder=3;
  const topMaterial=material.clone();topMaterial.opacity=.18;topMaterial.side=T.DoubleSide;
  const surface=mesh(new T.CircleGeometry(1,96),topMaterial,root);surface.geometry.rotateX(-Math.PI/2);surface.castShadow=false;surface.renderOrder=4;
  const meniscusMaterial=new T.MeshPhysicalMaterial({color:P.green,roughness:.1,metalness:.05,transparent:true,opacity:.5,depthWrite:false,clearcoat:1});
  const meniscus=torus(root,[0,state.liquidLevel,0],1,.017,meniscusMaterial);meniscus.rotation.x=-Math.PI/2;meniscus.renderOrder=4;meniscus.castShadow=false;
  function shader(material,isTop=false) {
    material.onBeforeCompile=s=>{
      Object.assign(s.uniforms,uniforms);
      s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
        uniform float uTime,uLevel,uWave,uWaveSpeed; varying vec3 vWater;`)
        .replace('#include <begin_vertex>',`#include <begin_vertex>
          vWater=position;
          float wave=(sin(position.x*2.8+uTime*uWaveSpeed)+sin(position.z*3.6-uTime*.8*uWaveSpeed)*.4)*uWave;
          transformed.y+=wave*${isTop?'1.':'smoothstep(uLevel-.3,uLevel,position.y)'};`);
      s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
        uniform vec3 uTop,uMid,uBottom; uniform float uLevel,uFresnel,uFoam; varying vec3 vWater;`)
        .replace('#include <color_fragment>',`#include <color_fragment>
          float depth=clamp((uLevel-vWater.y)/(uLevel+2.77),0.,1.);
          diffuseColor.rgb=${isTop?'uTop':'mix(uMid,uBottom,depth)'};
          diffuseColor.a*=1.+uFresnel*.4${isTop?'+uFoam*.25':''};`);
    };
    material.customProgramCacheKey=()=>`incubator-water-${isTop?'surface':'volume'}-v1`;
  }
  shader(material);shader(topMaterial,true);
  let previousLevel=null;
  function update(state) {
    for(const [uniform,key] of [['uTime','time'],['uLevel','liquidLevel'],['uWave','waveAmplitude'],['uWaveSpeed','waveSpeed'],['uEnergy','energy'],['uPulse','pulse'],['uFresnel','liquidFresnel'],['uFoam','liquidFoam']])uniforms[uniform].value=state[key];
    const level=T.MathUtils.clamp(state.liquidLevel,-r+.05,r-.05);
    if(level!==previousLevel) {
      previousLevel=level;
      const theta=Math.acos(level/r),radius=Math.sqrt(r*r-level*level);
      water.geometry.dispose();water.geometry=new T.SphereGeometry(r,80,48,0,Math.PI*2,theta,Math.PI-theta);
      surface.position.y=level;surface.scale.set(radius,1,radius);
      meniscus.position.y=level;meniscus.scale.set(radius,radius,1);
    }
    meniscusMaterial.color.copy(uniforms.uTop.value);
  }
  return {uniforms,water,surface,meniscus,update};
}

function createBubbles(root) {
  const material=new T.MeshPhysicalMaterial({color:'#e4fff5',roughness:.055,metalness:.28,clearcoat:1,envMapIntensity:2.6});
  const bubbles=new T.InstancedMesh(new T.SphereGeometry(1,12,8),material,chamber.maxBubbles);
  bubbles.name='Nutrient bubbles';bubbles.instanceMatrix.setUsage(T.DynamicDrawUsage);bubbles.frustumCulled=false;root.add(bubbles);
  let seed=42531;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
  const seeds=Array.from({length:chamber.maxBubbles},()=>{
    const a=random()*Math.PI*2,r=Math.sqrt(random())*2.45;
    return {x:Math.cos(a)*r,z:Math.sin(a)*r,phase:random(),speed:.2+random()*.4,size:.012+random()**2*.031};
  });
  const dummy=new T.Object3D();
  return {bubbles,update(state){
    seeds.forEach((b,i)=>{
      const x=b.x+Math.sin(state.time*.5+b.phase*13)*.035,z=b.z;
      const half=Math.sqrt(chamber.innerRadius**2-x*x-z*z)-.07;
      const top=Math.min(half,state.liquidLevel-.06),length=top+half;
      const y=-half+((b.phase*length+state.time*b.speed*state.bubbleSpeed)%Math.max(.001,length));
      dummy.position.set(x,y,z);
      dummy.scale.setScalar(i<state.bubbleCount&&length>.1?b.size*state.bubbleSize:0);
      dummy.updateMatrix();bubbles.setMatrixAt(i,dummy.matrix);
    });bubbles.instanceMatrix.needsUpdate=true;
  }};
}

export function createVessel(parent,state) {
  const root=new T.Group();root.name='Bình kính lơ lửng';root.userData.specimen='core';parent.add(root);
  const chamberRoot=new T.Group();chamberRoot.position.set(...chamber.center);root.add(chamberRoot);
  // A thin, clear vessel wall instead of the solid optical thickness of the logo vessel.
  // Every glass part in this scene still references this one editable material.
  M.glass.color.set('#f5fffa');
  Object.assign(M.glass,{depthWrite:false,roughness:.005,thickness:.08,ior:1.14,envMapIntensity:2.2});
  const glass=mesh(new T.SphereGeometry(chamber.radius,96,64),M.glass,chamberRoot);glass.name='incubator-shared-glass';glass.castShadow=false;
  const fluidRoot=new T.Group();fluidRoot.name='Chất lỏng theo trọng lực';chamberRoot.add(fluidRoot);
  const liquid=createWater(fluidRoot,state),particles=createBubbles(fluidRoot),orientation=new T.Quaternion();
  return {root,chamberRoot,fluidRoot,glass,...liquid,bubbles:particles.bubbles,update(state){
    chamberRoot.getWorldQuaternion(orientation);fluidRoot.quaternion.copy(orientation).invert();
    liquid.update(state);particles.update(state);
  }};
}
