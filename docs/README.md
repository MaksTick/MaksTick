# Swarm Engine — Tactical Sandbox

Direct 234 drones across a fractured basalt basin. Three independent wings share the airspace. Switch the energy barrier during flight and watch the drones find a new route.

![Three glowing drone wings and an active energy barrier in Ion Basin](preview.png)

## Fly a wing

Open [index.html](index.html) in a browser. Everything runs offline in a single file.

1. Choose **Deploy to beacon** to send Vector across the basin.
2. Press **B** or tap **Energy barrier** to open a shortcut. The field cannot turn on while drones occupy its corridor.
3. Select another wing with **1–3**, its card or its drones. Tap the terrain to send it anywhere. A fresh order replaces that wing’s destination.

**Space** pauses, **R** resets and the speed control cycles through 1×, 2× and 4×.

## Engineering notes

A reverse breadth-first search builds one shared flow field per wing order. Each drone looks ahead along the field, checks sight lines and steers toward its assigned landing point. A spatial hash limits separation checks to nearby drones within a wing. Different wings can overlap. The route overlay shows a representative path.

The simulation runs at 30 fixed steps per second. Canvas draws procedural rock columns, crystalline vents, energy emitters, light halos and drone trails. The terrain is cached separately from moving elements. No libraries or external assets are required.

## Verification

Run `node test.cjs` with Node.js 20 or newer. The tests load the flight model directly from the HTML and check 12 crossings, simultaneous orders, retargeting, barrier occupancy, reset and 50 additional destinations.

On the default Vector crossing, all 78 drones reached their stations in 9.80 simulated seconds with the barrier active and 8.43 seconds with it disabled. These times measure travel in the sandbox, not rendering performance.

The procedural visuals in index.html were created with OpenAI Codex on 2026-12-31. Codex checked the rendering in Chrome and captured preview.png from the running sandbox.
