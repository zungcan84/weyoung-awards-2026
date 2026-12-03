# WEYOUNG — 3D Scene Editor

Real Three.js / WebGL laboratory. The original SVG logo is extruded into the central vessel and conveyor specimens. Animation starts automatically.

## Local preview

```sh
npm install
npm run dev -- --port 5173
```

Open http://127.0.0.1:5173/. Build with `npm run build`.

Choose **02 / Incubator** in the top scene selector, or open http://127.0.0.1:5173/?scene=incubator directly. **01 / Laboratory** remains the accepted two-conveyor scene. Switching scenes reloads their defaults; save JSON before switching if you want to retain edits.

## Incubator scene

The company SVG is suspended inside a glass chamber with green nutrient water, rising bubbles and five floating symbols. The entire assembly has a diagonal pose, with no floor, grid or stage. The former pedestal is now a rear wall flange with three contact clamps. Two white monitors attach to this flange through articulated arms and rear mounting sockets; their black screens show green readings, live traces and status/alert banners. Four chrome inspection couplers feed looping energy hoses into compact rear pump modules; two lower return lines sweep diagonally around the chamber.

The logo uses a real-time subsurface-scattering approximation: a thickness texture derived from the SVG silhouette drives absorption and wrapped backlighting, with internal emission and soft rim glow. Its interior contains broad, slowly swirling green/teal color patches sampled from an advected 3D field along the view ray. The SVG outline and eye holes remain unchanged. Optical controls expose flow speed, patch scale, softness, depth, both internal colors, glow, scattering, density and bloom. Flow has an independent accumulated phase: setting flow speed to zero freezes the internal colors while the rest of the scene continues; Space pauses everything. Selective bloom affects only the logo, preserving black monitor screens and crisp metal fittings. Tilt and pitch are adjustable; the water surface and bubbles keep their world-up gravity direction while the rig tilts.

The supplied `weyoung-incubator-scene-3.json` is stored unchanged as `src/incubator/default-preset.json` and applied on every new load. The reset button restores this preset, including glass thickness **4**, IOR **1.08**, metalness **0.11**, Neutral tone mapping, flow speed **1.61**, monitor scale **1.17**, lighting, colors, liquid, layout and the saved camera. All flow controls now come from this latest preset; older presets still receive defaults for any optional controls they lack. The floating scene accepts camera Y values below zero, as used in the preset. On narrow screens, the overview distance adapts to fit the composition.

For a clean, interactive web viewport without editor controls, use `/?scene=incubator&embed=1`. For example, after hosting this project at your intended origin:

```html
<iframe src="/?scene=incubator&embed=1" title="WeYoung Incubator"
  style="width:100%;height:680px;border:0" loading="lazy"></iframe>
```

This mode keeps orbit/zoom and autoplay. It has a solid scene background; it is not a transparent-background export.

Telemetry is simulated from the scene state. Energy changes readings and flow; exceeding the adjustable alert threshold displays HIGH ENERGY, the pulse button displays PULSE ACTIVE, and pausing displays HOLD. Water level changes the actual partial-sphere boundary and surface; bubbles stay within the submerged volume. Logo bobbing, sway, flow, bubbles, monitor brightness and alert threshold join the existing scene, lighting, material, camera and layout controls. All glass parts in this scene share the same material, using the user-selected optical thickness and IOR. The editor starts collapsed so it does not cover the chamber.

Incubator settings use a separate `weyoung-incubator` JSON identifier. The editor rejects a file from another scene before applying any values. Scene and camera changes are local; nothing is published.

## Controls

Drag to orbit, scroll/pinch to zoom, Shift-drag to pan. Double-click a scene object to focus its station. Space pauses/resumes; H hides/shows the GUI. On a phone, the panel starts collapsed. The vertical tab reopens it; Escape collapses it. The left toolbar switches movement, materials and lights; bottom controls open layers, animation and camera; the green top-right button opens save/export.

The current interface follows the supplied Hero Render style: white floating panels, round icon docks, green accents, a framed viewport and collapsible editing modes. The accepted scene with the two receiving machines is unchanged. The temporary lighting experiment at port 5174 was removed. The GUI covers:

- Playback, overall speed, energy, conveyor speed, tube flow, molecular rotation.
- Background, floor, grid, exposure, tone mapping, preview resolution and fog.
- Environment intensity/rotation, main light intensity/color/direction, hemisphere light and shadows.
- Shared glass (color, roughness, metalness, transmission, thickness, IOR, environment intensity, clearcoat and opacity), chrome, painted colors, white surfaces, soil and indicators.
- Liquid level, three editable color stops (green by default), waves, surface foam and bubbles. Logo water uses the same physical finish as the rear flask liquid.
- Camera position, target, FOV, orbit, station presets.
- Visibility, position, rotation and scale of individual assemblies.
- Save/load JSON settings, reset defaults, export the current viewport as PNG.

