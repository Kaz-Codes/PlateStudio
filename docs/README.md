# Developer guide

## Local development

Open the root index.html directly. For HTTP testing with Python 3, run `python -m http.server 8000 --bind 127.0.0.1` in the project root and visit [localhost](http://127.0.0.1:8000). No build step or backend is required.

| File | Responsibility |
| --- | --- |
| model.js | Sample polygons and holes, area, rotation and bounds tests |
| studio.js | SVG projection, pointer interaction and downloads |
| demos/canvas.js | Shared grid, drawing and texture helpers |
| demos/remnant.js | Notch and circle area model |
| demos/nesting.js | Bracket placement and circle clearance |
| demos/drawing.js | Sample plan, elevation, SVG and DXF output |
| sample.json | Initial data for the Blender experiment |

Coordinates in the browser use millimetres, X to the right and Y down. Part vertices are local to the part. Hole tuples contain centre X, centre Y and radius. The drawing export flips Y for CAD. The remnant, placement and drawing demos are specific to the sample dimensions. Changing a shape requires checking the formulas, constraints and labels as well as model.js.

## Tests

Run from the root with a recent Node.js release. The project was tested with Node 24.

```sh
node test.cjs
```

This checks bounds, rotation, area, sample data consistency and both DXF outlines. To run the optional browser tests in a development checkout, install Playwright and Chromium.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/smoke.cjs
```

The browser test navigates all four pages and compares four downloaded files with the fixtures. An isolated browser listening on a local debugging port can be selected with STUDIO_TEST_PORT. Leave that variable unset for a fresh Playwright browser.

## Update the JSON snapshot

After intentionally changing the sample, regenerate the JSON and rerun tests.

```sh
node -e "require('fs').writeFileSync('sample.json',JSON.stringify(require('./model').sample,null,2))"
```

## Optional Blender experiment

With Blender available on PATH, run in a fresh process with an unused output filename.

```sh
blender --background --python blender_import.py -- sample.json studio.blend
```

The script creates a new scene and animates the raised profiles over 120 frames. It converts millimetres to metres. Holes use 128 segments. This script has not been rendered in Blender here.

