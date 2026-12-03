import {cylinder} from './hardware.js';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {materials as M,mesh} from '../materials.js';

const INK='#45ff90',DIM='#24884c',BLACK='#031009';
const rounded=(w,h,d,r=.08)=>new RoundedBoxGeometry(w,h,d,4,r);

function createTelemetry(kind) {
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=640;
  const ctx=canvas.getContext('2d');
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
  texture.anisotropy=4;
  const material=new T.MeshBasicMaterial({map:texture,toneMapped:false});
  const readouts={status:'ONLINE',temperature:37,pressure:1.02,energy:65,flow:2.1};
  let last=-Infinity,lastSignature='';
  function text(str,x,y,size=20,color=INK,weight=400) {
    ctx.fillStyle=color;ctx.font=`${weight} ${size}px "SFMono-Regular",Consolas,monospace`;ctx.fillText(str,x,y);
  }
  function line(x1,y1,x2,y2,color=DIM) {ctx.strokeStyle=color;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
  function draw(state) {
    const {time:t,energy:e,pulse:p}=state;
    const signature=[e,p,state.running,state.flowSpeed,state.monitorBrightness,state.alertThreshold].join('/');
    if(Math.abs(t-last)<.12&&signature===lastSignature)return;
    last=t;lastSignature=signature;
    Object.assign(readouts,{
      temperature:36.8+e*.48+Math.sin(t*.3)*.08,
      pressure:1+e*.045+p*.03,
      energy:Math.round(e*100),flow:(.9+e*2.4)*state.flowSpeed,
      status:!state.running?'HOLD':p>.12?'PULSE ACTIVE':e>state.alertThreshold?'HIGH ENERGY':e<.2?'LOW FLOW':'CULTURE STABLE',
    });
    ctx.fillStyle=BLACK;ctx.fillRect(0,0,1024,640);
    // Faint phosphor grid beneath a live signal; all status colors stay green.
    ctx.strokeStyle='#0a2415';ctx.lineWidth=1;
    for(let x=32;x<1000;x+=32){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,640);ctx.stroke();}
    for(let y=24;y<640;y+=32){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(1024,y);ctx.stroke();}
    text(kind==='culture'?'WY / INCUBATOR 01':'WY / ENERGY CONTROL',36,50,24,INK,600);
    text('LIVE',890,50,20);ctx.fillStyle=INK;ctx.beginPath();ctx.arc(872,42,5,0,Math.PI*2);ctx.fill();
    line(36,74,988,74);
    if(kind==='culture') {
      text('CULTURE VIABILITY',36,116,19,DIM);
      text((97.6+e*1.55+p*.2).toFixed(1),32,225,100,INK,500);text('%',305,220,39);
      text('GROWTH / REAL TIME',440,116,18,DIM);
      ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();
      for(let i=0;i<160;i++){
        const phase=i*.085-t*state.flowSpeed;
        const beat=Math.exp(-Math.pow((phase%(Math.PI*2)-3.1)*3.7,2));
        const y=205-Math.sin(phase)*8-beat*(50+e*30);
        if(i===0)ctx.moveTo(442,y);else ctx.lineTo(442+i*3.35,y);
      }ctx.stroke();
      line(36,265,988,265);
      for(const [x,label,value,unit] of [[36,'TEMPERATURE',readouts.temperature.toFixed(1),'°C'],[365,'PRESSURE',readouts.pressure.toFixed(2),'bar'],[694,'OXYGEN',(96+e*3).toFixed(1),'%']]) {
        text(label,x,310,19,DIM);text(value,x,370,43,INK,500);text(unit,x,405,18,DIM);
      }
      for(let i=0;i<36;i++){ctx.fillStyle=i<Math.round((.7+e*.3)*36)?INK:'#123420';ctx.fillRect(36+i*26.5,441,20,16);}
    } else {
      text('POWER DELIVERY',36,116,19,DIM);
      text(String(readouts.energy).padStart(2,'0'),32,221,100,INK,500);text('%',183,218,35);
      text('FLOW RATE',420,125,18,DIM);text(readouts.flow.toFixed(2)+' L/m',420,188,45,INK,500);
      text('4 CHANNELS / CONNECTED',420,229,19,DIM);
      for(let i=0;i<4;i++) {
        const y=285+i*46;const fraction=Math.min(1,e*(.8+i*.055)+p*.2);
        text('0'+(i+1),36,y+20,20);ctx.fillStyle='#123420';ctx.fillRect(110,y,710,19);
        ctx.fillStyle=INK;ctx.fillRect(110,y,710*fraction,19);text(Math.round(fraction*100)+'%',864,y+18,20);
      }
    }
    const alert=readouts.status!=='CULTURE STABLE'&&readouts.status!=='HOLD';
    ctx.fillStyle=alert?'#15582d':'#0b2e1a';ctx.beginPath();ctx.roundRect(28,500,968,64,9);ctx.fill();
    text((alert?'△ ALERT / ':'● ')+readouts.status,48,542,27,INK,600);
    text(state.running?'SYSTEM ONLINE':'SIMULATION PAUSED',36,607,18,DIM);
    text('T+ '+String(Math.floor(t)).padStart(5,'0')+' s',766,607,18,DIM);
    texture.needsUpdate=true;material.color.setScalar(state.monitorBrightness);
  }
  return {canvas,texture,material,readouts,draw};
}

