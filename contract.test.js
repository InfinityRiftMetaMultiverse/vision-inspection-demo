const test = require("node:test");
const assert = require("node:assert/strict");
const {
  project: { setting },
  samples,
  run,
} = require("./rules.js");
test("every supported setting produces repeatable decisions in fixture order", () => {
  const original = JSON.stringify(samples);
  for (let k = setting.min; k <= setting.max; k += setting.step) {
    const rows = run(k);
    assert.deepEqual(
      rows.map((row) => row.id),
      samples.map((row) => row.id),
    );
    assert.deepEqual(run(k), rows);
    for (const row of rows) {
      assert.ok(["stop", "done", "review"].includes(row.result));
      assert.ok(row.why.trim() && row.out.trim());
    }
  }
  assert.equal(JSON.stringify(samples), original);
  assert.deepEqual(run(), run(setting.value));
});

test("the two featured settings produce distinct decisions for the selected case", () => {
  const result = (k) => run(k).find((r) => r.id === "V-902").out;
  assert.notEqual(result(65), result(60));
});
