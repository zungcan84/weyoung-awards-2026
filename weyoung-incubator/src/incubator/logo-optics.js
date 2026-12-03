import * as T from 'three';
import {materials as M} from '../materials.js';
import {createFluidUniforms,fluidGLSL} from './logo-fluid.js';

// Build a thickness field from the actual extruded SVG silhouette, preserving both holes.
// The canvas only bakes a material texture; all visible shapes are WebGL meshes.
function thicknessField(geometry) {
  geometry.computeBoundingBox();const bounds=geometry.boundingBox;
  const size=256,canvas=document.createElement('canvas');canvas.width=size;canvas.height=size;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#fff';
  const position=geometry.attributes.position,index=geometry.index;
  const sx=bounds.max.x-bounds.min.x,sy=bounds.max.y-bounds.min.y;
  const count=index?index.count:position.count;
  for(let i=0;i<count;i+=3) {
    ctx.beginPath();
    for(let j=0;j<3;j++){
      const n=index?index.getX(i+j):i+j;
      const x=(position.getX(n)-bounds.min.x)/sx*(size-4)+2;
      const y=(1-(position.getY(n)-bounds.min.y)/sy)*(size-4)+2;
      if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }ctx.closePath();ctx.fill();
  }
  const pixels=ctx.getImageData(0,0,size,size).data,dist=new Float32Array(size*size);
  for(let i=0;i<dist.length;i++)dist[i]=pixels[i*4+3]>127?size:0;
  // Two-pass chamfer distance to the nearest outside pixel (including the eye apertures).
  for(let y=1;y<size-1;y++)for(let x=1;x<size-1;x++){
    const i=y*size+x;dist[i]=Math.min(dist[i],dist[i-1]+1,dist[i-size]+1,dist[i-size-1]+1.414,dist[i-size+1]+1.414);
  }
  for(let y=size-2;y>0;y--)for(let x=size-2;x>0;x--){
    const i=y*size+x;dist[i]=Math.min(dist[i],dist[i+1]+1,dist[i+size]+1,dist[i+size+1]+1.414,dist[i+size-1]+1.414);
  }
  const data=new Uint8Array(size*size);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)data[y*size+x]=Math.round(Math.min(1,dist[(size-1-y)*size+x]/24)*255);
  const texture=new T.DataTexture(data,size,size,T.RedFormat);texture.minFilter=T.LinearFilter;texture.magFilter=T.LinearFilter;texture.needsUpdate=true;
  return {texture,min:new T.Vector2(bounds.min.x,bounds.min.y),size:new T.Vector2(sx,sy),resolution:size};
}

export function createLogoOptics(geometry) {
  const field=thicknessField(geometry),fluid=createFluidUniforms();
  const uniforms={uThickness:{value:field.texture},uMapMin:{value:field.min},uMapSize:{value:field.size},
    uGreen:{value:M.green.color},uBlue:{value:M.blue.color},
    uGlow:{value:2.8},uScatter:{value:1.1},uDensity:{value:2.3},uPearl:{value:.65},uPulse:{value:0},uTime:{value:0},...fluid.uniforms};
  const material=new T.MeshPhysicalMaterial({color:'#ffffff',roughness:.17,metalness:0,
    clearcoat:.5,clearcoatRoughness:.14,ior:1.36,envMapIntensity:.35,specularIntensity:.32});
  material.name='Logo · subsurface glow green/blue';
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
      varying vec3 vSpecimen,vSpecimenView;`)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vSpecimen=position;
        vec3 worldView=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        vSpecimenView=vec3(dot(worldView,normalize(modelMatrix[0].xyz)),dot(worldView,normalize(modelMatrix[1].xyz)),dot(worldView,normalize(modelMatrix[2].xyz)));`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vSpecimen,vSpecimenView;
      uniform sampler2D uThickness;
      uniform vec2 uMapMin,uMapSize;
      uniform vec3 uGreen,uBlue;
      uniform float uGlow,uScatter,uDensity,uPearl,uPulse,uTime;
      ${fluidGLSL}`)
      .replace('#include <color_fragment>',`#include <color_fragment>
        vec2 fieldUV=(vSpecimen.xy-uMapMin)/uMapSize;
        fieldUV=fieldUV*(252./256.)+vec2(2./256.);
        float thickness=texture2D(uThickness,fieldUV).r;
        float gradient=smoothstep(-2.4,2.4,vSpecimen.x);
        vec3 brandColor=mix(uGreen,uBlue,gradient);
        vec3 insideColor=fluidVolume(vSpecimen,normalize(vSpecimenView));
        brandColor=mix(brandColor,insideColor,uFluidBlend);
        // Dense centers retain a deep resin body instead of becoming a flat emissive sticker.
        diffuseColor.rgb=brandColor*(.025+.075*thickness);`)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        float viewCos=abs(dot(normal,normalize(vViewPosition)));
        float rim=pow(1.-viewCos,2.25);
        float through=exp(-thickness*uDensity*2.25);
        float flow=sin(vSpecimen.x*1.45+vSpecimen.y*2.65+rim*4.5+sin(vSpecimen.y*3.1)*.4);
        float pearlBlend=clamp(gradient+flow*uPearl*.32,0.,1.);
        vec3 glowColor=mix(uGreen,uBlue,pearlBlend);
        // A softly lit internal color volume sits beneath the pearly scattering skin.
        glowColor=mix(glowColor,mix(insideColor,vec3(.66,.9,.85),.2),uFluidBlend*.7);
        float innerLight=.035+uScatter*(through*1.5+rim*.85);
        totalEmissiveRadiance+=glowColor*uGlow*innerLight*(1.+uPulse*.4);
        totalEmissiveRadiance+=insideColor*uFluidBlend*(.28+uGlow*.35)*(1.-rim*.65);`)
      .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
        // Real-time wrapped backlighting approximation, attenuated by the silhouette thickness.
        #if NUM_DIR_LIGHTS > 0
          vec3 scatteringHalf=normalize(directionalLights[0].direction+normal*.18);
          float backlight=pow(saturate(dot(normalize(vViewPosition),-scatteringHalf)),2.5);
          reflectedLight.directDiffuse+=brandColor*directionalLights[0].color*
            (backlight+.12)*exp(-thickness*uDensity)*uScatter*.32;
        #endif`);
  };
  material.customProgramCacheKey=()=> 'weyoung-subsurface-fluid-v2';
  return {material,uniforms,field,fluid,update(state){
    fluid.update(state);
    for(const [uniform,key] of [['uGlow','logoGlow'],['uScatter','logoScatter'],['uDensity','logoDensity'],['uPearl','logoPearl'],['uPulse','pulse'],['uTime','time']])uniforms[uniform].value=state[key];
  }};
}
