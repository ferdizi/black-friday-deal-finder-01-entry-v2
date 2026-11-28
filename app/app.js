// app.js — wires the page together: hash routing, the filter toolbar,
// the stats strip, and the deal grid. All data is local; no network calls.

import { DEALS, CATEGORIES, STORES, VERDICTS, bestDeal, money, saved } from "./deals.js";
import { SORTS, defaultFilters, sortDeals, applyFilters, countByVerdict } from "./filters.js";
import { gridHtml, detailHtml, esc } from "./views.js";

const root = document.getElementById("app");
const filters = defaultFilters();
const best = bestDeal();
const counts = countByVerdict(DEALS);

function option(value, label, selected) {
  return `<option value="${value}"${selected === value ? " selected" : ""}>${label}</option>`;
}

function toolbarHtml() {
  return `<div class="toolbar" role="search">
    <input id="q" type="search" placeholder="Search deals…" value="${esc(filters.q)}" aria-label="Search deals">
    <select id="category" aria-label="Category">${option("", "All categories")}${CATEGORIES.map((c) => option(c, c, filters.category)).join("")}</select>
    <select id="store" aria-label="Store">${option("", "All stores")}${STORES.map((s) => option(s, s, filters.store)).join("")}</select>
    <select id="verdict" aria-label="Verdict">${option("", "Any verdict")}${VERDICTS.map((v) => option(v, v, filters.verdict)).join("")}</select>
    <select id="minPct" aria-label="Minimum discount">${option(0, "Any discount")}${[30, 40, 50, 60].map((p) => option(p, p + "% off or more", filters.minPct)).join("")}</select>
    <select id="sort" aria-label="Sort by">${Object.entries(SORTS).map(([k, v]) => option(k, v, filters.sort)).join("")}</select>
    <button id="reset" type="button">Reset</button>
  </div>`;
}

function statsHtml(shown) {
  return `<p class="stats">${DEALS.length} real deals · ${counts["NEW LOW"]} new lows · ${counts.STRONG} strong · ${counts.GOOD} good · ${counts.ROUTINE} routine · ${STORES.length} stores
    <span class="best-line"> · Best: ${best.product} — ${money(best.sale)} (was ${money(best.was)}, ${best.verdict}) at ${best.store}</span>
    · Showing ${shown} of ${DEALS.length} deals</p>`;
}

function renderHome() {
  const list = sortDeals(applyFilters(DEALS, filters), filters.sort);
  root.innerHTML = `${toolbarHtml()}${statsHtml(list.length)}${gridHtml(list)}`;
  bindToolbar();
}

function renderDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  root.innerHTML = d ? detailHtml(d) : `<p class="empty">That deal was not found. <a href="#/">Back to all deals</a>.</p>`;
}

function render() {
  const hash = location.hash || "#/";
  if (hash.startsWith("#/deal/")) return renderDetail(hash.slice(7));
  if (hash.startsWith("#/min/")) {
    const p = parseInt(hash.slice(6), 10);
    if (!Number.isNaN(p)) filters.minPct = p;
  }
  renderHome();
}

function bindToolbar() {
  const q = document.getElementById("q");
  const category = document.getElementById("category");
  const store = document.getElementById("store");
  const verdict = document.getElementById("verdict");
  const minPct = document.getElementById("minPct");
  const sort = document.getElementById("sort");
  const reset = document.getElementById("reset");
  q.addEventListener("input", () => { filters.q = q.value; renderHome(); keepFocus("q"); });
  category.addEventListener("change", () => { filters.category = category.value; renderHome(); });
  store.addEventListener("change", () => { filters.store = store.value; renderHome(); });
  verdict.addEventListener("change", () => { filters.verdict = verdict.value; renderHome(); });
  minPct.addEventListener("change", () => { filters.minPct = parseInt(minPct.value, 10); renderHome(); });
  sort.addEventListener("change", () => { filters.sort = sort.value; renderHome(); });
  reset.addEventListener("click", () => {
    Object.assign(filters, defaultFilters());
    location.hash = "#/";
    renderHome();
  });
}

function keepFocus(id) {
  const el = document.getElementById(id);
  if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
}

window.addEventListener("hashchange", render);
render();
