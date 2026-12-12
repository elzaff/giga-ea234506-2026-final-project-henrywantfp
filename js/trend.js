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
  const left = 80, right = 660, top = 20, bottom = 178;
  const maxY = 180000000;
  let selectedYear = null;

  // Any dashboard reset or province/filter change clears the year selection too.
  FP.subscribe(() => {
    selectedYear = null;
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
      el("desc", { id: "trend-svg-desc" }, "Each stacked bar shows passenger cars, buses, trucks and motorcycles. Direct labels identify the four segments at 2025. A line connects the annual national totals. Activate a year bar for its exact counts.")
    );

    for (const tick of [0, 60000000, 120000000, 180000000]) {
      const y = yOf(tick);
      svg.append(el("line", { x1: left, x2: right, y1: y, y2: y, class: "trend-gridline" }));
      svg.append(el("text", { x: left - 20, y: y + 4, class: "trend-tick", "text-anchor": "end" }, tick === 0 ? "0" : `${tick / 1000000}m`));
    }

    const step = (right - left) / (HISTORY.length - 1);
    const barWidth = Math.min(30, step * 0.46);
    const totals = [];
    let lastSegments = [];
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
      const segments = [];
      for (const type of types) {
        const value = row[type.column];
        const segmentHeight = value / maxY * (bottom - top);
        const y = yOf(accumulated + value);
        segments.push({ type, centerY: y + segmentHeight / 2 });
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
      if (index === HISTORY.length - 1) lastSegments = segments;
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

    // Label the final stack directly. Leader lines separate the tiny bus and truck
    // segments so every vehicle type remains readable without a detached legend.
    const labelY = { cars: 169, buses: 202, trucks: 185 };
    for (const { type, centerY } of lastSegments) {
      const targetY = labelY[type.key] ?? centerY;
      svg.append(el("polyline", {
        points: `${right + barWidth / 2},${centerY} 692,${centerY} 702,${targetY}`,
        class: "trend-series-leader",
        style: `stroke:${type.color}`
      }));
      svg.append(el("text", {
        x: 710,
        y: targetY + 4,
        class: "trend-series-label",
        style: `fill:${type.color}`
      }, type.name));
    }

    svg.append(el("polyline", { points: totals.join(" "), class: "trend-total-line" }));
    HISTORY.forEach((row, index) => {
      const x = left + index * step;
      svg.append(el("circle", { cx: x, cy: yOf(row[5]), r: 3.5, class: "trend-total-point" }));
    });
    section.append(heading, summary, instruction, svg, tooltip);
    root.replaceChildren(section);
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
    const leftInSection = targetBox.left - sectionBox.left + targetBox.width / 2;
    const topInSection = targetBox.top - sectionBox.top;
    const tooltipWidth = tooltip.offsetWidth;
    const leftPosition = Math.max(8, Math.min(leftInSection - tooltipWidth / 2, section.clientWidth - tooltipWidth - 8));
    tooltip.style.left = `${leftPosition}px`;
    tooltip.style.top = `${Math.max(8, topInSection - tooltip.offsetHeight - 8)}px`;
  }

  function yOf(value) { return bottom - value / maxY * (bottom - top); }
  function el(tag, attrs, text) {
    const node = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    return node;
  }
})();
