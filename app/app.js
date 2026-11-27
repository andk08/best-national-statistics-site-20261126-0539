// NusaStat app: hash router + views. All rendering is client-side, all data is
// local (data.js), no network request is ever made.
import { META, KPI, SERIES, SECTORS, AGE_BANDS, PROVINCES, TRADE, PEOPLE, RELEASES } from "./data.js";
import { lineChart, barChart, donutChart, pyramid } from "./charts.js";

const root = document.getElementById("view");
const navLinks = [...document.querySelectorAll("[data-route]")];

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function kpiCards(list) {
  return `<div class="kpis">${list
    .map(
      (k) => `<div class="kpi"><div class="kpi-label">${esc(k.label)}</div>
        <div class="kpi-value">${esc(k.value)}</div>
        <div class="kpi-sub">${esc(k.sub)}</div>
        <div class="kpi-change">${esc(k.change)}</div></div>`,
    )
    .join("")}</div>`;
}

function card(title, sub, body, wide = false) {
  return `<section class="card${wide ? " wide" : ""}"><h2>${esc(title)}</h2>
    <p class="card-sub">${esc(sub)}</p>${body}</section>`;
}

function rangeButtons(current, key) {
  return `<div class="range" role="group" aria-label="Range">
    <button data-range="5" data-key="${key}" class="${current === 5 ? "on" : ""}">5 years</button>
    <button data-range="10" data-key="${key}" class="${current === 10 ? "on" : ""}">10 years</button></div>`;
}

let dashRange = 10;

function homeView() {
  const yrs = SERIES.years;
  const slice = (arr) => (dashRange === 5 ? arr.slice(-5) : arr);
  const labels = slice(yrs);
  const growth = slice(SERIES.gdpGrowth);
  const pop = slice(SERIES.population);
  const rows = yrs
    .map((y, i) => `<tr><td>${y}</td><td>${SERIES.gdpGrowth[i].toFixed(2)}%</td><td>${SERIES.population[i].toFixed(1)}</td><td>${SERIES.inflation[i].toFixed(2)}%</td><td>${SERIES.poverty[i].toFixed(2)}%</td><td>${SERIES.unemployment[i].toFixed(2)}%</td></tr>`)
    .reverse()
    .join("");
  return `
  <div class="hero"><h1>Indonesia in numbers</h1>
    <p>Population, economy, prices, work and welfare — the headline figures for the
    world's fourth most populous country, updated ${esc(META.updated)}, in one place.</p></div>
  ${kpiCards(KPI.slice(0, 4))}
  <div class="grid">
    ${card("Real GDP growth", "Annual change in gross domestic product, %",
      rangeButtons(dashRange, "dash") + lineChart({ labels, values: growth, unit: "%" }))}
    ${card("Population", "Millions of people, end of year",
      barChart({ labels, values: pop, unit: "" }))}
  </div>
  ${card("Key indicators, 2015–2024", "Click a column header to sort. All figures as published; see the note below.",
    `<div class="table-wrap"><table id="ind-table" class="sortable">
      <thead><tr><th data-sort="0" data-type="num">Year</th><th data-sort="1" data-type="num">GDP growth %</th>
      <th data-sort="2" data-type="num">Population (m)</th><th data-sort="3" data-type="num">Inflation %</th>
      <th data-sort="4" data-type="num">Poverty %</th><th data-sort="5" data-type="num">Unemployment %</th></tr></thead>
      <tbody>${rows}</tbody></table></div>`, true)}
  ${card("Latest releases", "What landed most recently",
    `<ul class="releases">${RELEASES.map((r) => `<li><span class="rel-date">${esc(r.date)}</span>
      <span class="rel-tag">${esc(r.tag)}</span> ${esc(r.title)}</li>`).join("")}</ul>`, true)}
  <p class="source-note">${esc(META.note)}</p>`;
}

function populationView() {
  const rows = PROVINCES.map(
    (p) => `<tr><td>${esc(p.name)}</td><td>${p.pop.toFixed(2)}</td><td>${p.density.toLocaleString("en-US")}</td><td>${p.share.toFixed(1)}%</td></tr>`,
  ).join("");
  return `
  <div class="hero"><h1>Population</h1>
    <p>283.5 million people across 38 provinces — more than half of them on Java,
    an island that holds 6% of the land.</p></div>
  ${kpiCards(KPI.filter((k) => ["pop", "life", "hdi"].includes(k.id)))}
  <div class="grid">
    ${card("Age structure, 2024", "Share of population by age band and sex",
      pyramid(AGE_BANDS))}
    ${card("Population, 2015–2024", "Millions, end of year",
      barChart({ labels: SERIES.years, values: SERIES.population, color: "#3a6ea5" }))}
  </div>
  ${card("Largest provinces", "Type to filter. Click a column header to sort.",
    `<input id="prov-search" type="search" placeholder="Filter provinces…" aria-label="Filter provinces">
     <div class="table-wrap"><table id="prov-table" class="sortable">
      <thead><tr><th data-sort="0" data-type="str">Province</th><th data-sort="1" data-type="num">Population (m)</th>
      <th data-sort="2" data-type="num">Density / km²</th><th data-sort="3" data-type="num">Share %</th></tr></thead>
      <tbody>${rows}</tbody></table></div>`, true)}
  <p class="source-note">${esc(META.note)}</p>`;
}

