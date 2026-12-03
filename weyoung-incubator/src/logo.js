import * as T from 'three';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';
import {materials as M,mesh,sphere,torus,cylinder} from './materials.js';
import {palette as P} from './appearance.js';

// Use the same physical finish as the green liquid in the rear flask.
// Only the SVG fill boundary and independently editable colors are customized.
function createLiquidMaterial(uniforms) {
  const material=M.green.clone();
  material.name='Green flask liquid · logo';
  material.color.set('#ffffff');
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
      varying vec3 vLiquidLocal; varying vec3 vLiquidNormal; varying vec3 vLiquidView;`)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
      vLiquidLocal=position; vLiquidNormal=normalMatrix*normal;
      vLiquidView=-(modelViewMatrix*vec4(position,1.)).xyz;`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
      uniform float uTime,uEnergy,uPulse,uLevel,uWave,uWaveSpeed,uFresnel,uFoam;
      uniform vec3 uTop,uMid,uBottom;
      varying vec3 vLiquidLocal,vLiquidNormal,vLiquidView;`)
      .replace('#include <color_fragment>',`#include <color_fragment>
      float wave=sin(vLiquidLocal.x*2.7+uTime*1.5*uWaveSpeed)*uWave
        +sin(vLiquidLocal.z*5.+uTime*uWaveSpeed)*uWave*.45;
      float level=uLevel+wave+uEnergy*.35+uPulse*.12;
      if(vLiquidLocal.y>level)discard;
      float depth=clamp((level-vLiquidLocal.y)/level,0.,1.);
      vec3 waterColor=depth<.5?mix(uTop,uMid,smoothstep(0.,.5,depth))
        :mix(uMid,uBottom,smoothstep(.5,1.,depth));
      float rim=pow(1.-abs(dot(normalize(vLiquidNormal),normalize(vLiquidView))),2.);
      float foam=1.-smoothstep(0.,.035,level-vLiquidLocal.y);
      diffuseColor.rgb=mix(waterColor,vec3(.95,.98,1.),clamp(rim*uFresnel*.25+foam*uFoam,0.,1.));`);
  };
  material.customProgramCacheKey=()=> 'green-logo-liquid-v1';
  return material;
}
function pointIn(x,y,points) {
  let inside=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++) {
    const a=points[i],b=points[j];
    if((a.y>y)!=(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x) inside=!inside;
  }
  return inside;
}

export async function createLogo(scene) {
  const response=await fetch('/assets/logo.svg');
  if(!response.ok) throw new Error('Không tải được logo SVG');
  const data=new SVGLoader().parse(await response.text());
  const group=new T.Group(); group.position.set(0,.52,0);
  group.userData.specimen='core'; scene.add(group);
  const shapes=data.paths.flatMap(path=>SVGLoader.createShapes(path));
  const geometry=new T.ExtrudeGeometry(shapes,{
    depth:13,bevelEnabled:true,bevelThickness:2.2,bevelSize:1.6,
    bevelSegments:5,steps:1,curveSegments:16,
  });
  geometry.scale(.066,.066,.066); geometry.rotateX(Math.PI);
  geometry.translate(-2.805,3.55,.42); geometry.computeVertexNormals();
  const shell=mesh(geometry,M.vessel,group); shell.name='logo-glass';
  const uniforms={
    uTime:{value:0},uEnergy:{value:.65},uPulse:{value:0},
    uLevel:{value:2.22},uWave:{value:.055},uWaveSpeed:{value:1},uFresnel:{value:.16},uFoam:{value:.25},
    uTop:{value:new T.Color(P.liquidTop)},
    uMid:{value:new T.Color(P.liquidMid)},
    uBottom:{value:new T.Color(P.liquidBottom)},
  };
  // Opaque liquid is included in Three.js's transmission pass for the glass.
  const liquidMaterial=createLiquidMaterial(uniforms);
  const liquid=mesh(geometry,liquidMaterial,group);
  liquid.name='logo-liquid'; liquid.castShadow=false;
  liquid.scale.set(.975,.975,.92); liquid.position.y=.035;
  group.add(new T.LineSegments(new T.EdgesGeometry(geometry,35),
    new T.LineBasicMaterial({color:P.glassEdge,transparent:true,opacity:.22})));

  const lamps=[],halos=[];
  for(const x of [-2.02,2.02]) {
    torus(group,[x,2.43,.59],.34,.075);
    const lamp=sphere(group,[x,2.43,.6],.255,M.glow);
    lamp.scale.z=.38; lamps.push(lamp);
    torus(group,[x,2.43,.64],.26,.024,M.white);
    const halo=torus(group,[x,2.43,.62],.295,.055,new T.MeshBasicMaterial({
      color:P.eye,transparent:true,opacity:.24,depthWrite:false,
      blending:T.AdditiveBlending,toneMapped:false,
    }));
    halos.push(halo);
  }
  for(let i=0;i<3;i++) {
    const x=.9+i*.32,y=.7+i*.38;
    sphere(group,[x,y,.52],.085,i%2?M.green:M.blue);
    torus(group,[x,y,.54],.09,.018,M.chrome);
  }
  // Trace the actual SVG surface so each socket has a connected neck.
  group.updateMatrixWorld(true);
  for(const x of [-1.6,.1,1.5]) {
    const ray=new T.Raycaster(new T.Vector3(x,6,0),new T.Vector3(0,-1,0));
    const hit=ray.intersectObject(shell)[0];
    const base=hit?hit.point.y-group.position.y:2.2;
    if(base<3.28)cylinder(group,[x,(base+3.28)/2,0],.1,3.28-base,M.glass);
    cylinder(group,[x,3.43,0],.13,.3);
    cylinder(group,[x,3.6,0],.18,.09);
  }

  // Seat the vessel on the plinth: trace the underside rather than letting it hover.
  for(const x of [-2.2,-1.15,0,1.35]) {
    const ray=new T.Raycaster(new T.Vector3(x,.265,0),new T.Vector3(0,1,0));
    const hit=ray.intersectObject(shell)[0];
    if(hit&&hit.point.y>.265) {
      const top=hit.point.y;
      cylinder(group,[x,(top+.26)/2-group.position.y,0],.09,top-.26,M.chrome);
      cylinder(group,[x,.285-group.position.y,0],.15,.05,M.chrome);
    }
  }

  const bubbles=new T.InstancedMesh(new T.SphereGeometry(1,10,8),
    new T.MeshPhysicalMaterial({color:'#ffffff',metalness:.65,roughness:.08}),150);
  group.add(bubbles); bubbles.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const shapePoints=shapes.map(shape=>shape.extractPoints(36));
  const isInside=(x,y)=>shapePoints.some(p=>pointIn(x,y,p.shape)&&!p.holes.some(h=>pointIn(x,y,h)));
  const seeds=Array.from({length:150},()=>({x:Math.random()*5.2-2.6,y:Math.random()*2.5,
    z:Math.random()*.6-.3,r:.018+Math.random()*.038,s:.22+Math.random()*.5}));
  const dummy=new T.Object3D();
  return {group,uniforms,bubbles,update(state) {
    uniforms.uLevel.value=state.liquidLevel;uniforms.uWave.value=state.waveAmplitude;
    uniforms.uWaveSpeed.value=state.waveSpeed;uniforms.uFresnel.value=state.liquidFresnel;uniforms.uFoam.value=state.liquidFoam;
    uniforms.uTime.value=state.time; uniforms.uEnergy.value=state.energy; uniforms.uPulse.value=state.pulse;
    seeds.forEach((b,i)=>{
      const y=(b.y+state.time*b.s*state.bubbleSpeed)%2.6;
      const valid=i<state.bubbleCount && y<state.liquidLevel+state.energy*.35 && isInside((b.x+2.805)/.066,(3.55-y)/.066);
      dummy.position.set(b.x,y,.49+b.z*.08);
      dummy.scale.setScalar(valid?b.r*state.bubbleSize*(1+state.pulse*.3):0);
      dummy.updateMatrix(); bubbles.setMatrixAt(i,dummy.matrix);
    });
    bubbles.instanceMatrix.needsUpdate=true;
    halos.forEach(halo=>{
      halo.material.color.copy(M.glow.color);
      halo.material.opacity=.18+state.energy*.18+state.pulse*.55;
      halo.scale.setScalar(1+state.pulse*.18);
    });
    lamps.forEach(lamp=>lamp.scale.set(1+state.pulse*.06,1+state.pulse*.06,.38));
  }};
}
