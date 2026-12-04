import {fluidDefaults} from './logo-fluid.js';
export const chamber=Object.freeze({radius:2.85,innerRadius:2.77,center:[0,0,0],maxBubbles:240});

export function initializeIncubatorState(state) {
  Object.assign(state,{
    running:true,energy:.65,liquidLevel:1.85,waveAmplitude:.035,
    waveSpeed:1,bubbleCount:180,bubbleSize:1,bubbleSpeed:.8,
    liquidFresnel:.16,liquidFoam:.18,
    logoFloat:.1,logoSwing:.12,monitorBrightness:1,alertThreshold:.85,
    rigTilt:-18,rigPitch:8,
    logoGlow:2.8,logoScatter:1.1,logoDensity:2.3,logoPearl:.65,
    bloomStrength:.4,bloomRadius:.55,bloomThreshold:1.8,
    ...fluidDefaults,logoFlowTime:0,
  });
}

export const incubatorViews={
  overview:{position:[5.2,3.1,19],target:[0,.15,0]},
  core:{position:[3.5,1.8,11.5],target:[0,0,0]},
  reactor:{position:[4.6,7.2,12.4],target:[.4,2.3,0]},
  monitor:{position:[-4.8,1.1,7.6],target:[-4.45,-.3,.5]},
  energy:{position:[7,1.8,8],target:[4.3,1.1,.2]},
  mount:{position:[7,2.5,-10.5],target:[0,0,-2.65]},
};
