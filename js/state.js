// Shared state and data. Every module reads from here and talks to the others only through FP.set.
//
//   FP.subscribe(render)          render(state) runs once now and again after every change
//   FP.set({ selected: "Jambi" }) change the state; never call it from inside render
//   FP.reset()                    back to the starting view
//   FP.view()                     provinces after the current filter, in the current order
//   FP.format(p, "truk")          the same number, written the same way in every view
window.FP = (() => {
  // One label per measure, so a thing has the same name in every view.
  const SORTS = {
    total: "Total vehicles",
    bus_per_1000: "Buses per 1,000 vehicles",
    truk: "Truck share",
    mobil_penumpang: "Passenger car share",
    sepeda_motor: "Motorcycle share"
  };
  const DEFAULTS = { selected: null, sort: "total", group: "all" };
  const count = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format;
  const oneDecimal = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format;
  const twoDecimals = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format;
  const groupLabel = key => key === "all" ? "All island groups" : key;

  const groupOf = {};
  for (const [group, names] of Object.entries(ISLAND_GROUPS)) {
    for (const name of names) groupOf[name] = group;
  }

  const provinces = KENDARAAN_2025.provinces.map(p => ({
    ...p,
    group: groupOf[p.provinsi],
    bus_per_1000: p.bus / p.total * 1000
  }));

  let state = Object.freeze({ ...DEFAULTS });
  const subscribers = [];

  // One broken module must not take the others down during the demo.
  function run(render) {
    try { render(state); } catch (error) { console.error(error); }
  }

  function set(patch) {
    const next = { ...state, ...patch };
    for (const key of Object.keys(patch)) {
      if (!(key in DEFAULTS)) throw new Error(`Unknown state key: ${key}`);
    }
    if (!Object.hasOwn(SORTS, next.sort)) throw new Error(`Unknown sort: ${next.sort}`);
    if (next.group !== "all" && !Object.hasOwn(ISLAND_GROUPS, next.group)) throw new Error(`Unknown group: ${next.group}`);
    if (next.selected !== null && !Object.hasOwn(groupOf, next.selected)) throw new Error(`Unknown province: ${next.selected}`);

    // The selected province is always visible: a new filter drops a selection outside it,
    // and selecting a province outside the filter shows all provinces again.
    if (next.selected && next.group !== "all" && groupOf[next.selected] !== next.group) {
      if ("group" in patch) next.selected = null;
      else next.group = "all";
    }

    if (Object.keys(DEFAULTS).every(key => next[key] === state[key])) return;
    state = Object.freeze(next);
    subscribers.forEach(run);
  }

  // total and buses per 1,000 as they are, vehicle types as a share of the province in percent
  function value(p, sort = state.sort) {
    return sort === "total" || sort === "bus_per_1000" ? p[sort] : p[sort] / p.total * 100;
  }

  function format(p, sort = state.sort) {
    const v = value(p, sort);
    if (sort === "total") return count(v);
    return sort === "bus_per_1000" ? twoDecimals(v) : `${twoDecimals(v)}%`;
  }

  function view() {
    return provinces
      .filter(p => state.group === "all" || p.group === state.group)
      .sort((a, b) => value(b) - value(a) || a.provinsi.localeCompare(b.provinsi));
  }

  return {
    SORTS,
    GROUPS: Object.keys(ISLAND_GROUPS),
    provinces,
    national: KENDARAAN_2025.national,
    get state() { return state; },
    set,
    reset: () => set(DEFAULTS),
    subscribe(render) { subscribers.push(render); run(render); },
    value,
    format,
    count,
    oneDecimal,
    twoDecimals,
    groupLabel,
    view
  };
})();
