// #table · owner: ilena031 · issue M4
// Every province in FP.view() as an HTML table, in the current sort and filter.
// The province name is a button, so a keyboard or screen reader user can select it here.
(() => {
  const root = document.getElementById("table");

  // The four types, in the order of the Assignment 2 legend.
  const TYPES = [
    { key: "sepeda_motor", label: "Motorcycles" },
    { key: "mobil_penumpang", label: "Passenger cars" },
    { key: "truk", label: "Trucks" },
    { key: "bus", label: "Buses" }
  ];
  const count = n => n.toLocaleString("en-US");

  root.addEventListener("click", event => {
    const button = event.target.closest("button[data-province]");
    if (!button) return;
    const name = button.dataset.province;
    FP.set({ selected: FP.state.selected === name ? null : name });
  });

  FP.subscribe(state => {
    const list = FP.view();
    const focused = root.contains(document.activeElement) ? document.activeElement.dataset.province : null;
    // A share sort gets its own column; total and buses per 1,000 already have one.
    const shareSort = TYPES.some(t => t.key === state.sort);

    const where = state.group === "all" ? "all 38 provinces" : `the ${list.length} provinces of ${state.group}`;
    const columns = [
      { label: "Rank", cell: (p, i) => String(i + 1), numeric: true },
      { label: "Province", header: true },
      { label: "Island group", cell: p => p.group },
      ...(shareSort ? [{ label: FP.SORTS[state.sort], cell: p => FP.format(p, state.sort), numeric: true, sorted: true }] : []),
      { label: "Total vehicles", cell: p => count(p.total), numeric: true, sorted: state.sort === "total" },
      ...TYPES.map(t => ({ label: t.label, cell: p => count(p[t.key]), numeric: true })),
      { label: "Buses per 1,000 vehicles", cell: p => FP.format(p, "bus_per_1000"), numeric: true, sorted: state.sort === "bus_per_1000" }
    ];

    const table = document.createElement("table");
    table.className = "data-table";

    const caption = document.createElement("caption");
    caption.textContent = `Registered vehicles in ${where}, 2025, sorted by ${FP.SORTS[state.sort].toLowerCase()}, highest first. Counts are units; shares are percent of the province's vehicles. 2025 figures are provisional (BPS). Select a province name to see its details.`;
    table.append(caption);

    const headRow = table.createTHead().insertRow();
    for (const c of columns) {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = c.label;
      if (c.numeric) th.className = "num";
      if (c.sorted) th.setAttribute("aria-sort", "descending");
      headRow.append(th);
    }

    const tbody = table.createTBody();
    list.forEach((p, i) => {
      const tr = tbody.insertRow();
      const isSelected = p.provinsi === state.selected;
      if (isSelected) tr.className = "is-selected";
      for (const c of columns) {
        if (c.header) {
          const th = document.createElement("th");
          th.scope = "row";
          const button = document.createElement("button");
          button.type = "button";
          button.dataset.province = p.provinsi;
          button.setAttribute("aria-pressed", String(isSelected));
          button.textContent = p.provinsi;
          th.append(button);
          tr.append(th);
        } else {
          const td = tr.insertCell();
          td.textContent = c.cell(p, i);
          if (c.numeric) td.className = "num";
          if (c.sorted) td.classList.add("is-sorted");
        }
      }
    });

    // Wide table: it scrolls inside its own box, and that box can take keyboard focus to scroll.
    const scroller = document.createElement("div");
    scroller.className = "table-scroll";
    scroller.tabIndex = 0;
    scroller.setAttribute("role", "region");
    scroller.setAttribute("aria-label", "Data table, scrolls sideways");
    scroller.append(table);
    root.replaceChildren(scroller);

    if (focused) root.querySelector(`button[data-province="${CSS.escape(focused)}"]`)?.focus();
  });
})();
