const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "V-901": ["done", "Report line added: hail damage"],
  "V-902": ["review", "Inspector picks: dent or shadow"],
  "V-903": ["stop", "Asked for a new photo"],
  "V-904": ["review", "Inspector alerted: structural crack"],
  "V-905": ["done", "Report line added: no damage"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 95 changes V-901", () => {
  const row = run(95).find((r) => r.id === "V-901");
  assert.deepEqual([row.result, row.out], ["review", "Inspector picks: hail damage or wear"]);
});
