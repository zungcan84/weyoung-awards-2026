import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {materials as M,mesh,cylinder,sphere,rod} from './materials.js';

const RUN=5.6, HALF=RUN/2, SPACING=RUN/5;
const curtainMaterial=new T.MeshStandardMaterial({color:'#34383b',roughness:.8,side:T.DoubleSide});
const screenBezel=new T.MeshStandardMaterial({color:'#181d23',roughness:.3,metalness:.3});
const cap=(n,a,b)=>Math.max(a,Math.min(b,n));

function box(g,pos,size,mat=M.white,rounded=false) {
  return mesh(rounded?new RoundedBoxGeometry(...size,3,.07):new T.BoxGeometry(...size),mat,g,pos);
}
function screen(parent,x,line,kind) {
  // Canvas is only the small information texture mounted on real 3D geometry.
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=288;
  const ctx=canvas.getContext('2d'), texture=new T.CanvasTexture(canvas);
  texture.colorSpace=T.SRGBColorSpace;
  box(parent,[x,1.66,.65],[1.02,.6,.07],screenBezel,true);
  const plane=mesh(new T.PlaneGeometry(.9,.506),new T.MeshBasicMaterial({map:texture,toneMapped:false}),parent,[x,1.66,.689]);
  plane.name=`${line} machine display`;
  let last='';
  return {canvas,texture,update(state,count,active) {
    const status=!state.running||state.speed===0||state.conveyorSpeed===0?'PAUSED':active?'PROCESSING':'READY';
    const signature=[status,count,state.energy.toFixed(2),state.conveyorSpeed.toFixed(2),state.speed.toFixed(2)].join();
    if(signature===last)return;last=signature;
    ctx.fillStyle='#101a20';ctx.fillRect(0,0,512,288);
    ctx.font='bold 24px monospace';ctx.fillStyle='#a4b4bd';ctx.fillText(`WY / ${line}  •  ${kind}`,25,40);
    ctx.fillStyle=status==='PAUSED'?'#6979f2':'#35ff80';ctx.beginPath();ctx.arc(35,81,7,0,7);ctx.fill();
    ctx.font='bold 23px monospace';ctx.fillText(status,56,89);
    ctx.fillStyle='#ffffff';ctx.font='bold 68px monospace';ctx.fillText(String(count).padStart(4,'0'),24,168);
    ctx.font='18px monospace';ctx.fillStyle='#94a5ae';ctx.fillText('PROCESSED',250,158);
    ctx.fillStyle='#334149';ctx.fillRect(25,191,462,8);
    ctx.fillStyle='#0ce45b';ctx.fillRect(25,191,462*state.energy,8);
    ctx.fillStyle='#c3d1d8';ctx.font='18px monospace';
    ctx.fillText(`ENERGY ${Math.round(state.energy*100)}%`,25,238);
    ctx.fillText(`BELT ${(state.conveyorSpeed*state.speed).toFixed(2)} m/s`,260,238);
    texture.needsUpdate=true;plane.userData.status=status;plane.userData.count=count;
  }};
}

