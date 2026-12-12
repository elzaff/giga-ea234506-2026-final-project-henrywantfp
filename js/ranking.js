// #ranking · owner: proprophet2503 · issue M5
// Horizontal bars for every province in FP.view(), starting at zero, in the current sort and filter.
(() => {
  const root = document.getElementById("ranking");

  FP.subscribe(state => {
    const list = FP.view();
    const max = Math.max(...list.map(p => FP.value(p)));

    const caption = document.createElement("p");
    caption.className = "ranking-caption";
    caption.textContent = `${FP.SORTS[state.sort]}, ${list.length} provinces, highest first. Bars start at zero.`;

    const ol = document.createElement("ol");
    ol.className = "ranking-list";
    for (const p of list) ol.append(row(p, max));
    root.replaceChildren(caption, ol);
  });

  function row(p, max) {
    const li = document.createElement("li");
    const bar = document.createElement("div");
    bar.className = "ranking-row";
    bar.innerHTML = `<span class="ranking-name"></span><span class="ranking-track"><span class="ranking-bar"></span></span><span class="ranking-value"></span>`;
    bar.querySelector(".ranking-name").textContent = p.provinsi;
    bar.querySelector(".ranking-bar").style.width = `${FP.value(p) / max * 100}%`;
    bar.querySelector(".ranking-value").textContent = FP.format(p);
    li.append(bar);
    return li;
  }
})();
