---
status: approved
---

# Design brief: Rangoli Guide

<!-- Planned with plan-lens. PK delegated the interview decisions to his coding agent (Claude); choices below were made on his behalf and approved by him. -->

## The one spatial moment
Kneeling on the floor outside the front door on Diwali morning, hands coated in coloured powder, you see a life-size rangoli pattern glowing on the floor in front of you. Only the layer you're working on lights up, with a colour swatch beside it telling you which powder to pick up next. One big pinch moves to the next layer.

## Why it belongs on glasses
- Uses: draws in the world, leaves your body free
- Why it's better than the phone version: today people copy rangoli from a phone propped against the wall, glancing back and forth and guessing scale. Powdered hands can't scroll a phone. On glasses the guide sits exactly where the powder goes, at real size, and the hands never touch a screen.

## Product or overlay
- Type: overlay (guide drawn on the user's own floor)
- What the real version would sense: the floor surface in front of the door
- Stand-in for the preview: a virtual floor tile area (90 x 90 cm) placed on the preview floor in front of the user at start; no recognition needed.

## Where things live
- Where the user is looking during the main task: down at the floor, about 60 to 90 cm in front of the knees.
- Pattern: flat on the floor, centred 80 cm in front of the user, 80 cm diameter (default), 8-fold symmetric design: dot grid, outer petals, inner petals, centre diya.
- Step card: small card standing at the near edge of the pattern, 20 cm tall, tilted up toward the user, showing step number, instruction and the colour to use.
- Colour swatch: a 6 cm disc of the current colour next to the step card.
- Next / Back buttons: two big buttons (10 cm) either side of the step card, at floor-card height.

## Hands and input
- Next step: pinch the big Next button.
- Previous step: pinch Back.
- Restart: on the finale card, pinch "Start again".
- Targets are big and highlight when aimed at.
- Voice: none.

## When things show
- Current layer: bright and gently pulsing; completed layers stay at full colour; future layers hidden.
- Step card: always at the pattern's near edge, updates per step.
- Finale: after the last layer, the whole rangoli shimmers once and a small diya flame lights at the centre; card says "Shubh Deepavali".
- Out of view: none needed; everything sits in the downward view.

## Done criteria
Each one can be checked in Lens Studio's preview.
1. At start, a dot grid appears flat on the floor in front of the user with a step card reading "Step 1 of 6: Place the dots" and a white swatch.
2. Pinching Next reveals the next layer in its own colour and updates the card and swatch.
3. Pinching Back returns to the previous layer.
4. After step 6, the full rangoli is shown, the diya flame lights and the card reads "Shubh Deepavali".
5. Pinching "Start again" resets to step 1.

## Out of scope
- Recognising real powder lines or checking the user's accuracy.
- Choosing between multiple designs.

## Risks and open questions
- Real floor placement and comfort while kneeling: feel unproven.
- Coloured layers on an additive display may look lighter than real powder: colours kept bright on purpose.

## Build notes for CLAD
- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Use Spectacles Interaction Kit (SIK) and UI Kit for all interactions, so they work with the mouse in Interactive Preview and with LEAF.
- Build any stand-in exactly as described above, and keep it obvious in the scene.
- Use real-world scale in centimeters. Keep content inside the user's view during the main task.
- The display is additive: black renders as transparent. Don't rely on black or very dark content to be seen; keep text light and readable from where the user stands.
- Get the basic flow working first, then add detail.
- Write LEAF scenarios for each done criterion, run them in preview, and report which pass. Say which criteria have no test.
- Don't record, identify, or follow people.

## After the build: judge it
This part is for you, after CLAD finishes.

1. **Does it work?** Ask your agent which LEAF tests passed and which done criteria have no test.
2. **Walk around it.** Open the preview in Interactive Preview. Use WASD to move, Q and E to go down and up, and right-drag (or hold Shift) to look around. Clicking acts as a pinch. Stand where a user would and look at the task.
3. **Ask the three questions.**
   - Does it use what I'm looking at?
   - Does it put something in my space, where it belongs?
   - Does it free my hands or let me keep my eyes up?
   - Would it be just as good on a phone? If so, what would make it need the glasses?
4. **Check comfort.**
   - Everything I need is in view while I do the task. Nothing sits at the edges, behind me, or stuck to my face.
   - Every control is within reach of someone standing there.
   - Text reads easily from where I stand. No dark UI disappearing.
   - Things show when needed and get out of the way.
5. **Label what you know.** Write "logic proven" next to anything the tests and preview show working, and "feel unproven" next to anything only real glasses could tell you (comfort over time, real hand tracking, real recognition).
6. **Fix with design notes, not code.** Tell your agent what to change in design terms, for example: "Move the step card 15 cm lower and next to the pan. Make the Next button twice as big. Re-run the tests." If a fix takes under a minute, like nudging a panel, do it yourself in the scene.
7. **Submit.** Record a video under 3 minutes of your Lens in the preview, public on YouTube. Make your repo public with your Lens Studio project and this `devpost/` folder. Details are on the hackathon site: https://learn-specs.devpost.com/resources

