import * as T from 'three';
import {palette as P, vesselFinish} from './appearance.js';

// No colored emission on solid props: their hue comes from the final palette,
// with white studio reflections instead of the previous cyan/purple wash.
const enamel = color => new T.MeshPhysicalMaterial({
  color, metalness: 0, roughness: .22, clearcoat: 1,
  clearcoatRoughness: .12, envMapIntensity: 1.3,
});
export const materials = {
  chrome: new T.MeshStandardMaterial({color:P.chrome, metalness:1, roughness:.16, envMapIntensity:2}),
  dark: new T.MeshStandardMaterial({color:P.dark, metalness:.25, roughness:.24}),
  white: new T.MeshStandardMaterial({color:'#f4f5f6', roughness:.38, metalness:.02}),
  glass: new T.MeshPhysicalMaterial({color:P.glass, metalness:0, ...vesselFinish,
    side:T.FrontSide}),
  blue: enamel(P.blue),
  green: enamel(P.green),
  porcelain: enamel(P.porcelain),
  dna: new T.MeshStandardMaterial({color:P.dna, roughness:.25, metalness:0}),
  glow: new T.MeshBasicMaterial({color:P.eye, toneMapped:false}),
  soil: new T.MeshStandardMaterial({color:P.soil, roughness:1}),
};
// Every glass object, including the hero, shares this exact material instance.
materials.glass.name='Shared laboratory glass';
materials.vessel=materials.glass;
export function mesh(geometry,material,parent,position=[0,0,0]) {
  const m=new T.Mesh(geometry,material);
  m.position.set(...position); m.castShadow=!material.transmission;
  m.receiveShadow=true; parent.add(m); return m;
}
export function sphere(parent,pos,r,mat=materials.glass) {
  return mesh(new T.SphereGeometry(r,20,14),mat,parent,pos);
}
export function cylinder(parent,pos,r,h,mat=materials.chrome,r2=r,segments=24) {
  return mesh(new T.CylinderGeometry(r,r2,h,segments),mat,parent,pos);
}
export function torus(parent,pos,r,t,mat=materials.chrome) {
  return mesh(new T.TorusGeometry(r,t,8,64),mat,parent,pos);
}
export function pipe(parent,points,r=.055,mat=materials.glass) {
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  mesh(new T.TubeGeometry(curve,64,r,8,false),mat,parent); return curve;
}
export function rod(parent,a,b,r=.025,mat=materials.chrome) {
  const av=new T.Vector3(...a),bv=new T.Vector3(...b);
  const m=cylinder(parent,av.clone().add(bv).multiplyScalar(.5).toArray(),r,av.distanceTo(bv),mat);
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),bv.sub(av).normalize()); return m;
}
