// #detail · owner: ilena031 · issue M4
// Exact values of the selected province, and a one-line text summary of the current view.
// The summary sits in a live region that is created once and never replaced, so screen readers
// announce every change of selection, sort or filter.
(() => {
  const root = document.getElementById("detail");

  // Vehicle types in the order of the Assignment 2 legend, each with its colour token.
  const TYPES = [
    { key: "sepeda_motor", label: "Motorcycles", colour: "--motorcycle" },
    { key: "mobil_penumpang", label: "Passenger cars", colour: "--car" },
    { key: "truk", label: "Trucks", colour: "--truck" },
    { key: "bus", label: "Buses", colour: "--bus" }
  ];

  // Facts a reader must know before trusting a number. Keys are province names in data.js.
  const NOTES = {
    "Jambi": "Jambi's bus count is unusually high: 11.25 per 1,000 vehicles, against 3.83 for the next province. BPS published this figure; the reason is not in the data.",
    "Papua": "Papua was split in 2022. Papua Selatan, Papua Tengah and Papua Pegunungan have their own figures only from 2025.",
    "Papua Barat": "Papua Barat Daya was split off in 2022 and has its own figures only from 2025.",
    "Papua Selatan": "A new province: it has its own figures only from 2025.",
    "Papua Tengah": "A new province: it has its own figures only from 2025.",
    "Papua Pegunungan": "A new province: it has its own figures only from 2025.",
    "Papua Barat Daya": "A new province: it has its own figures only from 2025."
  };

  const count = n => n.toLocaleString("en-US");
  const NATIONAL_BUS_RATE = (FP.national.bus / FP.national.total * 1000).toFixed(2);

  // Rank among all 38 provinces, not only the ones the filter shows. Same order as FP.view().
  function rank(p, sort, list = FP.provinces) {
    const sorted = [...list].sort((a, b) => FP.value(b, sort) - FP.value(a, sort) || a.provinsi.localeCompare(b.provinsi));
    return sorted.indexOf(p) + 1;
  }

  const summary = document.createElement("p");
  summary.className = "detail-summary";
  summary.setAttribute("aria-live", "polite");
  const body = document.createElement("div");
  root.replaceChildren(summary, body);
  root.tabIndex = -1; // lets focus land here after "Clear selection" removes its own button

  // S2 (#9): on a phone the panel sits below all 38 ranking rows, so after a selection the details
  // are far away. While a province is selected and its details are off screen, a button at the
  // bottom of the window jumps to them. It never moves the page by itself.
  const jump = document.createElement("button");
  jump.type = "button";
  jump.className = "detail-jump";
  jump.dataset.action = "jump";
  jump.hidden = true;
  root.append(jump);

  function placeJump() {
    const name = FP.state.selected;
    // Review on #33: measure the counts table, not the whole panel. The button stays until every
    // count (Buses last) sits clear of the button's own strip at the bottom of the window.
    const counts = body.querySelector(".detail-types") || body;
    const box = counts.getBoundingClientRect();
    const strip = 76; // 16px gap + 44px button + 16px air
    const below = box.bottom > window.innerHeight - strip;
    const above = box.top < 0;
    const show = Boolean(name) && (below || above);
    jump.hidden = !show;
    document.body.classList.toggle("has-detail-jump", show);
    if (show) {
      jump.textContent = `Show details of ${name} ${below ? "↓" : "↑"}`;
      jump.setAttribute("aria-label", `Show details of ${name}`);
    }
  }
  let queued = false;
  const queueJump = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; placeJump(); });
  };
  window.addEventListener("scroll", queueJump, { passive: true });
  window.addEventListener("resize", queueJump);

  root.addEventListener("click", event => {
    if (event.target.closest("button[data-action='clear']")) FP.set({ selected: null });
    if (event.target.closest("button[data-action='jump']")) {
      // Jump at once to the panel heading: a long smooth scroll past 38 rows is slow and moves a lot.
      (root.closest(".panel") || root).scrollIntoView({ block: "start" });
      root.focus({ preventScroll: true });
    }
  });

  FP.subscribe(state => {
    const p = FP.provinces.find(q => q.provinsi === state.selected);
    const text = p ? describe(p, state) : overview(state);
    if (summary.textContent !== text) summary.textContent = text;

    const hadFocus = body.contains(document.activeElement);
    body.replaceChildren(p ? detail(p, state) : empty());
    // The clear button is gone after it is used; keep the keyboard user inside this panel.
    if (hadFocus && !body.contains(document.activeElement)) root.focus();
    queueJump();
  });

  function overview(state) {
    const list = FP.view();
    const where = state.group === "all" ? "all 38 provinces" : `${list.length} provinces of ${state.group}`;
    const top = list[0];
    return `Showing ${where}, sorted by ${FP.SORTS[state.sort].toLowerCase()}. Highest: ${top.provinsi}, ${FP.format(top, state.sort)}. No province selected.`;
  }

  function describe(p, state) {
    const byTotal = `${count(p.total)} vehicles, rank ${rank(p, "total")} of 38 by total`;
    const bySort = state.sort === "total" ? "" : `; ${FP.SORTS[state.sort].toLowerCase()} ${FP.format(p, state.sort)}, rank ${rank(p, state.sort)} of 38`;
    return `Selected ${p.provinsi}, ${p.group}: ${byTotal}${bySort}.`;
  }

  function empty() {
    const wrap = document.createElement("div");
    wrap.className = "detail-empty";
    wrap.innerHTML = `<p>Select a province on the map, in the ranking or in the data table.</p><p class="detail-note"></p>`;
    wrap.querySelector(".detail-note").textContent = `Indonesia: ${count(FP.national.total)} vehicles, ${NATIONAL_BUS_RATE} buses per 1,000.`;
    return wrap;
  }

  function detail(p, state) {
    const wrap = document.createElement("div");
    wrap.className = "detail-body";

    const head = document.createElement("div");
    head.className = "detail-head";
    head.innerHTML = `<div><p class="detail-name"></p><p class="detail-group"></p></div>
      <button type="button" class="detail-clear" data-action="clear">Clear selection</button>`;
    head.querySelector(".detail-name").textContent = p.provinsi;
    head.querySelector(".detail-group").textContent = `${p.group} · ${groupRankText(p, state)}`;
    head.querySelector(".detail-clear").setAttribute("aria-label", `Clear selection of ${p.provinsi}`);

    const facts = document.createElement("dl");
    facts.className = "detail-facts";
    addFact(facts, "Total vehicles", count(p.total), `rank ${rank(p, "total")} of 38`);
    addFact(facts, "Buses per 1,000 vehicles", FP.format(p, "bus_per_1000"),
      `rank ${rank(p, "bus_per_1000")} of 38 · Indonesia ${NATIONAL_BUS_RATE}`);

    const types = document.createElement("table");
    types.className = "detail-types";
    types.innerHTML = `<caption>Vehicles in ${escapeHtml(p.provinsi)} by type, 2025</caption>
      <thead><tr><th scope="col">Type</th><th scope="col">Vehicles</th><th scope="col">Share</th><th scope="col">Rank by share</th></tr></thead>
      <tbody></tbody>`;
    const tbody = types.querySelector("tbody");
    for (const t of TYPES) {
      const tr = document.createElement("tr");
      if (state.sort === t.key) tr.className = "is-sorted";
      tr.innerHTML = `<th scope="row"><span class="swatch" aria-hidden="true"></span></th><td></td><td></td><td></td>`;
      tr.querySelector(".swatch").style.background = `var(${t.colour})`;
      tr.querySelector("th").append(t.label);
      const cells = tr.querySelectorAll("td");
      cells[0].textContent = count(p[t.key]);
      cells[1].textContent = FP.format(p, t.key);
      cells[2].textContent = `${rank(p, t.key)} of 38`;
      tbody.append(tr);
    }

    // B2 (#12): in round 1 all five participants read the large ratio before the bus count,
    // so the counts come first and the two summary figures follow in ordinary type.
    wrap.append(head, types, facts);

    // "Provisional" is stated once, in the page header and the table caption, not again here.
    if (NOTES[p.provinsi]) {
      const note = document.createElement("p");
      note.className = "detail-note";
      note.textContent = NOTES[p.provinsi];
      wrap.append(note);
    }
    return wrap;
  }

  function groupRankText(p, state) {
    const members = FP.provinces.filter(q => q.group === p.group);
    return `rank ${rank(p, state.sort, members)} of ${members.length} in ${p.group} by ${FP.SORTS[state.sort].toLowerCase()}`;
  }

  function addFact(dl, term, value, extra) {
    const div = document.createElement("div");
    div.innerHTML = `<dt></dt><dd><span class="detail-value"></span><span class="detail-extra"></span></dd>`;
    div.querySelector("dt").textContent = term;
    div.querySelector(".detail-value").textContent = value;
    div.querySelector(".detail-extra").textContent = extra;
    dl.append(div);
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  }
})();
