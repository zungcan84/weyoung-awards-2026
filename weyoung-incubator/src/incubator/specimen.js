import * as T from 'three';
import {loadLogoGeometry} from '../logo-geometry.js';
import {materials as M,mesh,sphere,rod} from '../materials.js';
import {chamber} from './state.js';
import {createLogoOptics} from './logo-optics.js';

function extrude(shape,parent,material,scale=.5) {
  const geometry=new T.ExtrudeGeometry(shape,{depth:.16,bevelEnabled:true,bevelThickness:.07,bevelSize:.055,bevelSegments:4,curveSegments:24});
  geometry.center();const object=mesh(geometry,material,parent);object.scale.setScalar(scale);return object;
}
function makeHeart(parent) {
  const shape=new T.Shape();shape.moveTo(0,-.65);
  shape.bezierCurveTo(-1.25,.1,-.92,1.05,-.3,.84);shape.bezierCurveTo(-.1,.8,0,.65,0,.57);
  shape.bezierCurveTo(0,.65,.1,.8,.3,.84);shape.bezierCurveTo(.92,1.05,1.25,.1,0,-.65);
  return extrude(shape,parent,M.green,.46);
}
function makeBolt(parent) {
  const shape=new T.Shape();[[.04,.9],[-.55,-.08],[-.05,-.08],[-.27,-.9],[.58,.24],[.1,.24],[.35,.9]].forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
  return extrude(shape,parent,M.blue,.48);
}
function makeStar(parent) {
  const shape=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.35:.75;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?shape.lineTo(x,y):shape.moveTo(x,y);}shape.closePath();
  return extrude(shape,parent,M.dark,.5);
}
function makeSmile(parent) {
  const root=new T.Group();parent.add(root);
  const face=mesh(new T.CylinderGeometry(.36,.36,.12,48),M.blue,root);face.rotation.x=Math.PI/2;
  for(const x of [-.12,.12]){const eye=sphere(root,[x,.1,.076],.042,M.dark);eye.scale.y=1.6;eye.scale.z=.3;}
  const smile=new T.EllipseCurve(0,.025,.2,.2,Math.PI*1.12,Math.PI*1.88,false,0);
  const pts=smile.getPoints(24).map(p=>new T.Vector3(p.x,p.y,.078));
  mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),24,.018,8,false),M.dark,root);
  return root;
}
function makeNote(parent) {
  const root=new T.Group();parent.add(root);
  for(const [x,y] of [[-.23,-.3],[.23,-.2]]) {
    const head=sphere(root,[x-.09,y,.04],.15,M.blue);head.scale.set(1.25,.8,.48);
    rod(root,[x,y,.02],[x,y+.72,.02],.045,M.blue);
  }
  rod(root,[-.23,.42,.02],[.23,.52,.02],.065,M.blue);
  return root;
}

export async function createSpecimen(parent) {
  const root=new T.Group();root.name='Logo & biểu tượng trong bình';root.position.set(...chamber.center);root.userData.specimen='core';parent.add(root);
  const {geometry}=await loadLogoGeometry({center:true});
  const group=new T.Group();root.add(group);group.position.set(0,-.12,.18);
  const optics=createLogoOptics(geometry),material=optics.material;const logo=mesh(geometry,material,group);logo.scale.setScalar(.72);logo.name='incubated-company-logo';
  const symbols=[
    [makeHeart(root),[-1.22,1.3,.2],.35],
    [makeBolt(root),[.55,1.35,.05],1.2],
    [makeSmile(root),[1.9,-.62,.25],2.1],
    [makeStar(root),[-1.25,-1.7,.3],3.4],
    [makeNote(root),[.95,-1.8,.25],4.3],
  ];
  for(const [object,position] of symbols)object.position.set(...position);
  return {root,group,material,logo,symbols,optics,update(state){
    optics.update(state);
    group.position.y=-.12+Math.sin(state.time*.54)*state.logoFloat;
    group.rotation.y=-.09+Math.sin(state.time*.28)*state.logoSwing;
    group.rotation.z=Math.sin(state.time*.38)*state.logoSwing*.18;
    for(const [object,position,phase] of symbols){
      object.position.y=position[1]+Math.sin(state.time*.7*state.moleculeSpeed+phase)*state.logoFloat*.8;
      object.rotation.y=Math.sin(state.time*.42*state.moleculeSpeed+phase)*.16;
      object.rotation.z=Math.sin(state.time*.35*state.moleculeSpeed+phase)*.09;
    }

  }};
}
