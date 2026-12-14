// #map · owner: Sjankaczar · issue M2
// Fixed-class choropleth of 2025 totals. Selection is shared through FP.
(() => {
  const root = document.getElementById("map");
  const NS = "http://www.w3.org/2000/svg";
  const byName = new Map(FP.provinces.map(p => [p.provinsi, p]));
  const features = PROVINCE_GEO.map(feature => {
    const province = byName.get(feature.name);
    if (!province) throw new Error(`No vehicle data for map feature: ${feature.name}`);
    return { feature, province };
  });
  const cuts = [500000, 1000000, 3000000, 5000000];
  const classOf = total => {
    const index = cuts.findIndex(cut => total <= cut);
    return index === -1 ? 5 : index + 1;
  };
  const allPoints = PROVINCE_GEO.flatMap(f => f.rings.flat());
  const xs = allPoints.map(point => point[0]);
  const ys = allPoints.map(point => -point[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const pad = 35;
  const ringPath = feature => feature.rings
    .map(ring => ring.map(([x, y], i) => `${i ? "L" : "M"}${x},${-y}`).join(" ") + " Z")
    .join(" ");

  // The focus line and the status line are rebuilt with the map on every render.
  let focusNote = null;
  let statusNote = null;

  function toggleSelection(name) {
    FP.set({ selected: FP.state.selected === name ? null : name });
  }

  root.addEventListener("click", event => {
    const target = event.target.closest("[data-province]");
    if (!target) return;
    // A faded province is context only: activating it must keep the group filter (T4, #7).
    if (target.classList.contains("is-outside-group")) {
      if (statusNote) {
        statusNote.textContent = `${target.dataset.province} is outside the ${FP.state.group} filter. Choose All island groups to select it.`;
      }
      return;
    }
    toggleSelection(target.dataset.province);
  });
  root.addEventListener("keydown", event => {
    const target = event.target.closest("[data-province]");
    if (!target || target.classList.contains("is-outside-group")) return;
    const activates = event.key === "Enter" || event.key === " " || event.code === "Space";
    if (!activates) return;
    event.preventDefault();
    toggleSelection(target.dataset.province);
  });

  FP.subscribe(state => {
    const focused = root.contains(document.activeElement) ? document.activeElement.dataset.province : null;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `${minX - pad} ${minY - pad} ${maxX - minX + pad * 2} ${maxY - minY + pad * 2}`);
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-labelledby", "map-svg-title map-svg-desc");
    svg.classList.add("province-map");
    svg.classList.toggle("has-selection", Boolean(state.selected));
    const title = svgElement("title", { id: "map-svg-title" }, "Indonesia province map: total registered vehicles in 2025");
    const filtered = state.group === "all"
      ? ""
      : " Provinces outside the active island group stay visible as context and are skipped by the keyboard.";
    const desc = svgElement("desc", { id: "map-svg-desc" }, `Five fixed vehicle-count classes: 0 to 500,000; 500,001 to 1,000,000; 1,000,001 to 3,000,000; 3,000,001 to 5,000,000; and over 5,000,000. Select a province with a mouse or keyboard to highlight it across the dashboard. The selected province can be selected again to clear it.${filtered}`);
    svg.append(title, desc);

    const selectedFeature = state.selected
      ? features.find(({ province }) => province.provinsi === state.selected)?.feature
      : null;
    for (const { feature, province } of features) {
      const rank = classOf(province.total);
      const outsideGroup = state.group !== "all" && province.group !== state.group;
      const attrs = {
        d: ringPath(feature),
        class: `province-shape map-class-${rank}`,
        "data-province": province.provinsi,
        "fill-rule": "evenodd"
      };
      // Out-of-group shapes stay visible as context but leave the Tab order (T4, #7).
      if (!outsideGroup) {
        attrs.tabindex = "0";
        attrs.role = "button";
        attrs["aria-pressed"] = String(state.selected === province.provinsi);
        attrs["aria-label"] = `${province.provinsi}: ${province.total.toLocaleString("en-US")} registered vehicles in 2025, class ${rank} of 5${state.selected === province.provinsi ? ", selected" : ""}`;
      }
      const path = svgElement("path", attrs);
      path.append(svgElement("title", {}, `${province.provinsi}: ${province.total.toLocaleString("en-US")} vehicles`));
      path.classList.toggle("is-selected", state.selected === province.provinsi);
      path.classList.toggle("is-outside-group", outsideGroup);
      svg.append(path);
    }

    // Selection and focus rings are drawn again in their own groups, after
    // every province, so a later neighbour can no longer paint over the ring.
    // Each ring is two parallel lines: a dark stroke with a white core.
    const outlineGroup = kind => {
      const group = svgElement("g", { class: `map-outline is-${kind}`, "aria-hidden": "true" });
      group.append(
        svgElement("path", { class: "outline-base", fill: "none", "fill-rule": "evenodd" }),
        svgElement("path", { class: "outline-gap", fill: "none", "fill-rule": "evenodd" })
      );
      return group;
    };
    const selectionOutline = outlineGroup("selected");
    const focusOutline = outlineGroup("focused");
    const setOutline = (group, feature) => {
      const d = feature ? ringPath(feature) : "";
      for (const path of group.children) path.setAttribute("d", d);
    };
    setOutline(selectionOutline, selectedFeature);
    svg.append(selectionOutline, focusOutline);

    // The focus line is visible text for sighted keyboard users; the screen reader
    // already hears the same facts from the shape's aria-label, so it is hidden here.
    focusNote = document.createElement("p");
    focusNote.className = "map-focus-note";
    focusNote.setAttribute("aria-hidden", "true");
    // Blocked activations are announced once through this live region.
    statusNote = document.createElement("p");
    statusNote.className = "map-status";
    statusNote.setAttribute("role", "status");

    const drawFocusOutline = () => {
      const el = document.activeElement;
      const name = el && svg.contains(el) && el.matches(":focus-visible") ? el.dataset.province : null;
      const entry = name ? features.find(({ province }) => province.provinsi === name) : null;
      setOutline(focusOutline, entry ? entry.feature : null);
      focusNote.textContent = entry
        ? `Focused: ${entry.province.provinsi} · ${entry.province.total.toLocaleString("en-US")} vehicles · class ${classOf(entry.province.total)} of 5`
        : "";
      if (entry) statusNote.textContent = "";
    };
    svg.addEventListener("focusin", drawFocusOutline);
    svg.addEventListener("focusout", event => {
      if (event.relatedTarget && svg.contains(event.relatedTarget)) return;
      setOutline(focusOutline, null);
      focusNote.textContent = "";
    });

    const legend = document.createElement("ol");
    legend.className = "map-legend";
    legend.setAttribute("aria-label", "Fixed vehicle count classes, lowest to highest");
    const ranges = ["0–500,000", "500,001–1,000,000", "1,000,001–3,000,000", "3,000,001–5,000,000", ">5,000,000"];
    for (let i = 0; i < 5; i++) {
      const item = document.createElement("li");
      const swatch = document.createElement("span");
      swatch.className = `map-swatch map-class-${i + 1}`;
      swatch.setAttribute("aria-hidden", "true");
      const range = document.createElement("span");
      range.textContent = ranges[i];
      item.append(swatch, range);
      legend.append(item);
    }
    const caption = document.createElement("p");
    caption.className = "map-caption";
    caption.textContent = "2025 total vehicles per province. Select a province to highlight it; select it again to clear.";
    root.replaceChildren(caption, svg, focusNote, statusNote, legend);
    // Give the keyboard user the same province back, unless the filter moved it out of the Tab order.
    const next = focused ? root.querySelector(`[data-province="${CSS.escape(focused)}"]`) : null;
    if (next && next.hasAttribute("tabindex")) next.focus();
  });

  function svgElement(tag, attrs, text) {
    const el = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    if (text) el.textContent = text;
    return el;
  }
})();
