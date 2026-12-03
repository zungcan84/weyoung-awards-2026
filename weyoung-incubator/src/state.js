export const state = {
  running:true, energy:.65, time:0, pulse:0, speed:1,
  conveyorSpeed:.32, conveyorDistance:0,
  bubbleSpeed:1, bubbleSize:1, bubbleCount:150,
  flowSpeed:1, moleculeSpeed:1,
  liquidLevel:2.22, waveAmplitude:.055, waveSpeed:1,
  liquidFresnel:.16, liquidFoam:.25,
};
export function tick(dt) {
  if(!state.running) return;
  const step=dt*state.speed;
  state.time+=step*(.35+state.energy*1.3);
  if(typeof state.logoFlowTime==='number')state.logoFlowTime+=step*(.35+state.energy*1.3)*state.logoFlowSpeed;
  state.conveyorDistance+=step*state.conveyorSpeed;
  state.pulse=Math.max(0,state.pulse-step*.6);
}
