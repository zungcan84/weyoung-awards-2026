import {cylinder as makeCylinder,materials} from '../materials.js';

// Close-up hardware needs a smooth profile; the existing lab keeps its original geometry.
export function cylinder(parent,position,radius,height,material=materials.chrome,bottomRadius=radius) {
  return makeCylinder(parent,position,radius,height,material,bottomRadius,64);
}
