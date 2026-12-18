# CP-005 drawing examples

These files came from the [drawing demo](../demos/drawing.html). Each DXF contains one closed six-vertex POLYLINE. Each SVG includes the sample plan and a 20 mm front view.

| Orientation | Overall width × height | Annotated drawing | Closed outline |
| --- | --- | --- | --- |
| 0° | 1,100 × 980 mm | [SVG](CP-005-0deg.svg) | [DXF](CP-005-0deg.dxf) |
| 90° | 980 × 1,100 mm | [SVG](CP-005-90deg.svg) | [DXF](CP-005-90deg.dxf) |

## Import and verify

1. Import the R12-style DXF using **one drawing unit per millimetre**. No units metadata is embedded.
2. Confirm the polyline is closed and has six distinct vertices. Compare its overall size with the table.
3. Check the enclosed area is 790,000 mm² in either orientation. The two arms are each 500 mm wide.
4. The outline uses a local origin with Y increasing upwards. It excludes the plate placement, dimensions, thickness, kerf and tolerances.

The SVG is a review illustration. Do not measure it for fabrication. The browser exports were compared with these files, but no CAD application was used to validate import.

