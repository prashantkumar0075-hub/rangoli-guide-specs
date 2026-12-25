# Rangoli Guide: a SPECS Lens

A hands-free, life-size rangoli coach for Diwali mornings. The design guides you **one layer at a time** on a virtual floor tile in Lens Studio preview; physical floor placement has not been tested. A small card at the pattern's edge shows the step and a colour swatch for the powder to pick up next. A large **Next** target is intended for pinch interaction on SPECS; the preview uses mouse controls. After the last layer the rangoli shimmers, a diya flame lights in the centre, and the card wishes you *Shubh Deepavali*.

Built for the Snap × Devpost **Learn AR with SPECS** hackathon.

- Planned with the Devpost Learn skill pack (`plan-lens`): see [`devpost/design-brief.md`](devpost/design-brief.md)
- Built with CLAD (Lens Studio AI agent plugin) + Lens Studio 5.26 + its MCP server
- Runs in the Lens Studio preview (SPECS 27 simulation)

## Try it
1. Open `RangoliGuide.esproj` in Lens Studio 5.26+. The project metadata is named Rangoli Guide. The original project name remains only in the preserved CLAD build log.
2. Open Spectacles simulation in the Preview Panel, enable Interactive mode, and look down at the virtual floor tile.
3. With `AUTO_DEMO = false` (the committed default), click **Next** to reveal each layer and **Back** to undo one. The mouse input simulates interaction; physical pinch was not tested. After step 6, click **Start again**.

All logic lives in `Assets/Scripts/RangoliGuide.ts`: one component with no inputs to wire. The pattern is generated with `MeshBuilder` (vertex-coloured unlit material), and the buttons are UIKit `Button`s. Set `AUTO_DEMO = true` to make the Lens step itself through the flow, which is how the demo video was recorded.

## Done criteria (from the brief)
| # | Criterion | Result |
|---|---|---|
| 1 | Dot grid on the floor, card "Step 1 of 6: Place the dots", white swatch | Seen in preview (logic proven) |
| 2 | Next reveals next layer, updates card and swatch | Logged in preview via the same `next()` the button calls (logic proven) |
| 3 | Back returns to previous layer | Logged in preview (logic proven) |
| 4 | After step 6: full rangoli, diya flame, "Shubh Deepavali" | Logged and recorded (logic proven) |
| 5 | Start again resets to step 1 | Logged (logic proven) |

The automated pinch test helper (AiPreviewAgent) failed to compile on this Lens Studio install, so button presses were checked with mouse clicks and the timed demo, not LEAF. Comfort while kneeling, actual pinch and real floor placement are **unverified** (no SPECS device). The original video uses the timed walkthrough; it is not physical-sensor evidence.

## Source regression (no hardware required)

Run `node test/logic-regression.mjs` using Node.js 22.13+. The 66 assertions exercise the actual state machine with mocked Lens objects (steps, back, completion, reset, layers, swatches and button labels). This does not replace the native Lens Studio preview or hardware testing.

## Credits
Design decisions were made with an AI coding agent (Claude) on the author's behalf, as the brief notes. No third-party assets or music.
