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
  const left = 80, right = 740, top = 20, bottom = 178;
  const maxY = 180000000;
  let selectedYear = null;

  // A province, filter or sort change only redraws the chart. The chosen year
  // stays selected, and render() reopens its tooltip so the muted bars always
  // have a visible explanation. Reset clears the year: it restores the start view.
  FP.subscribe(() => {
    render();
  });
  document.getElementById("reset").addEventListener("click", () => {
    // FP.reset() emits no update when the dashboard is already at its defaults,
    // so clear a trend-only selection here as well.
    selectedYear = null;
    render();
  });

  function render() {
    const section = document.createElement("section");
    section.className = "trend-chart";
    const heading = document.createElement("h3");
    heading.textContent = "National vehicle fleet, 2015–2025";
    const start = HISTORY[0][5], end = HISTORY[HISTORY.length - 1][5];
    const increase = ((end / start - 1) * 100).toFixed(1);
    const summary = document.createElement("p");
    summary.className = "trend-summary";
    summary.textContent = `National total: ${start.toLocaleString("en-US")} in 2015 to ${end.toLocaleString("en-US")} in 2025, an increase of ${increase}%. This is a national trend, not growth per province.`;
    const instruction = document.createElement("p");
    instruction.className = "trend-instruction";
    instruction.textContent = "Select a year’s bar to see the count for each vehicle type.";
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
    const tooltip = document.createElement("div");
    tooltip.className = "trend-tooltip";
    tooltip.hidden = true;
    tooltip.setAttribute("role", "status");
    tooltip.setAttribute("aria-live", "polite");

    const svg = el("svg", {
      viewBox: `0 0 ${width} ${height}`,
      role: "group",
      "aria-labelledby": "trend-svg-title trend-svg-desc"
    });
    svg.append(
      el("title", { id: "trend-svg-title" }, "National vehicle fleet by year, 2015 to 2025"),
      el("desc", { id: "trend-svg-desc" }, "Each stacked bar shows passenger cars, buses, trucks and motorcycles, in the order of the colour legend. A line connects the annual national totals. Activate a year bar for its exact counts.")
    );

    for (const tick of [0, 60000000, 120000000, 180000000]) {
      const y = yOf(tick);
      svg.append(el("line", { x1: left, x2: right, y1: y, y2: y, class: "trend-gridline" }));
      svg.append(el("text", { x: left - 20, y: y + 4, class: "trend-tick", "text-anchor": "end" }, tick === 0 ? "0" : `${tick / 1000000}m`));
    }

    const step = (right - left) / (HISTORY.length - 1);
    const barWidth = Math.min(30, step * 0.46);
    const totals = [];
    HISTORY.forEach((row, index) => {
      const year = row[0];
      const x = left + index * step;
      const bar = el("g", {
        class: `trend-year-target${selectedYear === null ? "" : selectedYear === year ? " is-selected" : " is-muted"}`,
        role: "button",
        tabindex: "0",
        "aria-pressed": String(selectedYear === year),
        "data-year": year,
        "aria-label": `${year}, total ${row[5].toLocaleString("en-US")}. Show counts by type.`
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
      svg.append(el("text", { x, y: bottom + 20, class: "trend-year", "text-anchor": "middle" }, String(year)));

      bar.append(el("rect", {
        x: x - barWidth * 0.75,
        y: yOf(row[5]),
        width: barWidth * 1.5,
        height: bottom - yOf(row[5]),
        class: "trend-bar-hit"
      }));
      bar.addEventListener("click", () => toggleYear(year, bar, svg, section, tooltip));
      bar.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleYear(year, bar, svg, section, tooltip);
        } else if (event.key === "Escape") {
          selectedYear = null;
          tooltip.hidden = true;
          updateSelection(svg);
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
      svg.append(el("text", { x: 765, y, class: "trend-type-label" }, types[i].name));
    }
    // The legend sits under the chart, like the map's class legend, so an open
    // tooltip above a bar can never cover it.
    section.append(heading, summary, instruction, svg, legend, tooltip);
    root.replaceChildren(section);
    // The chart is rebuilt on every dashboard change, so restore the tooltip
    // for the year that is still selected instead of leaving its bars muted
    // with no visible counts.
    if (selectedYear !== null) {
      const target = svg.querySelector(`[data-year="${selectedYear}"]`);
      if (target) showTooltip(selectedYear, target, section, tooltip);
    }
  }

  function toggleYear(year, target, svg, section, tooltip) {
    if (selectedYear === year) {
      selectedYear = null;
      tooltip.hidden = true;
      updateSelection(svg);
      return;
    }
    selectedYear = year;
    updateSelection(svg);
    showTooltip(year, target, section, tooltip);
  }

  function updateSelection(svg) {
    for (const bar of svg.querySelectorAll(".trend-year-target")) {
      const selected = Number(bar.getAttribute("data-year")) === selectedYear;
      bar.classList.toggle("is-selected", selected);
      bar.classList.toggle("is-muted", selectedYear !== null && !selected);
      bar.setAttribute("aria-pressed", String(selected));
    }
  }

  function showTooltip(year, target, section, tooltip) {
    const row = HISTORY.find(item => item[0] === year);
    tooltip.replaceChildren();
    const title = document.createElement("strong");
    title.textContent = String(year);
    tooltip.append(title);
    for (const type of types) {
      const line = document.createElement("div");
      line.className = "trend-tooltip-row";
      const label = document.createElement("span");
      label.textContent = type.name;
      const value = document.createElement("strong");
      value.textContent = row[type.column].toLocaleString("en-US");
      line.append(label, value);
      tooltip.append(line);
    }
    const total = document.createElement("div");
    total.className = "trend-tooltip-total";
    total.textContent = `Total: ${row[5].toLocaleString("en-US")}`;
    tooltip.append(total);
    tooltip.hidden = false;

    const sectionBox = section.getBoundingClientRect();
    const targetBox = target.getBoundingClientRect();
    const gap = 8;
    const tooltipWidth = tooltip.offsetWidth;
    const tooltipHeight = tooltip.offsetHeight;

    // Open above the selected bar, centred on it, and keep it inside the chart.
    const barCenter = targetBox.left - sectionBox.left + targetBox.width / 2;
    const leftPosition = Math.max(gap, Math.min(barCenter - tooltipWidth / 2, section.clientWidth - tooltipWidth - gap));
    const topPosition = Math.max(gap, targetBox.top - sectionBox.top - tooltipHeight - gap);
    tooltip.style.left = `${leftPosition}px`;
    tooltip.style.top = `${topPosition}px`;
  }

  function yOf(value) { return bottom - value / maxY * (bottom - top); }
  function el(tag, attrs, text) {
    const node = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    return node;
  }
})();
