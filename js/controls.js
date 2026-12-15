// #controls · sort, island group filter, province selection, reset
(() => {
  const sort = document.getElementById("sort");
  const group = document.getElementById("group");
  const province = document.getElementById("province");
  const jump = document.querySelector(".ranking-jump");
  const rankingTitle = document.getElementById("ranking-title");
  const provincesByName = [...FP.provinces].sort((a, b) => a.provinsi.localeCompare(b.provinsi));
  let listedGroup;

  for (const [key, label] of Object.entries(FP.SORTS)) sort.add(new Option(label, key));
  group.add(new Option(FP.groupLabel("all"), "all"));
  for (const name of FP.GROUPS) group.add(new Option(name, name));

  sort.addEventListener("change", () => FP.set({ sort: sort.value }));
  group.addEventListener("change", () => FP.set({ group: group.value }));
  province.addEventListener("change", () => FP.set({ selected: province.value || null }));
  document.getElementById("reset").addEventListener("click", FP.reset);

  FP.subscribe(state => {
    sort.value = state.sort;
    group.value = state.group;
    if (listedGroup !== state.group) {
      province.replaceChildren(new Option("No province selected", ""));
      for (const p of provincesByName) {
        if (state.group === "all" || p.group === state.group) province.add(new Option(p.provinsi, p.provinsi));
      }
      listedGroup = state.group;
    }
    province.value = state.selected ?? "";
  });

  function updateJump() {
    // Keep the first-focus skip link. Only repeat it beside the controls when
    // the ranking starts meaningfully below the opening viewport.
    if (document.activeElement === jump) return;
    const far = rankingTitle.getBoundingClientRect().top + window.scrollY > window.innerHeight + 64;
    jump.hidden = !far;
  }

  const resize = new ResizeObserver(updateJump);
  for (const section of document.querySelectorAll(".masthead, #controls, .panel-map, .panel-detail")) {
    resize.observe(section);
  }
  window.addEventListener("resize", updateJump);
  jump.addEventListener("blur", updateJump);
})();
