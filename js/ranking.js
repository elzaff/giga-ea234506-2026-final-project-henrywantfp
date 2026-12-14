// #ranking · owner: proprophet2503 · issue M5
// Horizontal bars for every province in FP.view(), starting at zero, in the current sort and filter.
// Each bar is a button, so Tab reaches it and Enter or Space selects it.
(() => {
  const root = document.getElementById("ranking");

  // One listener on the container survives every re-render.
  root.addEventListener("click", event => {
    const bar = event.target.closest("button[data-province]");
    if (!bar) return;
    const name = bar.dataset.province;
    FP.set({ selected: FP.state.selected === name ? null : name });
  });

  FP.subscribe(state => {
    const list = FP.view();
    const max = Math.max(...list.map(p => FP.value(p)));
    const focused = root.contains(document.activeElement) ? document.activeElement.dataset.province : null;

    // First line of the ranking, so nobody reads the bars as another measure or group (T3, #30).
    const scope = document.createElement("p");
    scope.className = "ranking-scope";
    const group = state.group === "all" ? "All island groups" : state.group;
    scope.textContent = `${FP.SORTS[state.sort]} · ${group} · ${list.length} provinces`;

    const caption = document.createElement("p");
    caption.className = "ranking-caption";
    caption.textContent = "Highest first. Bars start at zero. Select a bar to see its details.";

    const ol = document.createElement("ol");
    ol.className = "ranking-list";
    ol.classList.toggle("has-selection", list.some(p => p.provinsi === state.selected));
    for (const p of list) ol.append(row(p, max, state));
    root.replaceChildren(scope, caption, ol);

    // The old button is gone after the re-render, so give the keyboard user the same province back.
    if (focused) root.querySelector(`[data-province="${CSS.escape(focused)}"]`)?.focus();
  });

  function row(p, max, state) {
    const li = document.createElement("li");
    const bar = document.createElement("button");
    bar.type = "button";
    bar.className = "ranking-row";
    bar.dataset.province = p.provinsi;
    const isSelected = p.provinsi === state.selected;
    bar.classList.toggle("is-selected", isSelected);
    bar.setAttribute("aria-pressed", String(isSelected));
    bar.innerHTML = `<span class="ranking-name"></span><span class="ranking-track"><span class="ranking-bar"></span></span><span class="ranking-value"></span>`;
    bar.querySelector(".ranking-name").textContent = p.provinsi;
    bar.querySelector(".ranking-bar").style.width = `${FP.value(p) / max * 100}%`;
    bar.querySelector(".ranking-value").textContent = FP.format(p);
    li.append(bar);
    return li;
  }
})();
