# Guided demonstration

The four pages illustrate one workflow with a shared sample plate. They do not transfer edits between pages. Start each exercise with the initial screen or reset first.

## 1. Inspect stock

In [Viewer](../index.html), change length to 6,500 mm and select **Apply dimensions**. At 2,500 mm wide the area is 16.250 m². Restore 6,000 mm. Try Geometry, Layout and Drawing. In Layout, select Bracket and press R. The demo rejects touching or overlapping rectangular bounds, including some otherwise feasible placements.

## 2. Map the remnant

Open [Remnant](remnant.html). Set all three sliders to zero for 15.000 m², then reset. A 1,200 × 800 mm notch removes 960,000 mm². A 600 mm diameter hole removes π × 300² mm². Subtract both areas from 15,000,000 mm² before dividing by 1,000,000. The result rounds to 13.757 m².

The opening is centred at (4,200, 1,250) mm relative to the original upper-left corner. Slider limits keep the two removed regions apart. A zero notch side disables the notch.

## 3. Test the bracket

In [Nesting](nesting.html), CP-005 starts at a pivot of (3,700, 750) mm. At zero degrees the bracket covers part of the opening. Press **Turn 90°**. The right edge of the vertical arm lies at X = 3,710 mm while the opening starts at X = 3,900 mm. Their 190 mm separation is a geometric gap only.

The code rotates the hole centre into the bracket’s local coordinate system. It measures the distance to the nearer of two rectangles forming the L and subtracts the 300 mm radius. Negative values mean overlap. Moving the bracket returns the view to single-part inspection.

## 4. Review the drawing

Open [Drawing](drawing.html). The layout starts at 90°. Select **Profile** and **Rotate 90°** to compare the two orientations. The area stays at 0.790 m². The **Drawing** tab shows the plan and front view. Return to Layout to restore the preset orientation. See [export checks](../examples/README.md).

