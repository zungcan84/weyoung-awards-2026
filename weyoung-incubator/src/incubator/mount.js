import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {materials as M,mesh,torus,rod,sphere} from '../materials.js';
import {cylinder} from './hardware.js';

function disk(parent,position,radius,depth,material) {
  const part=cylinder(parent,position,radius,depth,material);part.rotation.x=Math.PI/2;return part;
}

export function createRearMount(parent) {
  const root=new T.Group();root.name='Ngàm treo & module phía sau';root.userData.specimen='mount';parent.add(root);
  // The pedestal has become a rear wall flange. No foot, horizontal platform or wall plane.
  disk(root,[0,0,-3.32],1.87,.12,M.dark);
  disk(root,[0,0,-3.22],1.82,.16,M.white);
  torus(root,[0,0,-3.12],1.78,.048,M.chrome);
  torus(root,[0,0,-3.115],1.62,.021,M.glow);
  disk(root,[0,0,-2.98],.65,.36,M.chrome);
  for(let i=0;i<5;i++)torus(root,[0,0,-3.13+i*.06],.65,.018,M.chrome);
  disk(root,[0,0,-2.82],.36,.07,M.dark);
  for(let i=0;i<8;i++) {
    const a=i*Math.PI/4,x=Math.cos(a)*1.69,y=Math.sin(a)*1.69;
    disk(root,[x,y,-3.105],.045,.03,M.chrome);
    mesh(new T.BoxGeometry(.042,.009,.004),M.dark,root,[x,y,-3.087]);
  }
  // Three clamps meet the actual rear sphere surface, r² + z² = R².
  const rearZ=-Math.sqrt(2.85**2-1.52**2);
  for(let i=0;i<3;i++) {
    const a=.4+i*Math.PI*2/3,c=Math.cos(a),s=Math.sin(a);
    rod(root,[c*1.28,s*1.28,-3.13],[c*1.52,s*1.52,rearZ],.085,M.chrome);
    rod(root,[c*1.28,s*1.28,-3.13],[c*1.4,s*1.4,-2.74],.13,M.white);
    const pad=sphere(root,[c*1.52,s*1.52,rearZ],.16,M.dark);pad.scale.z=.35;
    torus(root,[c*1.28,s*1.28,-3.095],.14,.023,M.chrome);
  }
  const pumps=new T.Group();pumps.name='Bơm gắn ngàm treo';root.add(pumps);
  function pump(x,y,width) {
    const g=new T.Group();g.position.set(x,y,-3.48);pumps.add(g);
    mesh(new RoundedBoxGeometry(width,.72,.55,4,.09),M.white,g);
    mesh(new RoundedBoxGeometry(width-.18,.18,.025,3,.025),M.dark,g,[0,.05,.29]);
    for(let i=0;i<5;i++)mesh(new T.BoxGeometry(.085,.065,.013),M.glow,g,[-.26+i*.13,.05,.31]);
    for(const side of [-1,1])rod(g,[side*width*.32,-.34,0],[side*width*.32,-.34,.4],.04,M.chrome);
    return g;
  }
  pump(-1.3,.65,1.05);pump(1.24,-.2,1.63);
  const outputs=[[-1.3,1.19,-3.48],[.74,.34,-3.48],[1.24,.34,-3.48],[1.74,.34,-3.48]];
  for(const [x,y,z] of outputs){cylinder(root,[x,y-.1,z],.13,.22,M.chrome);const ring=torus(root,[x,y,z],.13,.018,M.glow);ring.rotation.x=Math.PI/2;}
  const returns=[[-1.57,.14,-3.48],[-1.03,.14,-3.48]];
  for(const [x,y,z] of returns)cylinder(root,[x,y+.08,z],.12,.18,M.chrome);
  return {root,pumps,outputs,returns};
}

export function createMonitorArm(parent,screen,anchor,elbow) {
  const root=new T.Group();root.name=`Tay đỡ · ${screen.root.name}`;parent.add(root);
  // Rigid two-link arm, shoulder and elbow bearings, and a ball head at the screen back.
  screen.root.updateMatrix();
  const tip=new T.Vector3(0,0,-.32).applyMatrix4(screen.root.matrix).toArray();
  const points=[anchor,elbow,tip];
  for(let i=0;i<2;i++) {
    const a=new T.Vector3(...points[i]),b=new T.Vector3(...points[i+1]);
    rod(root,a.toArray(),b.toArray(),.075,M.chrome);
    rod(root,a.clone().lerp(b,.08).toArray(),a.clone().lerp(b,.75).toArray(),.12,M.white);
  }
  for(const p of points) {
    disk(root,p,.19,.17,M.chrome);disk(root,[p[0],p[1],p[2]+.09],.14,.035,M.white);
    disk(root,[p[0],p[1],p[2]+.115],.046,.025,M.dark);
  }
  const cablePoints=points.map((p,i)=>new T.Vector3(p[0],p[1]-.13,p[2]-(i===2?0:.16)));
  cablePoints.splice(1,0,new T.Vector3((anchor[0]+elbow[0])/2,(anchor[1]+elbow[1])/2-.23,(anchor[2]+elbow[2])/2-.12));
  const curve=new T.CatmullRomCurve3(cablePoints);
  mesh(new T.TubeGeometry(curve,48,.029,8,false),M.dark,root);
  return {root,anchor:new T.Vector3(...anchor),tip:new T.Vector3(...tip),points};
}
