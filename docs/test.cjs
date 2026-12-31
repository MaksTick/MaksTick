// Run the same simulation that the browser loads, without a DOM or external dependencies.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const code = html.match(/<script id="simulation">([\s\S]+?)<\/script>/)[1];
const run = vm.compileFunction(code + "\n(" + tests.toString() + ")(assert,console);", [
  "assert",
  "console",
]);
run(assert, console);

function tests(assert, console) {
  const kinds = ["Square", "Line", "Column"];
  const east = { x: 78, y: 28 };
  function verify() {
    assert.equal(arrived, N, "Some posts remain empty");
    assert.equal(new Set(troops.map((u) => cell(u.target))).size, N, "Duplicate posts");
    for (let u of troops) {
      assert(clear(u) && dist(u, u.target) < 0.08, "Missed post");
      for (let v of troops) if (v !== u) assert(dist(u, v) > gap, "Crowded final formation");
    }
  }
  function advance() {
    const before = troops.map(({ x, y }) => ({ x, y }));
    tick();
    troops.forEach((u, i) => assert(line(before[i], u), "Crossed an obstacle"));
  }
  for (const kind of kinds) {
    for (const mode of ["open", "closed", "close on approach", "reopen", "occupied", "retarget"]) {
      reset();
      if (mode === "closed" || mode === "reopen") gate();
      assert(order(east, kind));
      let outside = false,
        inside = false,
        delayed = false;
      for (let t = 0; t < 700 && arrived < N; t++) {
        if (t === 42 && (mode === "close on approach" || mode === "reopen")) gate();
        if (mode === "retarget" && t === 100) assert(order({ x: 18, y: 24 }, kind));
        if (mode === "occupied" && !delayed && troops.some((u) => Math.abs(u.x - 48) < 1)) {
          gate();
          assert(waiting && openGate);
          delayed = true;
        }
        advance();
        for (let u of troops)
          if (Math.abs(u.x - 48) < 1) {
            if (Math.abs(u.y - 28) > 16) outside = true;
            else inside = true;
          }
      }
      if (waiting) tick();
      verify();
      if (mode === "occupied") assert(delayed && !openGate && !waiting);
      if (mode === "closed" || mode === "close on approach") assert(outside && !inside);
      if (mode === "open" || mode === "reopen") assert(inside);
      if (mode === "close on approach" || mode === "reopen") assert.equal(plans, 2);
      if (mode === "retarget") assert(goal.x < 48);
      console.log(
        kind,
        mode,
        (elapsed * dt).toFixed(2) + " s",
        expanded + " expansions",
        contacts + " corrections",
      );
    }
  }
  // Try all nine pairs of formations at seven stages of a crossing.
  for (const from of kinds)
    for (const to of kinds)
      for (const at of [0, 35, 85, 100, 140, 250, 350]) {
        reset();
        assert(order(east, from));
        for (let t = 0; t < at; t++) advance();
        if (at === 85) gate();
        if (at === 100) assert(order({ x: 18, y: 28 }, to));
        else assert(order(goal, to, true));
        for (let t = 0; t < 650 && arrived < N; t++) advance();
        verify();
      }
  console.log("63 formation and turnaround cases passed.");
  let seed = 123,
    random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  let passed = 0,
    rejected = 0;
  for (let i = 0; i < 200; i++) {
    reset();
    if (i % 2) gate();
    let p = { x: random() * W, y: random() * H };
    if (!order(p, ["Line", "Column", "Square"][i % 3])) {
      assert(!issued && notice.length > 0);
      verify();
      rejected++;
      continue;
    }
    for (let t = 0; t < 700 && arrived < N; t++) {
      if (i % 4 === 0 && t === 50) gate();
      tick();
      assert(troops.every(clear));
    }
    verify();
    passed++;
  }
  assert(passed >= 160);
  console.log(
    "18 scenarios passed. Random orders:",
    passed,
    "completed,",
    rejected,
    "rejected for space.",
  );
}
