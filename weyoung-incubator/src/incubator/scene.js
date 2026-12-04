import * as T from 'three';
import {state} from '../state.js';
import {createVessel} from './vessel.js';
import {createSpecimen} from './specimen.js';
import {createConduits} from './conduits.js';
import {createMonitor} from './monitors.js';
import {createRearMount,createMonitorArm} from './mount.js';
import {initializeIncubatorState,chamber,incubatorViews} from './state.js';
import defaultPreset from './default-preset.json';
import {fluidControls,fluidColors} from './logo-fluid.js';

export async function createIncubator(scene) {
  initializeIncubatorState(state);
  const root=new T.Group();root.name='Incubator · cụm treo chéo';scene.add(root);
  const vessel=createVessel(root,state),specimen=await createSpecimen(root),mount=createRearMount(root);
  const conduits=createConduits(root,mount);
  const monitors=new T.Group();monitors.name='Monitor & tay đỡ gắn ngàm';root.add(monitors);
  const screens=[
    createMonitor(monitors,{name:'Monitor nuôi cấy',position:[-4.35,-1.35,.55],width:2.6,rotation:.2,roll:.1,kind:'culture'}),
    createMonitor(monitors,{name:'Monitor năng lượng',position:[4.2,1.55,.3],width:2.4,rotation:-.12,roll:.08,kind:'energy'}),
  ];
  const arms=[
    createMonitorArm(monitors,screens[0],[-1.65,-.5,-3.2],[-3.55,-1.1,-1.6]),
    createMonitorArm(monitors,screens[1],[1.6,.65,-3.2],[3.45,1.25,-1.55]),
  ];
  const logo={group:specimen.root,uniforms:vessel.uniforms,bubbles:vessel.bubbles,update:()=>{}};
  function pose(){root.rotation.z=T.MathUtils.degToRad(state.rigTilt);root.rotation.x=T.MathUtils.degToRad(state.rigPitch);}
  pose();root.updateMatrixWorld(true);
  const views=structuredClone(incubatorViews);
  const savedCamera=defaultPreset.settings.folders['06 · Camera'].folders;
  views.overview={
    position:['X','Y','Z'].map(axis=>savedCamera['Vị trí camera'].controllers[axis]),
    target:['X','Y','Z'].map(axis=>savedCamera['Điểm nhìn'].controllers[axis]),
  };
  // Focus targets are measured from the mounted monitor assemblies after the diagonal rig pose.
  for(const [i,name] of ['monitor','energy'].entries()) {
    const target=screens[i].root.getWorldPosition(new T.Vector3());
    views[name]={target:target.toArray(),position:target.clone().add(new T.Vector3(i?2:1,1,7.8)).toArray()};
  }
  const lab={root,vessel,specimen,mount,conduits,screens,arms,
    update(state){pose();vessel.update(state);specimen.update(state);conduits.update(state);screens.forEach(screen=>screen.update(state));},
    metadata:{
      id:'weyoung-incubator',title:'Incubator',openPanel:false,
      defaultSettings:defaultPreset.settings,
      opticalColors:fluidColors,
      optionalControllers:[{path:['04 · Vật liệu','Logo · xuyên sáng & phát quang'],controllers:[...fluidControls.map(c=>c[1]),...fluidColors.map(c=>c[1])]}],
      views:{'Toàn cảnh':'overview','Logo trong bình':'core','Khớp & ống năng lượng':'reactor','Monitor nuôi cấy':'monitor','Monitor năng lượng':'energy','Ngàm phía sau':'mount'},
      liquidRange:[-2.5,2.5],maxBubbles:chamber.maxBubbles,
      extraControls:[
        ['rigTilt','Góc nghiêng cụm (°)',-45,45,1],
        ['rigPitch','Ngả trước / sau (°)',-30,30,1],
        ['logoFloat','Biên độ lơ lửng',0,.3,.005],
        ['logoSwing','Góc dao động logo',0,.5,.01],
        ['monitorBrightness','Sáng màn hình',.2,1.5,.05],
        ['alertThreshold','Ngưỡng alert năng lượng',.25,1,.01],
      ],
      opticalControls:[
        ['logoGlow','Phát sáng bên trong',0,6,.05],
        ['logoScatter','Tán xạ dưới bề mặt',0,3,.05],
        ['logoDensity','Mật độ vật liệu',.2,5,.05],
        ['logoPearl','Ánh xanh giao thoa',0,1,.01],
        ['bloomStrength','Quầng sáng',0,1.5,.01],
        ['bloomRadius','Độ lan quầng sáng',0,1,.01],
        ['bloomThreshold','Ngưỡng quầng sáng',.5,4,.05],
        ...fluidControls,
      ],
    },
  };
  return {logo,lab,views};
}
