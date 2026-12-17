// Damage detection from photos
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "Damage detection from photos",
  technology: "PyTorch",
  steps: [
    "Photo uploaded",
    "Check focus",
    "Find damage",
    "Score it",
    "Route",
    "Learn from reviews",
  ],
  setting: {
    label: "Accept the model at or above",
    min: 50,
    max: 95,
    step: 5,
    value: 80,
    unit: "% confidence",
  },
};

const samples = [
  { id: "V-901", in: "Roof photo", s: { "hail damage": 91, wear: 7 }, b: 140 },
  { id: "V-902", in: "Siding photo", s: { dent: 62, shadow: 33 }, b: 120 },
  { id: "V-903", in: "Blurry window photo", s: { crack: 70 }, b: 18 },
  { id: "V-904", in: "Beam photo", s: { "structural crack": 94 }, b: 150 },
  { id: "V-905", in: "Door photo", s: { "no damage": 96 }, b: 133 },
];

const decide = (r, k) => {
  if (r.b < 50)
    return stop(
      "Asked for a new photo",
      "Focus score " + r.b + " is under 50, so no result is given",
    );
  const [n, c] = Object.entries(r.s).sort((a, b) => b[1] - a[1])[0];
  if (/structural/.test(n))
    return review("Inspector alerted: " + n, "Structural findings always go to a person");
  return c >= k
    ? done("Report line added: " + n, c + "% meets the " + k + "% bar")
    : review(
        "Inspector picks: " + Object.keys(r.s).join(" or "),
        c + "% is under the " + k + "% bar",
      );
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
