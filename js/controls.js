// #controls · sort, island group filter, reset
(() => {
  const sort = document.getElementById("sort");
  const group = document.getElementById("group");
  const jump = document.querySelector(".ranking-jump");
  const rankingTitle = document.getElementById("ranking-title");

  for (const [key, label] of Object.entries(FP.SORTS)) sort.add(new Option(label, key));
  group.add(new Option(FP.groupLabel("all"), "all"));
  for (const name of FP.GROUPS) group.add(new Option(name, name));

  sort.addEventListener("change", () => FP.set({ sort: sort.value }));
  group.addEventListener("change", () => FP.set({ group: group.value }));
  document.getElementById("reset").addEventListener("click", FP.reset);

  FP.subscribe(state => {
    sort.value = state.sort;
    group.value = state.group;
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
