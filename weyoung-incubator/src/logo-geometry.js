import * as T from 'three';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';

// The supplied SVG is the single source of the silhouette, including its eye holes.
export async function loadLogoGeometry({center=false}={}) {
  const response=await fetch('/assets/logo.svg');
  if(!response.ok)throw Error('Không tải được logo SVG');
  const data=new SVGLoader().parse(await response.text());
  const shapes=data.paths.flatMap(path=>SVGLoader.createShapes(path));
  const geometry=new T.ExtrudeGeometry(shapes,{
    depth:13,bevelEnabled:true,bevelThickness:2.2,bevelSize:1.6,
    bevelSegments:5,steps:1,curveSegments:16,
  });
  geometry.scale(.066,.066,.066);
  geometry.rotateX(Math.PI);
  geometry.translate(-2.805,3.55,.42);
  if(center)geometry.center();
  geometry.computeVertexNormals();
  return {geometry,shapes};
}
