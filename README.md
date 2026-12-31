![MaksTick — Gameplay Programmer](./skyline.svg)

## I’m Maks. I write gameplay code.

I design game mechanics and write the code that makes them work. My favorite problems come from strategy games, where one click can send an entire formation through a narrow gate.

<p align="center"><kbd> PATHFINDING </kbd> &nbsp; <kbd> UNIT MOVEMENT </kbd> &nbsp; <kbd> REAL-TIME SIMULATION </kbd></p>

### One order. A hundred units. One gate.

Here’s how I’d break that movement problem down.

| Stage | What happens under the hood |
| :--- | :--- |
| **01 &nbsp; Command** | Show the destination immediately. Queue the move for the next simulation tick. |
| **02 &nbsp; Route** | Plan a shared route for the squad. Check the gate’s width against the formation’s footprint. |
| **03 &nbsp; Passage** | Split the ranks into columns that fit. Give each unit a place in line so they don’t all fight for the same gap. |
| **04 &nbsp; Regroup** | Assign formation slots beyond the gate, keeping nearby units together to avoid crossing paths. |

**My first stress test** &nbsp; Send a second squad through from the opposite side. Track how long each unit waits and watch for deadlocks.
