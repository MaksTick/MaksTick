# Palanka · The stockade crossing

What happens when a gate closes halfway through a march? This standalone JavaScript study lets you direct 24 infantry, split the company around a stockade and watch it reform on the far side. It explores a movement problem from Palanka with an original map, artwork and simulation.

![A company takes two routes around a closed stockade before reforming on the eastern road.](preview.png)

## Try it

Open [index.html](index.html) in a browser. The file runs offline without a build step or dependencies.

1. Choose **March east**. After about two seconds, press **G** to close the gate.
2. Watch the routes change. If troops are already in the doorway, the gate waits for them to clear it.
3. Try **Line**, **Column** or **Square**. Click the map to redirect the squad. A new order replaces the previous one.

**Space** pauses the simulation. **R** resets the scene. Use the speed button for 1×, 2× or 4× playback.

## How it works

- The planner searches nearby positions for a complete formation. It shifts the marker when space is tight and rejects orders that cannot fit.
- Each soldier takes a direct path when possible. Otherwise, A* searches an eight-way grid with a Euclidean heuristic. Visibility checks remove unnecessary turns and prevent diagonal shortcuts through blocked corners.
- Soldiers adjust their spacing in crowds. As they approach the goal, they can exchange assigned posts to avoid crossing paths. A gate change triggers a fresh route search.
- A fixed 20 Hz simulation drives an HTML Canvas display. The report counts expanded cells across all searches and pair corrections across all ticks for the current order.

## Reproducible example

With the default square and **March east**, the company takes **11.20 s** through the open gate. Closing it after 42 ticks (2.10 s) increases the time to **13.55 s**. All 24 soldiers reach distinct posts in both runs. These are simulated travel times for this map, independent of browser frame rate.

Run the checks with Node.js from this directory.

```sh
node test.cjs
```

The test runner reads the simulation directly from the HTML. It covers 18 crossing scenarios, 63 formation and turnaround cases, and 200 seeded map clicks. In the recorded run, 169 clicks resulted in complete formations and 31 were declined for lack of space.

## Scope and credits

This is a movement experiment on flat ground. Separation is a soft steering rule, so sprites can overlap briefly in tight spaces. Combat, progression and a full game runtime are outside the demo.

| File | Visual content | Tool | Date | Checked by |
| --- | --- | --- | --- | --- |
| index.html | Procedural terrain, soldiers, palisade, emblem and formation icons | OpenAI Codex, Canvas and SVG | 2026-12-31 | Codex in Chrome |
| preview.png | Screenshot of the running demo | Chrome via Playwright | 2026-12-31 | Codex |
