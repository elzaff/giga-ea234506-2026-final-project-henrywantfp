// Run: node tests/state.test.js
// Loads the scripts the way index.html does and checks the data and the shared state.
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const logged = [];
const ctx = vm.createContext({ console: { error: e => logged.push(e.message) } });
ctx.window = ctx;
for (const file of ["data/data.js", "data/history.js", "data/provinces.js", "data/groups.js", "js/state.js"]) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", file), "utf8"), ctx, { filename: file });
}
const { FP, ISLAND_GROUPS, PROVINCE_GEO, HISTORY } = ctx;
const sum = (list, key) => list.reduce((total, p) => total + p[key], 0);
const names = list => [...list].map(p => p.provinsi);

// data: 38 provinces, each in exactly one group and on the map, totals match the national row
assert.equal(FP.provinces.length, 38);
assert.equal(FP.GROUPS.length, 7);
assert.deepEqual([...Object.values(ISLAND_GROUPS).flat()].sort(), names(FP.provinces).sort());
assert.deepEqual([...PROVINCE_GEO].map(g => g.name).sort(), names(FP.provinces).sort());
for (const key of ["total", "bus", "truk", "mobil_penumpang", "sepeda_motor"]) {
  assert.equal(sum(FP.provinces, key), FP.national[key], key);
}
assert.equal(HISTORY.at(-1)[5], FP.national.total);

// island figures from the Assignment 2 dashboard
const busRate = name => {
  const list = FP.provinces.filter(p => p.group === name);
  return (sum(list, "bus") / sum(list, "total") * 1000).toFixed(2);
};
assert.equal(busRate("Sumatera"), "2.09");
assert.equal(busRate("Maluku"), "0.84");

// sort and filter
const first = () => [FP.view()[0].provinsi, FP.format(FP.view()[0])];
assert.deepEqual(first(), ["Jawa Barat", "28,057,560"]);
FP.set({ sort: "bus_per_1000" });
assert.deepEqual(first(), ["Jambi", "11.25"]);
FP.set({ sort: "truk" });
assert.deepEqual(first(), ["Papua Pegunungan", "13.50%"]);
FP.set({ sort: "sepeda_motor" });
assert.deepEqual(first(), ["Nusa Tenggara Barat", "90.49%"]);
FP.set({ sort: "bus_per_1000", group: "Sumatera" });
assert.equal(FP.view().length, 10);
assert.deepEqual(first(), ["Jambi", "11.25"]);

// the selected province is always inside the filter
FP.set({ selected: "Jambi" });
FP.set({ group: "Jawa" });
assert.equal(FP.state.selected, null);
FP.set({ selected: "Bali" });
assert.equal(FP.state.group, "all");

// subscribers: once at the start, once per real change, and one broken module does not stop the rest
let calls = 0;
FP.subscribe(() => { throw new Error("broken module"); });
FP.subscribe(() => { calls++; });
FP.set({ selected: "Bali" });
assert.equal(calls, 1);
FP.reset();
assert.equal(calls, 2);
assert.deepEqual({ ...FP.state }, { selected: null, sort: "total", group: "all" });
assert.ok(logged.every(message => message === "broken module"));

// typos fail loudly
for (const bad of [{ sort: "buss" }, { group: "Java" }, { selected: "Atlantis" }, { year: 2015 }]) {
  assert.throws(() => FP.set(bad), /Unknown/);
}

console.log("state.test.js: ok");
