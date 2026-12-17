const p = {
    slug: "vision-inspection",
    tag: "PyTorch",
    title: "Damage detection from photos",
    who: "Construction, manufacturing and property",
    problem:
      "Inspectors sorted hundreds of photos by hand. A tuned vision model finds likely damage, scores it and sends the doubtful or serious ones to an inspector.",
    stack: [
      "PyTorch",
      "TorchVision",
      "OpenCV",
      "Faster R-CNN",
      "CUDA",
      "FastAPI",
      "Docker",
      "MLflow",
    ],
    steps: [
      "Photo uploaded",
      "Check focus",
      "Find damage",
      "Score it",
      "Route",
      "Learn from reviews",
    ],
    knob: {
      l: "Accept the model at or above",
      min: 50,
      max: 95,
      step: 5,
      v: 80,
      u: "% confidence",
    },
    guard: [
      "Blurry photos get no result",
      "Structural findings always reach an inspector",
      "Reviewed photos become training examples",
    ],
  },
  s = p.slug,
  VIDEOS = {},
  m = document.getElementById("m"),
  $ = (i) => document.getElementById(i),
  E = (t) =>
    String(t).replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );
p.rows = samples;
p.f = (item, k, seen) => {
  const o = decide(item, k, seen);
  return {
    r: { done: "auto", review: "review", stop: "block" }[o.result],
    out: o.out,
    why: o.why,
  };
};
const nx = null,
  L = { auto: "Done", review: "Needs a person", block: "Stopped" };
const view = views[s];
if (view) {
  m.style.setProperty("--accent", view[2]);
  document.body.style.background =
    "radial-gradient(ellipse 85% 530px at 90% 0," +
    view[2] +
    "21,transparent),#090d13";
}
m.innerHTML = `<span class="badge client">${view ? E(p.tag) + " · Interactive recreation" : "Engineering study"}</span><h1>${E(view ? view[0] : p.title)}</h1><p class="lead">${E(view ? view[4] : p.problem)}</p>
${view ? `<div class="console"><figure><figcaption>${view[1]}</figcaption><div id="chart"></div></figure><div class="control">` : '<div class="arch">'}<label for="k">${E(p.knob.l)} <b id="kv"></b></label><input type="range" id="k" min="${p.knob.min}" max="${p.knob.max}" step="${p.knob.step}" value="${p.knob.v}"><p class="small">Move the slider to recalculate the batch. Each change clears manual decisions.</p>
<button class="btn" id="run">Run again</button> <button class="btn ghost" id="restore">Reset</button><div id="band"></div><div class="sum" id="sum" aria-live="polite"></div></div>${view ? "</div>" : ""}<h2>${view ? view[3] : "Decisions"}</h2><div class="arch" id="rows"></div><h2>How it works</h2>${view ? `<p>${E(p.problem)}</p>` : ""}<ol class="flow">${p.steps.map((x) => `<li>${E(x)}</li>`).join("")}</ol><p class="small">System architecture</p><div class="stack">${p.stack.map((x) => `<span>${E(x)}</span>`).join("")}</div><p class="note">${view ? "Public recreation of a private workflow. Client details and production code remain confidential under NDA." : "Independent role-specific study."} This browser demo runs the decision rules on sample records. Cloud connections and model outputs are simulated.</p>
<p><a href="https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/vision-inspection#v">Watch the walkthrough ↗</a></p><h2>Design constraints</h2><div class="arch"><ul>${p.guard.map((x) => `<li>${E(x)}</li>`).join("")}</ul></div><h2>Activity</h2><div class="arch"><pre id="log">Nothing has run yet.</pre></div>`;
let ran = 0,
  lines = [];
const log = (t) => {
    lines.unshift(new Date().toLocaleTimeString() + "  " + t);
    $("log").textContent = lines.slice(0, 30).join("\n");
  },
  kv = () => {
    $("kv").textContent = /dollars/.test(p.knob.u)
      ? "$" + (+$("k").value).toLocaleString()
      : $("k").value + p.knob.u;
  };
function draw() {
  if (view) $("chart").innerHTML = instrument(p, +$("k").value);
  const st = {},
    c = { auto: 0, review: 0, block: 0 };
  $("rows").innerHTML = p.rows
    .map((r) => {
      const o = p.f(r, +$("k").value, st);
      c[o.r]++;
      return `<div class="row"><div><b>${r.id}</b><br>${E(r.in)}</div><div><span class="tag ${o.r}">${L[o.r]}</span> <b>${E(o.out)}</b><p class="small">${E(o.why)}</p>${o.r == "review" ? `<div data-i="${r.id}"><button class="btn sm" data-a="approved">Approve</button> <button class="btn sm ghost" data-a="sent back">Send back</button></div>` : ""}</div></div>`;
    })
    .join("");
  $("sum").textContent =
    `${c.auto} done, ${c.review} need a person, ${c.block} stopped`;
  $("band").innerHTML = Object.keys(c)
    .map((k) => '<i class="' + k + '" style="flex:' + c[k] + '"></i>')
    .join("");
  return c;
}
const sl = (t) => new Promise((r) => setTimeout(r, t)),
  fl = [...document.querySelectorAll(".flow li")],
  still = matchMedia("(prefers-reduced-motion:reduce)").matches;
$("run").onclick = async () => {
  $("run").disabled = true;
  for (const l of fl) {
    l.className = "on";
    if (!still) await sl(220);
    l.className = "ok";
  }
  ran = 1;
  const c = draw();
  log(
    `Ran ${p.rows.length} items: ${c.auto} done, ${c.review} need a person, ${c.block} stopped`,
  );
  $("run").disabled = false;
  $("run").textContent = "Run again";
};
$("k").oninput = () => {
  kv();
  if (ran) draw();
};
$("k").onchange = () => {
  if (ran) log("Setting changed to " + $("kv").textContent);
};
$("rows").onclick = (e) => {
  const a = e.target.dataset.a;
  if (!a) return;
  const d = e.target.parentNode;
  log(d.dataset.i + " " + a + " by a person");
  let row = d.closest(".row");
  row.querySelector(".tag").textContent =
    a == "approved" ? "Approved" : "Returned";
  row.querySelector(".tag").className =
    "tag " + (a == "approved" ? "auto" : "block");
  const totals = ["auto", "review", "block"].map(
    (t) => $("rows").querySelectorAll(".tag." + t).length,
  );
  $("sum").textContent =
    totals[0] + " done, " + totals[1] + " pending, " + totals[2] + " stopped";
  [...$("band").children].forEach((el, j) => (el.style.flex = totals[j]));
  d.innerHTML =
    '<p class="small">' +
    (a == "approved"
      ? "Approved in this simulation."
      : "Sent back. Nothing ran.") +
    "</p>";
};
kv();
$("restore").onclick = () => {
  $("k").value = p.knob.v;
  kv();
  draw();
  log("Default settings restored");
};
ran = 1;
draw();
log("Initial sample calculated");