export function createMonitor(parent,{name,position,width=2.7,rotation=0,roll=0,kind='culture'}) {
  const root=new T.Group();root.name=name;root.position.set(...position);root.rotation.set(0,rotation,roll);
  root.userData.specimen=kind==='culture'?'monitor':'energy';parent.add(root);
  // The screen is attached to the rear flange by its own articulated arm.
  const head=new T.Group();root.add(head);
  const h=width*.67;
  mesh(rounded(width,h,.42,.11),M.white,head);
  mesh(rounded(width-.2,h-.2,.04,.06),M.dark,head,[0,.015,.225]);
  const telemetry=createTelemetry(kind);
  const imageTexture=new T.TextureLoader().load(kind==='culture'?'assets/kv/monitor-left.jpg':'assets/kv/monitor-right.jpg');
  imageTexture.colorSpace=T.SRGBColorSpace;imageTexture.anisotropy=4;
  const displayMaterial=new T.MeshBasicMaterial({map:imageTexture,toneMapped:false});
  const display=mesh(new T.PlaneGeometry(width-.32,h-.33),displayMaterial,head,[0,.025,.25]);
  display.name='black-screen-green-telemetry';display.castShadow=false;
  const indicator=mesh(new T.SphereGeometry(.027,12,8),M.glow,head,[width*.38,-h*.44,.22]);
  for(const x of [-.18,-.06,.06]){const b=cylinder(head,[x,-h*.44,.216],.018,.02,M.dark);b.rotation.x=Math.PI/2;}
  // Back cover, ventilation, captive screws and the rear VESA mounting socket.
  mesh(rounded(width*.57,h*.63,.1,.06),M.white,head,[0,0,-.23]);
  for(let i=0;i<8;i++)mesh(new T.BoxGeometry(.38,.026,.012),M.dark,head,[-width*.28,-.22+i*.065,-.218]);
  for(const x of [-1,1])for(const y of [-1,1]){
    const screw=cylinder(head,[x*(width*.5-.11),y*(h*.5-.11),-.217],.027,.012,M.chrome);screw.rotation.x=Math.PI/2;
  }
  const socket=cylinder(head,[0,0,-.31],.17,.16,M.chrome);socket.rotation.x=Math.PI/2;
  return {root,display,telemetry,update(state){indicator.scale.setScalar(.85+state.energy*.25+state.pulse*.3);}};
}
