# gearbox-3 in SolidCraft

[`cad/gearbox-3.sc`](cad/gearbox-3.sc) is the Fusion design converted from
[`cad/gearbox-3.step`](cad/gearbox-3.step). Exact geometry, but **no sketches or Fusion history**
(a STEP carries none). Dimensions in mm. Gear design: [`reducteur.md`](reducteur.md).

## Hardware (one gearbox)

Imperial and metric are mixed on purpose: it is the stock on hand.

| Where | Holes in the CAD | Part | Qty | Status |
|---|---|---|---|---|
| Housing corners | Ø4.5, 9.0 hex pockets | #8-32 × 2½″ threaded rod + #8-32 nuts | 4 + 8 | deduced from the pockets |
| Output sprocket → 80T | Ø4.6, Ø8.5 counterbore | #8-32 × 2½″ socket head + #8-32 nut | 3 + 3 | chosen with the new 80T |
| Motor studs | Ø5.2 | #10 nut (modelled as #10-32) | 2 | **thread to confirm** |
| Encoder housing | Ø3.3 / Ø2.95 | M3×20, threaded into the plastic | 2 | length assumed |
| Mounting feet | Ø5.0 | #10 or M5, not modelled | 10 | **to confirm** |

## Added to the Fusion design

- **Output gear `output-gear-80T`**, missing from the export. It is a **new design**, not the
  original part: 80T, 24 DP, 26.5 wide, 0.1 backlash, Ø24.9 journals for the 6805 bearings, Ø28
  shoulders, hex nut pockets 11.2 deep at the far end. Fit the nuts before the gear goes in.
- The `Pins` spacer copied to the three other corners (the file had one).
- The joints and the study *One output turn*: 13.33 motor turns for one output turn.

No interference on the new gear at rest and at 7 positions over one 30/80 tooth cycle.

## Left as found in the Fusion file

- `Sprocket-18` is a loose copy at the origin, through the motor: hidden.
- `motor-cover` sits almost entirely inside the motor.
- The 16T pinion is 0.25 off the motor shaft axis and its teeth overlap the 80T slightly.
