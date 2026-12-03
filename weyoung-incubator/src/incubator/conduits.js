import {cylinder} from './hardware.js';
import * as T from 'three';
import {materials as M,mesh,torus,rod,pipe,sphere} from '../materials.js';
import {chamber} from './state.js';

const Y=new T.Vector3(0,1,0);
function ring(parent,y,r,t,mat=M.chrome) {const m=torus(parent,[0,y,0],r,t,mat);m.rotation.x=Math.PI/2;return m;}

function port(parent,normal,material,index) {
  const n=new T.Vector3(...normal).normalize();
  const origin=new T.Vector3(...chamber.center).addScaledVector(n,chamber.radius-.045);
  const root=new T.Group();root.position.copy(origin);root.quaternion.setFromUnitVectors(Y,n);
  root.name=`Khớp năng lượng ${index+1}`;root.userData.specimen='reactor';parent.add(root);
  cylinder(root,[0,.015,0],.35,.1,M.dark);
  cylinder(root,[0,.095,0],.37,.12,M.chrome);
  ring(root,.158,.325,.025,M.glow);
  cylinder(root,[0,.21,0],.285,.1,M.white);
  for(let i=0;i<8;i++) {
    const a=i*Math.PI/4,x=Math.sin(a)*.32,z=Math.cos(a)*.32;
    cylinder(root,[x,.18,z],.027,.05,M.chrome);
    mesh(new T.BoxGeometry(.027,.003,.006),M.dark,root,[x,.208,z]);
  }
  cylinder(root,[0,.31,0],.2,.14,M.chrome);
  for(let i=0;i<5;i++)ring(root,.28+i*.025,.205,.011);
  cylinder(root,[0,.43,0],.235,.095,M.chrome);
  // A glass inspection cartridge exposes the colored energy inside each coupler.
  cylinder(root,[0,.67,0],.159,.42,M.glass);
  cylinder(root,[0,.67,0],.098,.4,material);
  for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5])rod(root,[Math.sin(a)*.17,.44,Math.cos(a)*.17],[Math.sin(a)*.17,.89,Math.cos(a)*.17],.017,M.chrome);
  cylinder(root,[0,.91,0],.23,.1,M.chrome);
  cylinder(root,[0,1.03,0],.19,.15,M.chrome);
  for(let i=0;i<6;i++)ring(root,.97+i*.023,.192,.012);
  cylinder(root,[0,1.15,0],.14,.12,M.white);
  // Two hinged clamp ears and their captive pins are attached to the collar.
  for(const side of [-1,1]) {
    rod(root,[side*.17,.9,0],[side*.31,.84,0],.035,M.chrome);
    rod(root,[side*.31,.84,0],[side*.36,.64,0],.026,M.chrome);
    sphere(root,[side*.31,.84,0],.044,M.chrome);
  }
  return {root,origin,normal:n,start:origin.clone().addScaledVector(n,1.2)};
}

export function createConduits(parent,mount) {
  const root=new T.Group();root.name='Ống năng lượng uốn chéo';root.userData.specimen='reactor';parent.add(root);
  const sources=mount.pumps;
  const configs=[
    {n:[-.32,.947,.025],mat:M.green,end:mount.outputs[0],points:[[-1.4,4.9,.1],[-.3,6.7,-.1],[2.1,7.2,-1.3],[3.3,5.9,-2.8],[.2,2.35,-3.6],[-1.3,1.8,-3.48]]},
    {n:[.32,.944,.07],mat:M.blue,end:mount.outputs[1],points:[[1.65,4.85,.15],[3.65,6.45,-.45],[5.85,6.9,-1.6],[5.4,4.55,-3.2],[1.4,1.4,-3.65],[.74,.95,-3.48]]},
    {n:[.836,.54,.09],mat:M.blue,end:mount.outputs[2],points:[[4.45,2.95,.4],[6.8,4.65,-.3],[7.1,6.7,-1.3],[5.45,6.85,-2.3],[2.25,2,-3.7],[1.24,1,-3.48]]},
    {n:[.994,-.065,.085],mat:M.green,end:mount.outputs[3],points:[[4.5,.15,.45],[6.65,1.9,.15],[7.3,3.75,-.9],[6.2,4.9,-2.15],[3.2,2.4,-3.55],[1.74,1,-3.48]]},
  ];
  const streams=[];
  configs.forEach((config,index)=>{
    const fitting=port(root,config.n,config.mat,index);
    const tangent=fitting.start.clone().addScaledVector(fitting.normal,.3);
    const curve=new T.CatmullRomCurve3([fitting.start,tangent,...config.points.map(p=>new T.Vector3(...p)),new T.Vector3(...config.end)]);
    mesh(new T.TubeGeometry(curve,120,.105,12,false),M.glass,root).name=`energy-hose-${index+1}`;
    // A fine fluid core and spaced pulses keep the outer tubing visibly transparent.
    mesh(new T.TubeGeometry(curve,120,.025,8,false),config.mat,root);
    const pulseMaterial=new T.MeshBasicMaterial({color:config.mat.color,toneMapped:false});
    const particles=new T.InstancedMesh(new T.SphereGeometry(.068,10,8),pulseMaterial,20);root.add(particles);
    particles.frustumCulled=false;particles.instanceMatrix.setUsage(T.DynamicDrawUsage);
    streams.push({curve,particles,material:config.mat,index});
  });
  // Two return lines sweep diagonally outwards, then back into the rear pump.
  const returnCurves=[];
  for(let i=0;i<2;i++) {
    const normal=new T.Vector3(-.8+i*.13,-.58-i*.12,-.12).normalize();
    const origin=new T.Vector3(...chamber.center).addScaledVector(normal,chamber.radius);
    const collar=new T.Group();root.add(collar);collar.position.copy(origin);collar.quaternion.setFromUnitVectors(Y,normal);
    cylinder(collar,[0,.04,0],.22,.12,M.chrome);cylinder(collar,[0,.19,0],.13,.2,M.chrome);ring(collar,.12,.17,.017,M.glow);
    const start=origin.clone().addScaledVector(normal,.3);
    const end=mount.returns[i];
    const points=[start.toArray(),[-3.6+i*.15,-2.9-i*.3,.15],[-5.35-i*.45,-4.65-i*.3,-.3],[-7.2-i*.15,-4.3+i*.9,-1.3],[-6.5+i*.2,-1.95,-2.7],[-3.5,-.6-i*.5,-3.6],[end[0],end[1]-.5,end[2]],end];
    returnCurves.push(pipe(root,points,.083,M.glass));pipe(root,points,.014,i?M.blue:M.green);
  }
  const dummy=new T.Object3D(),point=new T.Vector3();
  return {root,sources,streams,returnCurves,update(state){
    for(const stream of streams) {
      stream.particles.material.color.copy(stream.material.color).multiplyScalar(1.3);
      for(let i=0;i<20;i++){
        // Pulses travel from the source toward the chamber along the measured curve length.
        const u=1-((i/20+state.time*state.flowSpeed*(.18+state.energy*.24)/stream.curve.getLength())%1);
        stream.curve.getPointAt(u,point);dummy.position.copy(point);
        dummy.scale.setScalar(.65+state.energy*.4+state.pulse*.45);dummy.updateMatrix();stream.particles.setMatrixAt(i,dummy.matrix);
      }stream.particles.instanceMatrix.needsUpdate=true;
    }
  }};
}
