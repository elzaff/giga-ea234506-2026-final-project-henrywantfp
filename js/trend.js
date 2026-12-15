// #trend · owner: Sjankaczar · issue M2
// National annual vehicle counts from data/history.js.
(() => {
  const root = document.getElementById("trend");
  const NS = "http://www.w3.org/2000/svg";
  const types = [
    { key: "cars", name: "Passenger cars", column: 1, color: "var(--car)" },
    { key: "buses", name: "Buses", column: 2, color: "var(--bus)" },
    { key: "trucks", name: "Trucks", column: 3, color: "var(--truck)" },
    { key: "motorcycles", name: "Motorcycles", column: 4, color: "var(--motorcycle)" }
  ];
  const width = 900, height = 230;
  const left = 80, right = 740, top = 32, bottom = 178;
  const maxY = 180000000;
  let selectedYear = null;

  // National history does not depend on the current province, sort, or island filter.
  render();

  function render() {
    const section = document.createElement("section");
    section.className = "trend-chart";
    const start = HISTORY[0][5], end = HISTORY.at(-1)[5];
    const increase = FP.oneDecimal((end / start - 1) * 100);
    const summary = document.createElement("p");
    summary.className = "trend-summary";
    summary.textContent = `The national fleet grew from ${FP.oneDecimal(start / 1e6)} to ${FP.oneDecimal(end / 1e6)} million vehicles. Select a bar for that year's national counts by type.`;
    const legend = document.createElement("ul");
    legend.className = "trend-legend";
    for (const type of types) {
      const item = document.createElement("li");
      const swatch = document.createElement("span");
      swatch.className = "trend-swatch";
      swatch.style.backgroundColor = type.color;
      swatch.setAttribute("aria-hidden", "true");
      item.append(swatch, document.createTextNode(type.name));
      legend.append(item);
    }
    const readout = document.createElement("div");
    readout.className = "trend-readout";
    readout.setAttribute("role", "status");

    const svg = el("svg", {
      viewBox: `0 0 ${width} ${height}`,
      role: "group",
      "aria-labelledby": "trend-svg-title",
      "aria-describedby": "trend-svg-desc"
    });
    svg.append(
      el("title", { id: "trend-svg-title" }, "National vehicle registrations by year, 2015 to 2025"),
      el("desc", { id: "trend-svg-desc" }, `The line shows the national total, up ${increase}% since 2015. Each stack shows vehicle types. Select a year for its counts.`)
    );

    for (const tick of [0, 60000000, 120000000, 180000000]) {
      const y = yOf(tick);
      svg.append(el("line", { x1: left, x2: right, y1: y, y2: y, class: "trend-gridline" }));
      svg.append(el("text", { x: left - 20, y: y + 4, class: "trend-tick", "text-anchor": "end" }, tick === 0 ? "0" : `${tick / 1e6}m`));
    }

    const step = (right - left) / (HISTORY.length - 1);
    const barWidth = Math.min(30, step * 0.46);
    const totals = [];
    HISTORY.forEach((row, index) => {
      const year = row[0];
      const x = left + index * step;
      const bar = el("g", {
        class: "trend-year-target",
        role: "button",
        tabindex: "0",
        "aria-pressed": "false",
        "data-year": year,
        "aria-label": `${year}, ${FP.count(row[5])} vehicles`
      });
      let accumulated = 0;
      for (const type of types) {
        const value = row[type.column];
        const segmentHeight = value / maxY * (bottom - top);
        const y = yOf(accumulated + value);
        bar.append(el("rect", {
          x: x - barWidth / 2,
          y,
          width: barWidth,
          height: segmentHeight,
          class: "trend-bar-segment",
          style: `fill:${type.color}`
        }));
        accumulated += value;
      }
      totals.push(`${x},${yOf(row[5])}`);
      svg.append(el("text", { x, y: bottom + 20, class: "trend-year", "text-anchor": "middle", "aria-hidden": "true" }, String(year)));

      bar.append(el("rect", {
        x: x - barWidth * 0.75,
        y: yOf(row[5]),
        width: barWidth * 1.5,
        height: bottom - yOf(row[5]),
        class: "trend-bar-hit"
      }));
      const toggle = () => selectYear(selectedYear === year ? null : year, svg, readout);
      bar.addEventListener("click", toggle);
      bar.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        } else if (event.key === "Escape") {
          selectYear(null, svg, readout);
        }
      });
      svg.append(bar);
    });

    svg.append(el("polyline", { points: totals.join(" "), class: "trend-total-line" }));
    HISTORY.forEach((row, index) => {
      const x = left + index * step;
      svg.append(el("circle", { cx: x, cy: yOf(row[5]), r: 3.5, class: "trend-total-point" }));
    });
    // Direct labels for the 2025 stack, to the right of the bars, aligned
    // with each segment. Buses are skipped because its band is under 1px.
    const lastRow = HISTORY[HISTORY.length - 1];
    const bounds = [0];
    for (const type of types) bounds.push(bounds[bounds.length - 1] + lastRow[type.column]);
    for (let i = 0; i < types.length; i++) {
      if (types[i].key === "buses") continue;
      const y = (yOf(bounds[i]) + yOf(bounds[i + 1])) / 2;
      svg.append(el("text", { x: 765, y, class: "trend-type-label", "aria-hidden": "true" }, types[i].name));
    }
    const endY = yOf(end);
    svg.append(
      el("line", { x1: right, x2: right, y1: endY - 4, y2: endY - 12, class: "trend-anchor", "aria-hidden": "true" }),
      el("text", { x: right, y: endY - 17, class: "trend-anchor-label", "text-anchor": "end", "aria-hidden": "true" }, `+${increase}% since 2015`)
    );
    const scroller = document.createElement("div");
    scroller.className = "trend-scroll";
    scroller.append(svg);
    section.append(summary, scroller, legend, readout);
    root.replaceChildren(section);
    document.getElementById("reset").addEventListener("click", () => selectYear(null, svg, readout));
  }

  function selectYear(year, svg, readout) {
    selectedYear = year;
    for (const bar of svg.querySelectorAll(".trend-year-target")) {
      const selected = Number(bar.getAttribute("data-year")) === selectedYear;
      bar.classList.toggle("is-selected", selected);
      bar.setAttribute("aria-pressed", String(selected));
    }
    if (year === null) {
      readout.replaceChildren();
      return;
    }
    const row = HISTORY.find(item => item[0] === year);
    const title = document.createElement("strong");
    title.textContent = `${year} · ${FP.count(row[5])} vehicles`;
    const counts = document.createElement("p");
    counts.textContent = types.map(type => `${type.name} ${FP.count(row[type.column])}`).join(" · ");
    readout.replaceChildren(title, counts);
  }

  function yOf(value) { return bottom - value / maxY * (bottom - top); }
  function el(tag, attrs, text) {
    const node = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    return node;
  }
})();