function economyView() {
  const legend = SECTORS.map(
    (s, i) => `<li><span class="dot" style="background:${["#0e7a6d", "#c98a1b", "#3a6ea5", "#7a4a9e", "#b3543f", "#5a8a3c", "#8a6d3b", "#4a7a8c", "#9e9e9e"][i]}"></span>
      ${esc(s.name)} <b>${s.share}%</b></li>`,
  ).join("");
  return `
  <div class="hero"><h1>Economy</h1>
    <p>South-East Asia's largest economy: US$ 1.37 trillion of output in 2024,
    growing just over 5% a year, with a trade surplus for a fifth year running.</p></div>
  ${kpiCards(KPI.filter((k) => ["gdp", "gdppc", "infl"].includes(k.id)))}
  <div class="grid">
    ${card("GDP by sector, 2024", "Share of gross domestic product",
      `<div class="donut-wrap">${donutChart(SECTORS)}<ul class="legend">${legend}</ul></div>`)}
    ${card("GDP growth, 2015–2024", "Annual change, %",
      lineChart({ labels: SERIES.years, values: SERIES.gdpGrowth, unit: "%" }))}
  </div>
  <div class="grid">
    ${card("Inflation, 2015–2024", "Consumer prices, year on year, %",
      lineChart({ labels: SERIES.years, values: SERIES.inflation, unit: "%", color: "#b3543f" }))}
    ${card("Trade, 2024", "Goods trade in US dollars",
      `<div class="kpis">${TRADE.map((t) => `<div class="kpi"><div class="kpi-label">${esc(t.label)}</div>
        <div class="kpi-value">${esc(t.value)}</div><div class="kpi-sub">${esc(t.sub)}</div></div>`).join("")}</div>`)}
  </div>
  <p class="source-note">${esc(META.note)}</p>`;
}

function peopleView() {
  return `
  <div class="hero"><h1>People</h1>
    <p>Schooling, health and work: how Indonesians live, learn and earn — and where
    the gaps still are.</p></div>
  ${kpiCards(KPI.filter((k) => ["unemp", "poverty", "life", "hdi"].includes(k.id)))}
  <div class="grid">
    ${card("Poverty rate, 2015–2024", "Share of population below the poverty line, %",
      lineChart({ labels: SERIES.years, values: SERIES.poverty, unit: "%", color: "#5a8a3c" }))}
    ${card("Unemployment, 2015–2024", "Open unemployment rate, %",
      lineChart({ labels: SERIES.years, values: SERIES.unemployment, unit: "%", color: "#7a4a9e" }))}
  </div>
  ${card("Education, health & work", "Latest published figures",
    `<div class="kpis">${PEOPLE.map((p) => `<div class="kpi"><div class="kpi-label">${esc(p.label)}</div>
      <div class="kpi-value">${esc(p.value)}</div><div class="kpi-sub">${esc(p.sub)}</div></div>`).join("")}</div>`, true)}
  <p class="source-note">${esc(META.note)}</p>`;
}

const ROUTES = {
  "/": homeView,
  "/penduduk": populationView,
  "/ekonomi": economyView,
  "/sosial": peopleView,
};

function sortTable(table, col, type) {
  const tbody = table.querySelector("tbody");
  const rows = [...tbody.querySelectorAll("tr")];
  const dir = table.dataset.dir === "asc" && Number(table.dataset.col) === col ? "desc" : "asc";
  table.dataset.dir = dir;
  table.dataset.col = String(col);
  rows.sort((a, b) => {
    const av = a.cells[col].textContent.trim();
    const bv = b.cells[col].textContent.trim();
    const cmp = type === "num" ? Number(av.replace(/[^0-9.-]/g, "")) - Number(bv.replace(/[^0-9.-]/g, "")) : av.localeCompare(bv);
    return dir === "asc" ? cmp : -cmp;
  });
  tbody.append(...rows);
}

function bindView() {
  document.querySelectorAll("table.sortable th[data-sort]").forEach((th) => {
    th.addEventListener("click", () => sortTable(th.closest("table"), Number(th.dataset.sort), th.dataset.type));
  });
  document.querySelectorAll("[data-range]").forEach((btn) => {
    btn.addEventListener("click", () => {
      dashRange = Number(btn.dataset.range);
      render();
    });
  });
  const search = document.getElementById("prov-search");
  if (search) {
    search.addEventListener("input", () => {
      const q = search.value.toLowerCase();
      document.querySelectorAll("#prov-table tbody tr").forEach((tr) => {
        tr.style.display = tr.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    });
  }
  window.__shotReady = true;
}

function render() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const view = ROUTES[hash] || ROUTES["/"];
  const titles = { "/": "Dashboard", "/penduduk": "Population", "/ekonomi": "Economy", "/sosial": "People" };
  document.title = `NusaStat — ${titles[hash] || "Dashboard"} · Statistics of Indonesia`;
  root.innerHTML = view();
  navLinks.forEach((a) => a.classList.toggle("active", a.dataset.route === hash));
  window.__shotReady = false;
  bindView();
}

window.addEventListener("hashchange", render);
render();
