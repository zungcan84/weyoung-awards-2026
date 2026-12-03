import * as T from 'three';
import {palette} from '../appearance.js';

export const fluidDefaults=Object.freeze({
  logoFlowSpeed:.55,logoFlowScale:1,logoFlowBlend:1,logoFlowSoftness:.6,logoFlowDepth:.75,
  logoFlowGreen:palette.green,logoFlowBlue:'#17476a',
});

export const fluidControls=[
  ['logoFlowSpeed','Tốc độ màu chảy',0,2,.01],
  ['logoFlowScale','Tỉ lệ mảng màu',.3,2.5,.05],
  ['logoFlowBlend','Lượng màu bên trong',0,1,.01],
  ['logoFlowSoftness','Độ hòa mềm của màu',.1,1,.01],
  ['logoFlowDepth','Chiều sâu dòng màu',0,1.5,.05],
];
export const fluidColors=[['logoFlowGreen','Màu dòng sáng'],['logoFlowBlue','Màu dòng sâu']];

export function createFluidUniforms() {
  const uniforms={uFluidTime:{value:0},uFluidScale:{value:1},uFluidBlend:{value:1},
    uFluidSoftness:{value:.6},uFluidDepth:{value:.75},
    uFluidGreen:{value:new T.Color(fluidDefaults.logoFlowGreen)},uFluidBlue:{value:new T.Color(fluidDefaults.logoFlowBlue)}};
  return {uniforms,update(state){
    uniforms.uFluidTime.value=state.logoFlowTime;
    uniforms.uFluidScale.value=state.logoFlowScale;
    uniforms.uFluidBlend.value=state.logoFlowBlend;
    uniforms.uFluidSoftness.value=state.logoFlowSoftness;
    uniforms.uFluidDepth.value=state.logoFlowDepth;
    uniforms.uFluidGreen.value.set(state.logoFlowGreen);uniforms.uFluidBlue.value.set(state.logoFlowBlue);
  }};
}

// Object-space, advected color volume. Sample along the view ray so the pattern has
// depth/parallax while the supplied SVG outline and its apertures stay unchanged.
export const fluidGLSL=/* glsl */`
  uniform float uFluidTime,uFluidScale,uFluidBlend,uFluidSoftness,uFluidDepth;
  uniform vec3 uFluidGreen,uFluidBlue;
  float fluidHash(vec3 p){
    p=fract(p*.3183099+vec3(.17,.31,.49));p*=17.;
    return fract(p.x*p.y*p.z*(p.x+p.y+p.z));
  }
  float fluidNoise(vec3 p){
    vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(mix(fluidHash(i),fluidHash(i+vec3(1,0,0)),f.x),
      mix(fluidHash(i+vec3(0,1,0)),fluidHash(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(fluidHash(i+vec3(0,0,1)),fluidHash(i+vec3(1,0,1)),f.x),
      mix(fluidHash(i+vec3(0,1,1)),fluidHash(i+vec3(1,1,1)),f.x),f.y),f.z);
  }
  vec3 fluidLayer(vec3 p){
    float t=uFluidTime;
    p*=uFluidScale*.74;
    // Slow opposing currents stretch and fold broad patches without sliding a flat UV texture.
    vec3 warp=vec3(sin(p.y*1.2+t*.36),sin(p.x*.85-p.z*.7-t*.27),cos(p.x*.7+p.y*.8+t*.23));
    p+=warp*.6;
    float eddy=fluidNoise(p*.85+vec3(t*.11,-t*.08,t*.065));
    float swell=sin(p.y*1.2+p.x*.55-t*.38+(eddy-.5)*3.1)*.5+.5;
    float blend=smoothstep(.5-uFluidSoftness*.42,.5+uFluidSoftness*.42,swell);
    vec3 deep=mix(uFluidBlue*.42,uFluidBlue,eddy*.7+.3);
    vec3 bright=mix(uFluidGreen*.6,uFluidGreen,fluidNoise(p*.65-vec3(t*.07,0,t*.09)));
    return mix(deep,bright,blend);
  }
  vec3 fluidVolume(vec3 p,vec3 viewDirection){
    vec3 integrated=vec3(0.);
    for(int layer=0;layer<4;layer++){
      float depth=(float(layer)+.5)*.25*uFluidDepth;
      integrated+=fluidLayer(p-viewDirection*depth)*.25;
    }
    return integrated;
  }
`;
