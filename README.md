# Plate Studio · v0.1
Offline development preview for the Plate Development Project. Open index.html in Edge or Chrome. No server, package install, network or account required.

## First minute
1. Press Play tour for the 16-second sequence. Stop the tour to work manually.
2. Drag horizontally in Studio to change the plate angle. Use Fit after zooming.
3. Select Geometry and inspect the flange. Its area excludes the circular opening.
4. In Layout select Bracket and press R. Drag to reposition. Increase plate width to 4000 mm to try larger rotations on the bottom row. Apply commits valid form changes.
5. Drawing shows a plan and front elevation. Save viewport SVG captures the current illustration. Export JSON preserves applied values and part coordinates. Reload resets changes.

## Scope
Illustrative millimetre data. No live product connection, production drawings, CAD interchange, optimisation or fabrication instructions. The browser uses SVG with an orthographic transform and simulated surface shading. Bounding rectangles must be separated, so interlocking and touching profiles may be rejected. No manufacturing tolerances are inferred. Angles are baked into point coordinates. The top left is (0,0), positive Y down. Each part has local points, local [cx,cy,r] holes and an x,y translation. Editing raw JSON is unsupported. There is no import UI or database.

## Development
Run node test.cjs to check geometry. model.js defines the sample. Regenerate the Blender input after editing the sample with:
```
node -e "require('fs').writeFileSync('sample.json',JSON.stringify(require('./model').sample,null,2))"
```
The archive includes an independent Git bundle. For history, run git clone PlateStudio.bundle MyStudio from the extracted folder. No remote service is required.

## Optional Blender experiment
With Blender on PATH run in a new process from the source folder:
```
blender --background --python blender_import.py -- sample.json studio.blend
```
Substitute an exported JSON filename for sample.json. Use a new output filename. Choose the Plate Studio scene if needed. Scrub frames 1–120 to see raised profiles settle above the stock at 30 fps. Holes use 128 segments. This script is experimental and has not been rendered here.

## Campaign handoff
Graphite #101512, active #35D995, secondary #91A198. Inter and IBM Plex Mono where installed, system fallbacks otherwise. The concept reference is supplied separately in chat. Lock the master before producing sequential 4:5 graphics. Week 1 covers vision and registration, week 2 mapping and components, week 3 layouts and drawings, week 4 the actual application and final reveal.
For the 42-second edit use cut points at 0, 5, 10, 15, 20, 26, 31, 38 and 42 seconds. Reserve 31–38 for verified application footage. Record only sanitised data with OBS Window Capture. Label any prototype recording as a development preview. Assemble in Kdenlive at 1920 × 1080, 30 fps. Reframe vertical shorts separately at 1080 × 1920. Do not market sample layouts as measured optimisation results.