function enclosure(parent,x,direction,isReceiver,line) {
  const group=new T.Group();group.position.x=x;parent.add(group);
  group.name=isReceiver?'Receiving machine':'Covered feeder';
  const length=1.86, width=1.28;
  const height=isReceiver?2.13:1.67;
  // Opaque sides, roof, back and undertray enclose the teleport position.
  box(group,[0,height-.15,0],[length,.3,width],M.white,true);
  for(const z of [-.58,.58]) box(group,[0,1.17,z],[length,.93,.12],M.white,true);
  box(group,[direction*.88,1.18,0],[.12,.92,width],M.white,true);
  box(group,[0,.78,0],[length,.1,width],M.dark);
  if(isReceiver) {
    box(group,[0,1.75,.58],[length,.62,.13],M.white,true);
    box(group,[0,1.75,-.58],[length,.62,.13],M.white,true);
  }
  for(const dx of [-.7,.7])for(const z of [-.48,.48]) {
    cylinder(group,[dx,.39,z],.045,.7);
    cylinder(group,[dx,.05,z],.12,.08,M.dark);
  }
  // Dark throat behind the curtain makes the hidden chamber legible.
  const mouthX=-direction*.94, top=1.58, bottom=.835;
  for(const z of [-.51,.51])box(group,[mouthX,1.2,z],[.11,.85,.09],M.chrome);
  box(group,[mouthX,top+.02,0],[.12,.09,1.12],M.chrome);
  // A second opaque inner light-trap hides the reset even when another item holds the outer curtain open.
  box(group,[-direction*.5,1.22,0],[.045,.78,1.08],curtainMaterial);
  const curtains=[];
  for(let i=0;i<8;i++) {
    const pivot=new T.Group();pivot.position.set(mouthX,top,-.455+i*.13);group.add(pivot);
    const strip=box(pivot,[0,-(top-bottom)/2,0],[.035,top-bottom,.145],curtainMaterial);
    strip.name='Opaque hinged curtain';curtains.push(pivot);
    cylinder(group,[mouthX,top+.02,pivot.position.z],.032,.1,M.chrome).rotation.x=Math.PI/2;
  }
  for(let i=0;i<5;i++)box(group,[.3+i*.08,1.11,.648],[.025,.16,.012],M.dark);
  const lamp=sphere(group,[-.63,height+.06,0],.07,M.glow);
  cylinder(group,[-.63,height-.005,0],.09,.04,M.chrome);
  const display=isReceiver?screen(group,0,line,'RECEIVE'):null;
  return {group,curtains,display,lamp,mouth:x+mouthX,direction};
}

export function createConveyors(parent,logoGeometry) {
  const group=new T.Group();group.name='Conveyor systems';parent.add(group);
  const lines=[];
  for(const side of [-1,1]) {
    const root=new T.Group();root.position.set(side*7.2,0,-2.8);
    root.name=side<0?'Băng chuyền trái':'Băng chuyền phải';root.userData.specimen='conveyor';group.add(root);
    box(root,[0,.72,0],[6.8,.14,.86],M.chrome,true);
    box(root,[0,.805,0],[6.75,.04,.73],M.dark);
    const rollers=[];
    for(let i=0;i<36;i++) {
      const r=cylinder(root,[-3.3+i*(6.6/35),.79,0],.053,.77);
      r.rotation.x=Math.PI/2;rollers.push(r);
    }
    for(const x of [-2.1,0,2.1])for(const z of [-.32,.32]) {
      cylinder(root,[x,.36,z],.04,.7);cylinder(root,[x,.04,z],.12,.05,M.chrome);
    }
    const feeder=enclosure(root,-side*2.72,-side,false,side<0?'L-01':'R-02');
    const receiver=enclosure(root,side*2.72,side,true,side<0?'L-01':'R-02');
    // Width of each item is ~.9; reset centers at ±2.8 are fully inside the 1.86m chambers.
    const items=[];
    for(let i=0;i<5;i++) {
      const item=mesh(logoGeometry,i%2?M.blue:M.green,root,[0,.86,0]);
      item.scale.setScalar(.16);item.name=`Conveyor specimen ${i+1}`;items.push(item);
    }
    const travel={count:0};
    lines.push({root,side,items,rollers,feeder,receiver,travel});
  }
  function update(state) {
    for(const line of lines) {
      const {side,items,rollers,feeder,receiver}=line;
      let count=0;
      items.forEach((item,i)=>{
        const travel=state.conveyorDistance+i*SPACING;
        const phase=T.MathUtils.euclideanModulo(travel,RUN);
        item.position.x=side*(-HALF+phase);
        count+=Math.max(0,Math.floor(travel/RUN));
        item.userData.phase=phase;
      });
      line.travel.count=count;
      rollers.forEach(r=>r.rotation.y=-side*state.conveyorDistance/.053);
      for(const machine of [feeder,receiver]) {
        const nearest=Math.min(...items.map(item=>Math.abs(item.position.x-machine.mouth)));
        const contact=cap(1-nearest/.62,0,1);
        machine.curtains.forEach((strip,i)=>{
          // Hinged strips are driven by the actual item's position, never a free-running sine.
          const lateral=1-Math.abs(i-3.5)/5;
          strip.rotation.z=side*contact*.62*lateral;
        });
        machine.display?.update(state,count,contact>.05);
        machine.lamp.scale.setScalar(.92+contact*.15);
      }
    }
  }
  return {group,lines,update,runLength:RUN,halfLength:HALF};
}
