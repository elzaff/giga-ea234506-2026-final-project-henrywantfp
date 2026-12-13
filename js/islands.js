// #islands · owner: henray404 · issue M3
// Two charts per island group: share of each vehicle type, and buses per 1,000 vehicles.
// Both are real tables with bars inside, so the numbers are also there without sight.
(() => {
  const root = document.getElementById("islands");
  const TYPES = [
    { key: "sepeda_motor", label: "Motorcycles", colour: "--motorcycle" },
    { key: "mobil_penumpang", label: "Passenger cars", colour: "--car" },
    { key: "truk", label: "Trucks", colour: "--truck" },
    { key: "bus", label: "Buses", colour: "--bus" }
  ];

  const sum = (list, key) => list.reduce((total, p) => total + p[key], 0);
  const busRate = list => sum(list, "bus") / sum(list, "total") * 1000;
  const groups = FP.GROUPS.map(name => {
    const members = FP.provinces.filter(p => p.group === name);
    const total = sum(members, "total");
    return { name, shares: TYPES.map(t => sum(members, t.key) / total * 100), bus: busRate(members) };
  });
  const national = busRate(FP.provinces);
  const withoutJambi = busRate(FP.provinces.filter(p => p.group === "Sumatera" && p.provinsi !== "Jambi"));

  const swatch = t => `<span class="swatch" style="background:var(${t.colour})" aria-hidden="true"></span>`;

  // The figures never change, so draw once; a filter only moves the highlight.
  root.innerHTML = `<div class="islands-grid">${composition()}${buses()}</div>`;

  FP.subscribe(state => {
    for (const row of root.querySelectorAll("[data-group]")) {
      const chosen = row.dataset.group === state.group;
      row.classList.toggle("is-chosen", chosen);
      row.querySelector("th").setAttribute("aria-current", String(chosen));
    }
  });

  function composition() {
    const rows = [...groups].sort((a, b) => b.shares[0] - a.shares[0]).map(g => `
      <tbody data-group="${esc(g.name)}">
        <tr><th scope="row">${esc(g.name)}</th>${g.shares.map((s, i) => `<td>${swatch(TYPES[i])}${s.toFixed(i === 3 ? 2 : 1)}%</td>`).join("")}</tr>
        <tr aria-hidden="true"><td colspan="5"><div class="share-bar">${g.shares.map((s, i) => `<span style="flex-grow:${s};background:var(${TYPES[i].colour})"></span>`).join("")}</div></td></tr>
      </tbody>`).join("");
    return `<div>
      <h3 id="share-title">Share of each vehicle type</h3>
      <table class="islands-table" aria-labelledby="share-title">
        <caption>Percent of the vehicles in each island group, 2025. Highest motorcycle share first.</caption>
        <thead><tr><th scope="col">Island group</th>${TYPES.map(t => `<th scope="col">${t.label}</th>`).join("")}</tr></thead>
        ${rows}
      </table>
    </div>`;
  }

  function buses() {
    const sorted = [...groups].sort((a, b) => b.bus - a.bus);
    const pct = v => v / sorted[0].bus * 100;
    const rows = sorted.map(g => `
        <tr data-group="${esc(g.name)}"><th scope="row">${esc(g.name)}</th>
          <td class="bus-cell" aria-hidden="true"><div class="bus-plot"><span class="bus-bar" style="width:${pct(g.bus)}%"></span><span class="bus-mean" style="left:${pct(national)}%"></span></div></td>
          <td>${g.bus.toFixed(2)}</td></tr>`).join("");
    return `<div>
      <h3 id="bus-title">Buses per 1,000 vehicles</h3>
      <table class="islands-table bus-table" aria-labelledby="bus-title">
        <caption>2025, highest first. Bars start at zero. The dashed line is the Indonesian average, ${national.toFixed(2)}.</caption>
        <thead class="visually-hidden"><tr><th scope="col">Island group</th><td></td><th scope="col">Buses per 1,000 vehicles</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="islands-note">Sumatera is above the average because of one province. Without Jambi its figure falls from ${groups.find(g => g.name === "Sumatera").bus.toFixed(2)} to ${withoutJambi.toFixed(2)}, below the average.</p>
    </div>`;
  }

  function esc(s) { return s.replace(/&/g, "&amp;"); }
})();
