# Rangoli Guide: a SPECS Lens

A hands-free, life-size rangoli coach for Diwali mornings. The design guides you **one layer at a time** on a virtual floor tile in Lens Studio preview; physical floor placement has not been tested. A centered instruction card above the pattern shows the step and a colour swatch for the powder to pick up next. A large **Next** target is intended for pinch interaction on SPECS; the preview uses mouse controls. After the last layer the rangoli shimmers, a diya flame lights in the centre, and the card wishes you *Shubh Deepavali*.

Built for the Snap × Devpost **Learn AR with SPECS** hackathon.

- Planned with the Devpost Learn skill pack (`plan-lens`): see [`devpost/design-brief.md`](devpost/design-brief.md)
- Built with CLAD (Lens Studio AI agent plugin) + Lens Studio 5.26 + its MCP server
- Runs in the Lens Studio preview (SPECS 27 simulation)

## Try it
1. Open `RangoliGuide.esproj` in Lens Studio 5.26+. The project metadata is named Rangoli Guide. The original project name remains only in the preserved CLAD build log.
2. Open the Preview Panel in Interactive mode. SPECS 27 simulation shows the constrained field of view of the complete pattern and controls; use No Simulation for lightweight mouse input testing if the stereo preview is slow.
3. With `AUTO_DEMO = false` (the committed default), click **Next** to reveal each layer and **Back** to undo one. The mouse input simulates interaction; physical pinch was not tested. After step 6, choose **Restart** to return to the dot grid. A pinch-start callback responds immediately; the physical gesture remains untested.

All logic lives in `Assets/Scripts/RangoliGuide.ts`: one component with no inputs to wire. The pattern is generated with `MeshBuilder` (vertex-coloured unlit material), and the buttons are UIKit `Button`s. Set `AUTO_DEMO = true` to make the Lens step itself through the flow, which is how the demo video was recorded.

## Judge-facing QA — 26 December 2026

| Path | Verified outcome |
|---|---|
| Native runtime, Lens Studio 5.26.0 | TypeScript compilation and actual preview rendered |
| Steps 1–6 | White dots, green ring, pink petals, orange petals, yellow accents, blue centre; matching instruction and swatch |
| Back | Step 3 → 2 removes the newest layer; Next re-advances |
| Finish | Complete pattern, animated diya and “Shubh Deepavali”; button label changes to Restart |
| Restart | Restores step 1, white swatch and Next label |
| SPECS 27 visuals | Pattern and both buttons fit the visible field; guide is separated from the artwork |
| Source checks | 69/69 state and live label assertions, with mocked Lens objects |

The revised source uses the supported UIKit ElementContent live text property and pinch-start navigation. Manual navigation was observed in the native No Simulation preview; brief remote mouse input was intermittent in stereo rendering. No physical headset, camera verification, floor tracking or comfort test is claimed. The silent 33-second judge demo is actual Lens Studio preview footage, using a clearly labelled timed walkthrough of the same navigation methods. The production setting is **AUTO_DEMO = false**.

Run `node test/logic-regression.mjs` with Node.js 22.13+ to repeat the source regression. It tests steps, back, completion, reset, layers, swatches and actual label logic using mock objects; it does not replace real device testing.

## Credits
Design and implementation were AI-assisted (Claude), as documented in the design brief; subsequent technical and accessibility QA fixes were AI-assisted (ChatGPT). Lens Studio template assets appear in preview; the revised video is silent. No claim of physical testing or personal authorship verification is made.
