# Planetary gearbox (EXPERIMENTAL) — key dimensions

Coaxial two-stage alternative to the 1:13.33 spur gearbox of [`reducteur.md`](reducteur.md).
Same motor (RX0086, its own 16T pinion kept) and same 18T #35 output sprocket mount.
**Nothing here has been printed or run yet.** All dimensions in mm.

## Ratio

| Stage | Sun | Planets | Ring (fixed) | Module | Centre distance | Ratio |
|---|---|---|---|---|---|---|
| 1 | 16T (sleeve on the motor pinion) | 3 × 20T | 56T | 1.0583 (24 DP) | 19.05 | 4.5 |
| 2 | 36T (one piece with carrier 1) | 3 × 18T | 72T | 1.5 | 40.50 | 3.0 |

- Gearbox **13.5:1**; with the 18T → 32T chain **24.0:1** (23.70 today, so ~1 % slower).
- 20° pressure angle; 0.1 backlash on the printed gears.
- Face widths: planets 1 = 9, planets 2 = 16.
- Planet phase, sun and ring teeth centred on +X: 9° (stage 1), 10° (stage 2).

## Motor interface (measured in `cad/gearbox-3.step`)

| Feature | Value |
|---|---|
| Body | Ø63.5 × 100.5 |
| Pilot boss | Ø33.5 × 2 → recess Ø34.1 × 2.2 |
| Nose cone | about Ø20.5 → Ø8.5, 2 to 8 from the face |
| Shaft | Ø8, ends 16 from the face |
| Pinion | 16T 24 DP, Ø19.05, 9.5 to 16 from the face |
| Studs | 2 × Ø4.6, **51 between centres**, 16 long, **cannot be shortened** |
| Axis height above the mounting plane | 54.65 today, **≥ 70 needed** → 16 shim under the motor support |

- Motor plate **17 thick**: 5.2 stud holes, Ø10.5 × 12 nut pockets, 5 of material clamped. The
  studs end 1 below the inner floor, so the planets clear them.
- The stud thread (M5 or #10) is **not confirmed**.
- **Sun sleeve**: internal spline cut from the pinion with 0.12 clearance, OD 25, 16T sun on
  top. It floats and is centred by the planets. Print it first to test the fit.

## Output flange (same mount as `sprocket-output-18`)

| Feature | Value |
|---|---|
| Pilot, in the 6905 inner race | Ø24.9 × 3 |
| Shoulder, on the inner race | Ø28.9 |
| Screws | 3 × M4×25 on a **Ø13** circle, Ø4.6 holes, Ø8.5 counterbores 6 deep |
| Shaft side | Ø25 journal, M4 heat-set inserts 8 long |
| Teeth | 18T #35, pitch Ø54.85, outside Ø59.7, 4.32 thick |
| Start of teeth above the bearing face | 12 |

**Hardware to mount the flange** (one gearbox)

| Part | Qty | Where |
|---|---|---|
| Socket head screw **M4×25** (DIN 912), hex key 3 | 3 | From the outside, head sunk in the Ø8.5 counterbore, on the Ø13 circle at 120° |
| Heat-set insert **M4 × 8** long (McMaster 94180A353, 7.9 long) | 3 | In the end of the Ø25 shaft, Ø5.6 holes |
| Socket head screw **M5×16** + M5 steel washer | 1 | Other end of the shaft, holds the 6904 bearings; fit it **before** closing the box |
| Heat-set insert **M5**, up to 10 long | 1 | Inner end of the shaft, modelled in a Ø7 hole: adjust to the insert bought |

- The M4×25 has 13.4 from the head seat to the shaft end, then crosses the **full 8** of the insert.
  A 20 still catches 6.6; a 30 bottoms out (the hole ends 1.3 past the tip of the 25).
- Order: 6905 bearings and spacer on the shaft → pilot of the sprocket in the outer bearing →
  three screws tightened evenly. The shoulder must press on the **inner** race only.
- Use medium threadlocker on the screws, kept off the plastic.

The output is now **on the motor axis** (it was 109 off it): recompute the chain length.

## Bearings, pins and housing

| Where | Part | Qty | Seat |
|---|---|---|---|
| Output shaft | 6905 (25×42×9) | 2 | Ø42, 5 apart |
| Carrier 1 on the shaft stub | 6904 (20×37×9) | 2 | Ø37 |
| Planets 1 | MR115 (5×11×4) | 6 | Ø11 |
| Planets 2 | 688 (8×16×5) | 6 | Ø16 |
| Planet 1 pins | dowel 5×16, ISO 8734 | 3 | 8 deep in carrier 1; bearings bonded (Loctite 638/641) |
| Planet 2 pins | dowel 8×30, ISO 8734 | 3 | 8 deep in the shaft, 5 in the flange |

- Seats are modelled at **nominal** size: add your printer's fit allowance (6805 seats on the
  current gearbox are printed at 37.1).
- Housing Ø136, 94 long from the motor face to the cover hub.
- 12 × M4×12 on a Ø125 circle, inserts in Ø5.6 holes. 4 × M5 mounting ears on a Ø152 circle.
- Other screws: 3 × M4×20 countersunk (carrier 2), 1 × M5×16 (shaft end).

Quantities are for **one** gearbox; the kart needs two.

## Loads (0.36 N·m motor torque, losses ignored)

| | Stage 1 | Stage 2 |
|---|---|---|
| Output torque | 1.6 N·m | 4.9 N·m |
| Load per planet pin | ~28 N | ~40 N |

## Checks

- Rebuilt from a blank design with the scripts below: 246 bodies, **0 interference** at rest.
- Ratio measured on the model: **13.5:1** over the output turn.
- Rotation: no tooth interference at 8 positions spread over one mesh cycle of each stage (one
  planet each; the cycle repeats over the turn), and 4 positions for the sun sleeve. This is
  sampling, **not** a continuous sweep, and the full-model check while turned predates the
  motor-plate and flange changes.
- Not checked: strength of the printed parts beyond the pin loads above, heat, real print fits.

## Model

[`cad/reducteur-planetaire.sc`](cad/reducteur-planetaire.sc) is the SolidCraft 0.77 design, with its
history, joints and motion studies.

`cad/planetary/` holds the scripts that build it. In a blank design, run them in order with
`run_script`, each one **prefixed with the contents of `00-lib.ts`**.
