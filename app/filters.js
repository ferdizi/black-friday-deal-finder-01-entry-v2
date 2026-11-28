// filters.js — filter state, filtering, and the five sorts.
// Default sort is "best": verdict first, then dollars saved, then discount.
// Nothing here touches the network; everything runs on the local deal list.

import { DEALS, saved, pct, verdictRank } from "./deals.js";

export const SORTS = {
  best: "Best deals first",
  discount: "Biggest discount",
  savings: "Biggest savings",
  priceAsc: "Lowest price",
  priceDesc: "Highest price",
};

export function defaultFilters() {
  return { q: "", category: "", store: "", verdict: "", minPct: 0, sort: "best" };
}

export function sortDeals(list, sort) {
  const arr = [...list];
  if (sort === "discount") return arr.sort((a, b) => pct(b) - pct(a) || saved(b) - saved(a));
  if (sort === "savings") return arr.sort((a, b) => saved(b) - saved(a) || pct(b) - pct(a));
  if (sort === "priceAsc") return arr.sort((a, b) => a.sale - b.sale);
  if (sort === "priceDesc") return arr.sort((a, b) => b.sale - a.sale);
  return arr.sort((a, b) =>
    verdictRank(a) - verdictRank(b) || saved(b) - saved(a) || pct(b) - pct(a) || (a.id < b.id ? -1 : 1));
}

export function applyFilters(list, f) {
  const q = f.q.trim().toLowerCase();
  return list.filter((d) => {
    if (f.category && d.category !== f.category) return false;
    if (f.store && d.store !== f.store) return false;
    if (f.verdict && d.verdict !== f.verdict) return false;
    if (f.minPct > 0 && pct(d) < f.minPct) return false;
    if (q && !(d.product + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
}

export function countByVerdict(list) {
  const out = { "NEW LOW": 0, "STRONG": 0, "GOOD": 0, "ROUTINE": 0 };
  for (const d of list) out[d.verdict] = (out[d.verdict] || 0) + 1;
  return out;
}
