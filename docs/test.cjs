// Exercise the embedded model without browser dependencies.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const model = html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const suite = vm.compileFunction(
  model + "\n(" + run.toString() + ")(assert,console)",
  ["assert", "console"],
);
suite(assert, console);

function run(assert, console) {
  function check() {
    for (const f of fleets)
      for (const u of f.units) {
        assert(safe(u.x, u.y), "Drone entered an obstacle");
        assert(Number.isFinite(u.h), "Invalid heading");
      }
  }
  function finish() {
    for (let n = 0; n < 800 && fleets.some((f) => f.stationary < 78); n++) {
      advance();
      check();
    }
    for (const f of fleets) {
      assert.equal(f.stationary, 78, "Incomplete arrival");
      for (const u of f.units) assert(range(u.x, u.y, u.gx, u.gy) < 0.51);
      assert.equal(new Set(f.units.map((u) => u.gx + "," + u.gy)).size, 78);
    }
  }
  const targets = [
    [979, 320],
    [979, 320],
    [215, 280],
  ];
  for (let id = 0; id < 3; id++)
    for (const mode of ["online", "offline", "enable", "disable"]) {
      reset();
      check();
      if (mode === "offline" || mode === "enable") assert(barrier());
      assert(command(id, ...targets[id]));
      for (let i = 0; i < 36; i++) {
        advance();
        check();
      }
      if (mode === "enable" || mode === "disable") {
        assert(barrier());
        assert.equal(resolves, 2);
      }
      finish();
      console.log(
        names[id],
        mode,
        (fleets[id].duration / 30).toFixed(2) + " s",
      );
    }
  reset();
  assert(command(0, 979, 320));
  assert(command(1, 920, 590));
  assert(command(2, 247, 185));
  for (let i = 0; i < 80; i++) {
    advance();
    check();
  }
  assert(command(1, 368, 570));
  finish();
  assert.equal(resolves, 4);
  reset();
  barrier();
  command(0, 979, 320);
  let protectedTransit = false;
  for (let i = 0; i < 500; i++) {
    advance();
    check();
    if (fleets[0].units.some((u) => beamDistance(u.x, u.y) < 10)) {
      assert.equal(barrier(), false);
      assert.equal(fieldOn, false);
      protectedTransit = true;
      break;
    }
  }
  assert(protectedTransit);
  finish();
  assert(barrier());
  reset();
  check();
  assert.equal(frameNo, 0);
  assert.equal(resolves, 0);
  assert.equal(fieldOn, true);
  let completed = 0;
  for (let j = 0; j < 50; j++) {
    reset();
    if (!command(j % 3, 55 + ((j * 371) % 1090), 50 + ((j * 179) % 660)))
      continue;
    finish();
    completed++;
  }
  assert(completed >= 40);
  console.log(completed, "additional destinations reached out of 50 requests.");
  console.log(
    "PASS: 12 crossings, parallel flight, retargeting, occupied corridor and reset.",
  );
}