All glass meshes share exactly one material instance, including the logo. Their curvature differs, so refraction still differs by shape. PNG output is the viewport at its current pixel ratio, without GUI.

## Conveyor design

Two receiving machines, each with a real 3D screen showing processed count, running/paused status, energy and belt speed. Each line also has a covered feeder. Items recycle only when completely inside an opaque chamber. Outer curtain strips pivot based on item proximity; an inner opaque curtain blocks sight of the recycling point even when an adjacent item opens the outer curtain. Rollers derive rotation from accumulated belt distance. Speed changes do not teleport items.

Support assemblies include loop bases, curved-track posts, a two-bearing DNA axle, the foreground flask ring legs, reactor cradles, satellite plumbing and SVG-surface-aligned logo necks. Specimen jars rest directly on their display bases. Moving a subassembly independently in the GUI is an intentional manual layout edit; pipes connecting distinct assemblies are not automatically rerouted.

## Modules

- `state.js`: shared time and animation parameters.
- `appearance.js`: final palette and default lighting, sourced from the final Claude Code scene.
- `materials.js`: one shared glass instance plus editable solid materials.
- `world.js`: renderer, lights, environment, floor and grid.
- `logo.js`: SVG geometry, liquid shader, bubbles and connected sockets.
- `laboratory.js`: laboratory apparatus and supports.
- `conveyors.js`: receiving machines, feed hoods, curtains, screens and transport.
- `cameras.js`: orbit and camera transitions.
- `ui.js`: complete scene GUI, project settings and PNG export.
- `editor-chrome.js`: white floating toolbar, mode panels, layer view and playback controls.
- `main.js`: scene lifecycle and resize/render orchestration.
- `scene-selector.js`: URL-backed choice between the two scenes.
- `logo-geometry.js`: reusable extrusion of the supplied SVG for the incubated logo.
- `incubator/state.js`: chamber dimensions, defaults and camera presets.
- `incubator/vessel.js`: shared glass shell, gravity-aligned wave surface and submerged bubbles.
- `incubator/specimen.js`: gradient logo and five floating symbols.
- `incubator/logo-optics.js`: geometry-derived thickness texture, wrapped backlighting and internal green–blue emission.
- `incubator/logo-fluid.js`: animated object-space color volume, depth sampling and flow controls.
- `incubator/default-preset.json`: unmodified user-supplied default settings.
- `settings.js`: merging preset defaults and explicitly allowed new controls without weakening validation.
- `incubator/effects.js`: HDR selective bloom and final output pipeline, also used by PNG export.
- `incubator/mount.js`: rear wall flange, compact pumps and two-link monitor arms.
- `incubator/conduits.js`: coupled inspection cartridges, diagonal energy hoses and return loops.
- `incubator/monitors.js`: white screen housings, rear sockets and green live telemetry textures.
- `incubator/hardware.js`: smooth cylindrical fittings for close views.
- `incubator/scene.js`: assembly and scene-specific editor controls.

`tests/editor-check.mjs` exercises real Chrome via Playwright: shared glass identity, live GUI effects, concealed wrap positions, curtain linkage, screen counts, JSON roundtrip/invalid imports, PNG and mobile layout. Older screenshots/check scripts refer to the prior HUD design. Source backups are under `.backups/`.

`tests/incubator-check.mjs` verifies the new scene in real Chrome: autoplay and changing instance matrices, live energy alerts, material and water controls, water geometry bounds, scene-specific JSON roundtrip, PNG export, scene switching and mobile layout. `tests/incubator-inspect.mjs` captures overview, logo and monitor views.

`tests/suspended-check.mjs` verifies the groundless configuration, arm connections, diagonal pose, thickness data, rendered glow on/off comparison, restoration of materials after selective bloom, gravity-aligned water, optical GUI and clean web embedding. The load error during the refactor was traced to the new conduit constructor being called before its rear mount existed; assembly now creates and supplies the mount first.

`tests/fluid-preset-check.mjs` compares every supplied controller value on startup, reset, import and export; checks internal color changes in actual rendered pixels with all other movement frozen; verifies pause/zero flow speed and checks the preset in embed/mobile views.

No deployment or remote writes. JSON settings do not include model geometry or playback time.
