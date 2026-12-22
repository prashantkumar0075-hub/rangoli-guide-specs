# Devpost submission text

**Name:** Rangoli Guide

**Tagline:** A hands-free, life-size rangoli coach on SPECS: one layer at a time, right on your floor.

## What it does
Rangoli Guide draws a full-size rangoli on the floor in front of you and reveals it one layer at a time: dots, outer ring, petals, accents, centre lotus. A small card at the near edge of the pattern shows the step and a swatch of the powder colour to use. With powder-covered hands you just pinch one big Next button. After the last layer the pattern shimmers, a diya flame lights in the centre and the card says "Shubh Deepavali".

## Who it's for
Anyone making rangoli for Diwali, and especially beginners and kids. Today people copy designs from a phone propped against the wall, glancing back and forth, guessing the scale, and smearing powder on the screen.

## How we built it
- Planned with the Devpost Learn `plan-lens` skill; the brief is in `devpost/design-brief.md`.
- Built with CLAD in Lens Studio 5.26 through its MCP server: one TypeScript component, the pattern generated with MeshBuilder and a vertex-colour unlit material, and UIKit buttons.
- Checked in the Lens Studio preview against the five done criteria in the brief.

## What I learned
- The glasses version wins when the content sits *on the thing it's about*. The guide is drawn where the powder goes, at real scale, not on a floating screen.
- Show only what's needed now. Hiding future layers made the steps feel calm instead of overwhelming.
- Additive displays turn dark colours transparent, so every layer uses bright, saturated colours.
- A single big pinch target beats a menu when your hands are messy.

## Pre-existing work
None. Everything was created during the hackathon period.
