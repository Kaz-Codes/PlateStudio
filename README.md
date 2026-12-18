# Plate Studio

**Can an L-shaped bracket fit on a partly used steel plate?** This offline prototype lets you inspect the plate, map a missing corner and a hole, rotate a bracket and export its outline.

![Four profiles placed on the remnant, with the selected bracket 190 mm from the circular opening](docs/preview.png)

## Run it locally

1. Extract the full project folder or clone the repository.
2. Open [index.html](index.html) in a current desktop browser. Keep the folders together.
3. Select **03 Nesting**, then **Turn 90°**. The amber overlap disappears and the reported gap becomes **190.0 mm**.

The viewer runs without a server, account or package install. Each page loads an independent sample. Switching pages resets the working state. Export any edits you want to keep.

## Explore the four demos

| Demo | What to try | Expected result |
| --- | --- | --- |
| [01 Viewer](index.html) | Select Layout, choose Bracket and press R. Drag a component. | Six sample parts, 90° rotation and conservative placement checks. Export JSON or an SVG viewport. |
| [02 Remnant](demos/remnant.html) | Adjust notch size and hole diameter, then reset. | The original 15 m² plate has about 13.757 m² remaining in the sample. |
| [03 Nesting](demos/nesting.html) | Rotate CP-005, move the pivot, then select Show four-part layout. | The profile clears the hole after a quarter turn. The four-part example uses preset coordinates. |
| [04 Drawing](demos/drawing.html) | Choose Profile, rotate and select Drawing. Use both export buttons. | A dimensioned SVG and a closed DXF outline for the sample bracket. |

## Scope

Plate Studio is an engineering software prototype for visual review. It uses illustrative geometry. The viewer checks rectangular bounds. The nesting page checks one specific bracket against a circular opening. It does not optimise layouts, manage live inventory, control machines or validate production clearances.

The drawing page exports CP-005 only. DXF coordinates represent millimetres. Confirm the units and geometry in your CAD application before relying on an export. AutoCAD import has not been verified.

## Documentation

- [Walkthrough and calculation notes](demos/README.md)
- [Example drawings and CAD import checks](examples/README.md)
- [Developer setup, tests and optional Blender experiment](docs/README.md)

Run `node test.cjs` from the repository root for the dependency-free geometry checks.

