// #map · owner: Sjankaczar · issue M2
// Fixed-class choropleth of 2025 totals. Selection is shared through FP.
(() => {
  const root = document.getElementById("map");
  const NS = "http://www.w3.org/2000/svg";
  const byName = new Map(FP.provinces.map(p => [p.provinsi, p]));
  const [first, second, third] = FP.view();
  const overview = `${first.provinsi}, ${second.provinsi} and ${third.provinsi} have the highest totals nationwide.`;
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

  // Shape labels and the detail panel already expose these values to assistive technology.
  const readout = document.createElement("p");
  readout.className = "map-readout";
  readout.setAttribute("aria-hidden", "true");
  const readoutName = document.createElement("strong");
  const readoutCount = document.createElement("span");
  readout.append(readoutName, readoutCount);
  const canHover = matchMedia("(hover: hover)");

  const statusNote = document.createElement("p");
  statusNote.className = "map-status";
  statusNote.setAttribute("role", "status");
  let hovered = null;

  function focusedProvince() {
    const el = document.activeElement;
    return root.contains(el) && el.matches(".province-shape:focus-visible") ? el.dataset.province : null;
  }

  function updateReadout() {
    const selected = FP.state.selected;
    const p = byName.get(hovered ?? focusedProvince() ?? selected);
    if (p) {
      const title = selected && p.provinsi !== selected ? `Preview: ${p.provinsi}` : p.provinsi;
      readoutName.textContent = title;
      readoutCount.textContent = `${FP.count(p.total)} vehicles`;
    } else {
      readoutName.textContent = canHover.matches ? "Point to a province or press Tab." : "Tap a province to see its total.";
      readoutCount.textContent = "";
    }
    readoutCount.hidden = !p;
  }

  function setHovered(target) {
    const path = target?.closest?.(".province-shape:not(.is-outside-group)");
    const name = path?.dataset.province ?? null;
    if (hovered === name) return;
    hovered = name;
    updateReadout();
  }

  root.addEventListener("pointerover", event => {
    if (event.pointerType !== "touch") setHovered(event.target);
  });
  root.addEventListener("pointerout", event => {
    if (event.pointerType !== "touch") setHovered(event.relatedTarget);
  });
  canHover.addEventListener("change", updateReadout);

  function toggleSelection(name) {
    FP.set({ selected: FP.state.selected === name ? null : name });
  }

  root.addEventListener("click", event => {
    const target = event.target.closest("[data-province]");
    if (!target) return;
    // A faded province is context only: activating it must keep the group filter (T4, #7).
    if (target.classList.contains("is-outside-group")) {
      statusNote.textContent = `${target.dataset.province} is outside ${FP.state.group}. Choose All island groups to select it.`;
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
    if (hovered && state.group !== "all" && byName.get(hovered).group !== state.group) hovered = null;
    statusNote.textContent = "";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `${minX - pad} ${minY - pad} ${maxX - minX + pad * 2} ${maxY - minY + pad * 2}`);
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-labelledby", "map-svg-title");
    svg.setAttribute("aria-describedby", "map-caption map-svg-desc");
    svg.classList.add("province-map");
    const title = svgElement("title", { id: "map-svg-title" }, "Total registered vehicles by province, 2025");
    const filtered = state.group === "all" ? "" : " Tab skips provinces outside the selected island group.";
    const desc = svgElement("desc", { id: "map-svg-desc" }, `Select a province for details; select it again to clear it.${filtered}`);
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
        attrs["aria-label"] = `${province.provinsi}: ${FP.count(province.total)} vehicles, class ${rank} of 5`;
      }
      const path = svgElement("path", attrs);
      path.classList.toggle("is-selected", state.selected === province.provinsi);
      path.classList.toggle("is-outside-group", outsideGroup);
      svg.append(path);
    }

    // Selection and focus rings are drawn again in their own groups, after
    // every province, so a later neighbour can no longer paint over the ring.
    // A solid ring marks selection; a dashed ring marks keyboard focus.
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

    svg.addEventListener("focusin", () => {
      const name = focusedProvince();
      const entry = name ? features.find(({ province }) => province.provinsi === name) : null;
      setOutline(focusOutline, entry?.feature);
      if (entry) {
        hovered = null;
        statusNote.textContent = "";
      }
      updateReadout();
    });
    svg.addEventListener("focusout", event => {
      if (event.relatedTarget && svg.contains(event.relatedTarget)) return;
      setOutline(focusOutline, null);
      queueMicrotask(updateReadout);
    });

    const legend = document.createElement("ol");
    legend.className = "map-legend";
    legend.setAttribute("aria-label", "Vehicle counts, lowest class to highest");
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
    caption.id = "map-caption";
    caption.className = "map-caption";
    const context = state.selected
      ? "Other provinces are shown in grey."
      : state.group === "all"
        ? "Sorting the ranking does not change the map."
        : `Provinces outside ${state.group} are faded.`;
    caption.textContent = `Darker shades mean more vehicles. ${overview} ${context}`;
    root.replaceChildren(caption, svg, readout, statusNote, legend);
    // Give the keyboard user the same province back, unless the filter moved it out of the Tab order.
    const next = focused ? root.querySelector(`[data-province="${CSS.escape(focused)}"]`) : null;
    if (next && next.hasAttribute("tabindex")) next.focus();
    updateReadout();
  });

  function svgElement(tag, attrs, text) {
    const el = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    if (text) el.textContent = text;
    return el;
  }
})();
