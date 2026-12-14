// Run: node tests/ranking.test.js
// Draws js/ranking.js into a minimal stand-in for the page and checks the line that names the measure and the group.
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// Only the DOM calls ranking.js makes while it renders.
function element() {
  const el = { children: [], dataset: {}, style: {}, className: "", textContent: "" };
  return Object.assign(el, {
    classList: { toggle() {} },
    addEventListener() {},
    setAttribute() {},
    contains: () => false,
    querySelector: () => element(),
    append(...nodes) { el.children.push(...nodes); },
    replaceChildren(...nodes) { el.children = nodes; }
  });
}

const root = element();
const ctx = vm.createContext({
  console: { error: error => { throw error; } },
  document: { getElementById: () => root, createElement: element }
});
ctx.window = ctx;
for (const file of ["data/data.js", "data/groups.js", "js/state.js", "js/ranking.js"]) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", file), "utf8"), ctx, { filename: file });
}
const { FP } = ctx;
const scope = () => root.children[0].textContent;
const rows = () => root.children.at(-1).children.length;

// the scope is the first thing in the ranking, and its count matches the rows drawn
assert.equal(scope(), "Total vehicles · All island groups · 38 provinces");
assert.equal(rows(), 38);

// it follows the sort, the filter and the reset
FP.set({ sort: "mobil_penumpang" });
assert.equal(scope(), "Passenger car share · All island groups · 38 provinces");
FP.set({ group: "Jawa" });
assert.equal(scope(), "Passenger car share · Jawa · 6 provinces");
assert.equal(rows(), 6);
FP.reset();
assert.equal(scope(), "Total vehicles · All island groups · 38 provinces");

// selecting a province outside the group drops the filter, so the scope must say so
FP.set({ sort: "bus_per_1000", group: "Sumatera" });
assert.equal(scope(), "Buses per 1,000 vehicles · Sumatera · 10 provinces");
FP.set({ selected: "Bali" });
assert.equal(scope(), "Buses per 1,000 vehicles · All island groups · 38 provinces");

console.log("ranking.test.js: ok");
