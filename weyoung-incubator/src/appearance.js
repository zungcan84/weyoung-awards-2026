// Color / lighting values from the final Claude Code scene:
// https://weyoung2026.vercel.app/modules/hero-lab.js (checked 2026-11-18).
// Geometry, camera, and interactions remain owned by this project's modules.
export const palette = Object.freeze({
  background: '#e8e8e8', floor: '#ffffff',
  green: '#0ce45b', blue: '#6979f2', silver: '#e3e3e3',
  dark: '#212121', porcelain: '#dfd8de',
  chrome: '#dfe3e8', glass: '#c4c4c4', glassEdge: '#4d575f',
  // User-selected green water matching the rear reaction flask.
  liquidTop: '#0ce45b', liquidMid: '#0ce45b', liquidBottom: '#0ce45b',
  eye: '#35ff80', dna: '#ffffff', soil: '#30251f',
});
export const lighting = Object.freeze({
  exposure: .6, environmentIntensity: .95, environmentRotation: -119,
  softboxMultiplier: .55, sunIntensity: 8.8, sunAzimuth: -40,
  sunElevation: 43, hemisphereIntensity: 1.78, hemisphereGround: '#d4e3fe',
});
export const vesselFinish = Object.freeze({
  roughness: .12, transmission: 1, thickness: 1.35,
  ior: 1.14, envMapIntensity: 4.75, clearcoat: 1,
});
export function applyInterfacePalette() {
  const root = document.documentElement.style;
  for (const [name, value] of Object.entries(palette)) root.setProperty(`--lab-${name}`, value);
}
