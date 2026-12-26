/* Latin Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Tests for the generated content manifest (js/data/content-index.js).
 *
 * Colloquia and the speaking journey are no longer in the eager load — 80 KB gzipped between
 * them, each wanted on one route. What stops that being a free win is Via Rōmāna, which asks
 * how many conversations are in a group and how many cities are on a leg, on a page that loads
 * neither. The manifest answers those questions from stubs.
 *
 * So the thing to prove is not that the manifest exists but that **the plan cannot tell the
 * difference**. A stub with the wrong item count does not throw: `cleared()` compares answers
 * given against `ceil(items * 0.8)`, so a city stubbed with 10 items instead of 20 would
 * report itself finished halfway, the plan would open the next stage early, and nothing
 * anywhere would log a thing. That case is checked below by loading the stubs in a child
 * process, with no leg file present, and comparing every number against the real thing.
 *
 * Run with: node tests/contentindextest.js
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { execFileSync, spawnSync } = require("child_process");
const root = path.join(__dirname, "..");
global.window = global;

require(path.join(root, "js", "journey.js"));
for (let i = 1; i <= 6; i++) require(path.join(root, "js", `journey-leg${i}.js`));
require(path.join(root, "js", "talk-data.js"));
require(path.join(root, "js", "data", "content-index.js"));

let problems = 0, checks = 0;
const fail = (m) => { console.log("FAIL " + m); problems++; };
const ok = (c, m) => { checks++; if (!c) fail(m); };
const eq = (got, want, m) => ok(got === want, `${m} (got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)})`);

const LL = globalThis.LL;
const J = globalThis.LJ;
const TALKS = globalThis.TALKS;
const GROUPS = globalThis.TALK_GROUPS;

/* ───────── the manifest matches the real content ───────── */
{
  eq(LL.talkIndex.length, GROUPS.length, "every conversation group is in the manifest");
  const listed = LL.talkIndex.flatMap((g) => g.ids);
  eq(listed.length + LL.talkOrphans.length, TALKS.length, "and every dialogue is accounted for");
  eq(new Set(listed).size, listed.length, "with none listed twice");

  for (const g of LL.talkIndex) {
    checks += 2;
    const real = TALKS.filter((t) => t.group === g.id).map((t) => t.id);
    if (g.ids.join(" ") !== real.join(" ")) fail(`${g.id}: the manifest's dialogue ids do not match the data`);
    if (!g.title) fail(`${g.id}: no title, so the plan cannot name the task`);
  }
  /* A dialogue in no known group would vanish from the plan's counts. TalkView has a
     catch-all section for exactly that case; the manifest records them rather than
     dropping them silently. */
  const known = new Set(GROUPS.map((g) => g.id));
  const strays = TALKS.filter((t) => !known.has(t.group)).map((t) => t.id);
  eq(LL.talkOrphans.join(" "), strays.join(" "), "a dialogue outside the group table is recorded, not dropped");

  eq(LL.journeyIndex.length, J.CITIES.length, "every city is in the manifest");
  LL.journeyIndex.forEach((c, i) => {
    checks += 3;
    const real = J.CITIES[i];
    if (c.id !== real.id) fail(`city ${i}: the manifest has ${c.id}, the road has ${real.id}`);
    if (c.leg !== real.leg) fail(`${c.id}: wrong leg`);
    if (c.items !== (real.items || []).length) {
      fail(`${c.id}: the manifest says ${c.items} items, the lesson has ${(real.items || []).length}`);
    }
  });
}

/* ───────── the stubs measure the same as the real thing ─────────
   A child process, with journey.js and the manifest but no leg file, so the stubs are all
   there is — which is exactly the state the plan page is in before anything is fetched. */
{
  const probe = `
    global.window = global;
    require(${JSON.stringify(path.join(root, "js", "journey.js"))});
    require(${JSON.stringify(path.join(root, "js", "data", "content-index.js"))});
    const J = globalThis.LJ;
    console.log(JSON.stringify({
      cities: J.CITIES.length,
      allStubs: J.CITIES.every((c) => c.stub),
      needed: J.CITIES.map((c) => [c.id, J.needed(c)]),
      perLeg: J.LEGS.map((l) => [l.id, J.citiesOfLeg(l.id).length]),
      order: J.CITIES.map((c) => c.id),
    }));
  `;
  const r = spawnSync("node", ["-e", probe], { encoding: "utf8" });
  checks++;
  if (r.status !== 0) {
    fail("the manifest alone does not load: " + (r.stderr || "").split("\n")[0]);
  } else {
    const stub = JSON.parse(r.stdout);
    eq(stub.cities, J.CITIES.length, "the stubs give the road its full length");
    ok(stub.allStubs, "and with no leg file present they really are all stubs");
    eq(stub.order.join(" "), J.CITIES.map((c) => c.id).join(" "), "in the same order as the real road");

    /* The number that matters: how many answers clear a city. */
    const realNeeded = J.CITIES.map((c) => [c.id, J.needed(c)]);
    eq(JSON.stringify(stub.needed), JSON.stringify(realNeeded),
      "and every city needs the same number of answers stubbed as it does loaded");

    const realPerLeg = J.LEGS.map((l) => [l.id, J.citiesOfLeg(l.id).length]);
    eq(JSON.stringify(stub.perLeg), JSON.stringify(realPerLeg), "every leg is the same length either way");
  }
}

/* ───────── a stub is replaced, not appended to ─────────
   The leg files register through LJ.city(). If that appended rather than replacing, every
   city would exist twice after a leg loaded: the road would double in length and the plan
   would ask for twice the work. */
{
  const before = J.CITIES.length;
  const roma = J.CITIES[0];
  J.city({ id: roma.id, leg: roma.leg, name: roma.name, lon: roma.lon, lat: roma.lat, items: roma.items });
  checks += 2;
  eq(J.CITIES.length, before, "re-registering a city does not lengthen the road");
  eq(J.BY_ID.get(roma.id).order, 0, "and it keeps its place on it");
}

/* ───────── the deferred files really are deferred ───────── */
{
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  for (const f of ["talk-data.js", "journey-map.js", "journey-leg1.js", "journey-leg6.js"]) {
    checks++;
    if (html.includes(f)) fail(`js/${f} is in index.html, so every visitor still downloads it`);
  }
  checks += 2;
  if (!html.includes("js/data/content-index.js")) fail("index.html does not load the manifest");
  /* journey.js must come first: the manifest registers stubs through LJ.stub(). */
  if (html.indexOf("js/journey.js") > html.indexOf("js/data/content-index.js")) {
    fail("the manifest is loaded before js/journey.js, so LJ.stub does not exist yet");
  }
}

/* ───────── and it is up to date ───────── */
{
  checks++;
  try {
    execFileSync("node", [path.join(root, "tools", "build-content-index.js"), "--check"], { stdio: "pipe" });
  } catch (e) {
    fail("content-index.js is out of date — run `node tools/build-content-index.js`");
  }
}

console.log(problems ? `content index: ${checks} checks, ${problems} problems` : "All good.");
process.exit(problems ? 1 : 0);
