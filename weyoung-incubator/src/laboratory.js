import * as T from 'three';
import {createConveyors} from './conveyors.js';
import {materials as M,mesh,sphere,cylinder,torus,pipe,rod} from './materials.js';
export function createLaboratory(scene,logo){
 const flows=[],spinners=[];const root=new T.Group();scene.add(root);
 function group(pos,id){const g=new T.Group();g.position.set(...pos);g.userData.specimen=id;root.add(g);return g}
 function flask(parent,pos,r,color){const g=new T.Group();g.position.set(...pos);parent.add(g);sphere(g,[0,r,0],r,M.glass);const liquid=sphere(g,[0,r*.78,0],r*.9,color);liquid.scale.y=.68;cylinder(g,[0,r*1.95,0],r*.18,r*.8,M.glass);cylinder(g,[0,r*2.34,0],r*.23,.045,M.chrome);torus(g,[0,r*.16,0],r*.52,.025,M.chrome).rotation.x=Math.PI/2;return g}
 function flow(points,color){const curve=pipe(root,points,.068,M.glass);pipe(root,points,.022,color);const dots=Array.from({length:15},(_,i)=>sphere(root,[0,0,0],.037,color));flows.push({curve,dots})}
 // Large ribbon loops, with separate polished metal and luminous bands.
 for(const side of [-1,1]){const g=group([side*4.05,2.1,-.8],'molecules');g.rotation.y=side*.22;g.rotation.z=side*.3;for(let k=0;k<3;k++){const ring=torus(g,[0,0,(k-1)*.19],2.05,.1,k===1?M.dark:k===0?M.blue:M.green);ring.scale.x=.74}
 const stand=group([side*4.05,0,-.8],'molecules');
 stand.name=side<0?'Vòng trái + chân đỡ':'Vòng phải + chân đỡ';
 stand.add(g);g.position.set(0,2.1,0);
 mesh(new T.BoxGeometry(1.15,.14,.9),M.white,stand,[0,.07,0]);
 for(const x of [-.25,.25])rod(stand,[x,.14,0],[x,.48,0],.04,M.chrome);
 }
 const ribbon=group([0,0,0],'molecules');ribbon.name='Dải cong trái + giá đỡ';
 const ribbonPoints=[];for(let i=0;i<=130;i++){const t=i/130;const x=-9+t*6; ribbonPoints.push([x,.45+(Math.sin(t*Math.PI*3.6)+1)*.65,2.7-Math.cos(t*Math.PI*3.6)*.55])}pipe(ribbon,ribbonPoints,.11,M.blue);pipe(ribbon,ribbonPoints.map(p=>[p[0],p[1]+.13,p[2]]),.08,M.green);
 for(const i of [0,36,72,110,130]) {
   const [x,y,z]=ribbonPoints[i];
   cylinder(ribbon,[x,.055,z],.16,.11,M.chrome);
   rod(ribbon,[x,.1,z],[x,y-.07,z],.032,M.chrome);
   sphere(ribbon,[x,y-.07,z],.065,M.chrome);
 }
 // Tall reaction vessel and plumbing.
 const reactor=group([-2.5,0,-2.3],'reactor');cylinder(reactor,[0,1.7,0],.12,3.4);cylinder(reactor,[0,.12,0],.65,.15,M.white);flask(reactor,[0,3.65,0],.78,M.green);cylinder(reactor,[0,3.61,0],.13,.18,M.chrome);torus(reactor,[0,3.7,0],.28,.035,M.chrome).rotation.x=Math.PI/2;for(const y of [3.5,3.7,5.37])cylinder(reactor,[0,y,0],.27,.12);flask(reactor,[-1.5,3.6,.1],.33,M.blue);
 flow([[-1.6,3.95,0],[-1.9,4.5,-.2],[-1.55,5.4,-1.4],[-.6,5.6,-1.5],[.05,4.8,-.9],[.1,3.95,0]],M.green);
 flow([[1.5,3.95,0],[1.55,4.6,-.4],[.8,5.05,-1.5],[.8,6.45,-2],[1.7,6.9,-2],[2.45,6.4,-2.2],[3,5.15,-2.6]],M.blue);
 flow([[-2.5,5.47,-2.3],[-2.3,6.4,-2.3],[-1.5,6.7,-2.3],[-.4,6.3,-2.3],[.05,5.4,-2.1],[.1,3.95,0]],M.green);
 const heart=sphere(root,[-1.5,6.7,-2.3],.3,M.glass);const hg=new T.Group();hg.position.copy(heart.position);root.add(hg);const hs=new T.Shape();hs.moveTo(0,-.18);hs.bezierCurveTo(-.5,.1,-.2,.4,0,.18);hs.bezierCurveTo(.2,.4,.5,.1,0,-.18);mesh(new T.ExtrudeGeometry(hs,{depth:.08,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3,steps:1}),M.green,hg);
 const tower=group([3,0,-2.6],'reactor');cylinder(tower,[0,2.1,0],.12,4.2);cylinder(tower,[0,.12,0],.6,.15,M.white);for(let i=0;i<3;i++){const s=sphere(tower,[0,3.5+i*.7,0],.48-i*.07,M.chrome);s.scale.set(1,.75,1);cylinder(tower,[0,3.8+i*.7,0],.18,.15)}sphere(tower,[0,5.55,0],.28,M.white);for(const x of [-.085,.085])sphere(tower,[x,5.61,.25],.035,M.dark);const smile=[];for(let i=0;i<=20;i++){const t=Math.PI+i/20*Math.PI;smile.push([Math.cos(t)*.14,5.48+Math.sin(t)*.08,.25])}pipe(tower,smile,.012,M.dark);
 flow([[3,4.75,-2.6],[4,5.4,-2.6],[4.6,4.9,-2.6],[4.7,3.9,-2.6]],M.green);sphere(root,[4.7,3.7,-2.6],.27,M.glass);

 // Blue star specimen on the high circulation loop.
 const starGroup=group([1.7,6.9,-2],'reactor');sphere(starGroup,[0,0,0],.31,M.glass);const starShape=new T.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.1:.23;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?starShape.lineTo(x,y):starShape.moveTo(x,y)}starShape.closePath();mesh(new T.ExtrudeGeometry(starShape,{depth:.08,bevelEnabled:true,bevelSize:.018,bevelThickness:.018,bevelSegments:2}),M.blue,starGroup,[0,0,.12]);
 // Sweeping specimen track across the right of the laboratory.
 const trackStand=group([0,0,0],'molecules');trackStand.name='Dải cong phải + giá đỡ';
 const track=[];for(let i=0;i<=90;i++){const t=i/90;track.push([3.9+t*4.9,.48+Math.pow(2*t-1,4)*1.7,1.55+Math.sin(t*Math.PI)*.7])}pipe(trackStand,track,.085,M.dark);pipe(trackStand,track.map(p=>[p[0],p[1]+.07,p[2]+.1]),.07,M.blue);pipe(trackStand,track.map(p=>[p[0],p[1]+.07,p[2]-.1]),.07,M.green);
 for(const i of [0,22,45,68,90]) {
   const [x,y,z]=track[i];cylinder(trackStand,[x,.06,z],.16,.12,M.chrome);
   rod(trackStand,[x,.12,z],[x,y-.05,z],.035,M.chrome);
   rod(trackStand,[x,y-.05,z-.14],[x,y-.05,z+.14],.04,M.chrome);
 }
 // Plumbing for suspended satellite vessels and condensers.
 pipe(root,[[-4,4.38,-2.2],[-4,4.85,-2.2],[-3.3,4.95,-2.3],[-2.5,4.95,-2.3]],.05,M.glass);
 pipe(root,[[-2.4,5.65,-2.3],[-2.3,5.6,-2.3],[-2.5,5.47,-2.3]],.035,M.chrome);
 rod(root,[3,5,-2.6],[3.8,5,-2.6],.035,M.chrome);
 rod(root,[-1.7,3.2,-2.2],[-2.5,3.2,-2.3],.035,M.chrome);
 cylinder(tower,[0,5.27,0],.055,.25,M.chrome);
 // Spring condensers.
 for(const [x,y,z] of [[-3.7,5.65,-2.3],[3.8,5,-2.6],[-3,3.2,-2.2]]){const pts=[];for(let i=0;i<=180;i++){const t=i/180;pts.push([x+t*1.3,y+Math.sin(t*Math.PI*12)*.15,z+Math.cos(t*Math.PI*12)*.15])}pipe(root,pts,.025,M.chrome)}
 // DNA strand with paired spheres and connecting rods.
 const dna=group([5.4,1.6,-.4],'molecules');dna.rotation.z=-.4;for(let i=0;i<22;i++){const t=i*.38,y=(i-11)*.15;const a=[Math.cos(t)*.55,y,Math.sin(t)*.55],b=[-a[0],y,-a[2]];sphere(dna,a,.12,M.dna);sphere(dna,b,.12,M.dna);rod(dna,a,b,.018,i%2?M.blue:M.chrome)}spinners.push(dna);
 // The helix rotates on a visible axle between two bearing blocks.
 rod(dna,[0,-1.9,0],[0,1.9,0],.035,M.chrome);
 const dnaStand=group([5.4,0,-.4],'molecules');dnaStand.name='Chuỗi phân tử + giá đỡ';
 dnaStand.add(dna);dna.position.set(0,2.02,0);
 cylinder(dnaStand,[0,.09,0],.8,.18,M.white);
 rod(dnaStand,[-.74,.18,0],[-.74,.27,0],.06,M.chrome);
 rod(dnaStand,[1.05,.18,0],[1.05,3.77,0],.05,M.chrome);
 rod(dnaStand,[1.05,3.77,0],[.74,3.77,0],.05,M.chrome);
 sphere(dnaStand,[-.74,.27,0],.1,M.chrome);sphere(dnaStand,[.74,3.77,0],.1,M.chrome);
 // Orbital chemistry station in foreground.
 const molecular=group([.3,0,4.2],'molecules');molecular.name='Vòng bình phản ứng + chân';for(let i=0;i<4;i++){const a=i*Math.PI/2,x=Math.cos(a)*1.6,z=Math.sin(a)*1.6;cylinder(molecular,[x,.16,z],.04,.32,M.chrome);cylinder(molecular,[x,.035,z],.12,.07,M.chrome);}torus(molecular,[0,.35,0],1.6,.04).rotation.x=Math.PI/2;for(let i=0;i<8;i++){const a=i/8*Math.PI*2;flask(molecular,[Math.cos(a)*1.6,.3,Math.sin(a)*1.6],.31,i%2?M.blue:M.green)}
 // Glass terrarium and chrome feet.
 const orb=group([-5.5,0,3.7],'reactor');sphere(orb,[0,1.35,0],1.05,M.glass);cylinder(orb,[0,2.43,0],.25,.2);cylinder(orb,[0,2.57,0],.31,.1);for(let i=0;i<3;i++){const a=i/3*Math.PI*2;rod(orb,[Math.cos(a)*.55,.8,Math.sin(a)*.55],[Math.cos(a)*.85,.08,Math.sin(a)*.85],.08);sphere(orb,[Math.cos(a)*.85,.08,Math.sin(a)*.85],.12,M.chrome)}const orbs=[];for(let i=0;i<12;i++){const a=i*2.4;const s=sphere(orb,[Math.sin(a)*.55,.7+(i%4)*.32,Math.cos(a)*.55],.11,i%3===0?M.white:i%2?M.blue:M.green);orbs.push(s)}
 const conveyors=createConveyors(root,logo.group.children[0].geometry);
 // Test tube racks.
 for(const [x,z] of [[-6,-4],[6,3.1]]){const rack=group([x,0,z],'reactor');for(const y of [.15,.65]){mesh(new T.BoxGeometry(2.2,.05,.6),M.chrome,rack,[0,y,0])}for(const x of [-1,1])for(const z of [-.25,.25])cylinder(rack,[x,.4,z],.025,.8);for(let i=0;i<9;i++){const x=-.88+i*.22;cylinder(rack,[x,.66,0],.075,1.05,M.glass);sphere(rack,[x,.15,0],.075,M.glass);const h=.3+(i%3)*.12;cylinder(rack,[x,.17+h/2,0],.05,h,i%2?M.green:M.blue);torus(rack,[x,1.19,0],.08,.012,M.chrome).rotation.x=Math.PI/2}}
 // Living plants in petri dishes.
 const plants=[];for(const [x,z,size] of [[3.55,3.25,1],[4.6,3.8,.7],[-2.6,4.6,.85]]){const g=group([x,0,z],'botanical');cylinder(g,[0,.1,0],.43,.17,M.glass);cylinder(g,[0,.16,0],.36,.07,M.soil);const plant=new T.Group();g.add(plant);rod(plant,[0,.2,0],[0,.9*size,0],.025,M.green);for(const side of [-1,1]){const leaf=sphere(plant,[side*.14,.75*size,0],.2,M.green);leaf.scale.set(1,.28,.52);leaf.rotation.z=side*.45}plants.push(plant)}
 // Specimen jars on a three-step display.
 const jars=group([6.1,0,1.05],'reactor');for(let i=0;i<4;i++){mesh(new T.BoxGeometry(.65,.2+i*.13,.65),M.white,jars,[(i-1.5)*.78,.1+i*.065,0]);cylinder(jars,[(i-1.5)*.78,.55+i*.13,0],.25,.7,M.glass);cylinder(jars,[(i-1.5)*.78,.92+i*.13,0],.27,.07,M.chrome);for(let j=0;j<5;j++)sphere(jars,[(i-1.5)*.78+Math.sin(j*2)*.11,.4+i*.13+j*.1,Math.cos(j*2)*.08],.09,i%2?M.blue:M.green)}
 const plumbing=group([0,0,0],'reactor');plumbing.name='Hệ ống dẫn + phụ kiện';
 for(const object of [...root.children])if(!object.isGroup)plumbing.add(object);
 // The heart and star are mechanically supported by the same pipe system.
 plumbing.add(hg);plumbing.add(starGroup);
 return {root,conveyors,update(state){flows.forEach(({curve,dots},k)=>dots.forEach((d,i)=>d.position.copy(curve.getPointAt((i/dots.length+state.time*.12*state.flowSpeed+k*.13)%1))));conveyors.update(state);spinners.forEach(s=>s.rotation.y=state.time*.18*state.moleculeSpeed);plants.forEach((p,i)=>{p.rotation.z=Math.sin(state.time*1.4+i)*.055;p.scale.setScalar(1+state.pulse*.12)});orbs.forEach((s,i)=>{s.position.y=.7+(i%4)*.32+Math.sin(state.time+i)*.06})}};
}
