import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

export function createIncubatorEffects(renderer,scene,camera,state,logo) {
  const size=renderer.getSize(new T.Vector2());
  const target=new T.WebGLRenderTarget(size.x,size.y,{type:T.HalfFloatType,samples:4});
  const composer=new EffectComposer(renderer,target);
  const glowComposer=new EffectComposer(renderer,new T.WebGLRenderTarget(size.x,size.y,{type:T.HalfFloatType}));
  glowComposer.renderToScreen=false;
  glowComposer.addPass(new RenderPass(scene,camera));
  const bloom=new UnrealBloomPass(size,state.bloomStrength,state.bloomRadius,state.bloomThreshold);
  glowComposer.addPass(bloom);
  const mix=new ShaderPass({
    uniforms:{tDiffuse:{value:null},bloomTexture:{value:bloom.renderTargetsHorizontal[0].texture}},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform sampler2D tDiffuse,bloomTexture;varying vec2 vUv;void main(){vec4 base=texture2D(tDiffuse,vUv);gl_FragColor=vec4(base.rgb+texture2D(bloomTexture,vUv).rgb,base.a);}',
  });
  composer.addPass(new RenderPass(scene,camera));composer.addPass(mix);composer.addPass(new OutputPass());
  const dark=new T.MeshBasicMaterial({color:0x000000}),black=new T.Color(0),saved=[];
  let width=0,height=0,ratio=0;
  function resize(){
    const next=renderer.getSize(new T.Vector2()),r=renderer.getPixelRatio();
    if(next.x===width&&next.y===height&&ratio===r)return;
    width=next.x;height=next.y;ratio=r;
    composer.setPixelRatio(ratio);composer.setSize(width,height);
    // Soft radiance can be sampled at half resolution; the actual scene stays full resolution.
    glowComposer.setPixelRatio(Math.min(ratio,1));glowComposer.setSize(width*.5,height*.5);
  }
  function glowMask(){
    saved.length=0;
    scene.traverse(object=>{
      if(!(object.isMesh||object.isLine)||object===logo)return;
      saved.push([object,object.material,object.visible]);
      if(object.material?.transmission||object.material?.transparent||object.isLine)object.visible=false;
      else object.material=dark;
    });
  }
  return {composer,bloom,resize,render(){
    resize();bloom.strength=state.bloomStrength;bloom.radius=state.bloomRadius;bloom.threshold=state.bloomThreshold;
    const background=scene.background,fog=scene.fog;
    try{scene.background=black;scene.fog=null;glowMask();glowComposer.render();}
    finally{scene.background=background;scene.fog=fog;for(const [object,material,visible] of saved){object.material=material;object.visible=visible;}}
    composer.render();
  }};
}
