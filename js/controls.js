// #controls · sort, island group filter, reset
(() => {
  const sort = document.getElementById("sort");
  const group = document.getElementById("group");

  for (const [key, label] of Object.entries(FP.SORTS)) sort.add(new Option(label, key));
  group.add(new Option("All island groups", "all"));
  for (const name of FP.GROUPS) group.add(new Option(name, name));

  sort.addEventListener("change", () => FP.set({ sort: sort.value }));
  group.addEventListener("change", () => FP.set({ group: group.value }));
  document.getElementById("reset").addEventListener("click", FP.reset);

  FP.subscribe(state => {
    sort.value = state.sort;
    group.value = state.group;
  });
})();
