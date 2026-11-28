// verdict.js — what each verdict means, and the evidence box shown on a deal page.
// Verdicts are earned, not claimed: NEW LOW needs the cheapest price ever seen,
// STRONG needs a deep cut, GOOD a fair cut, ROUTINE is a small cut we still list
// so shoppers are not fooled by a fake "deal".

import { money, saved, pct } from "./deals.js";

export const VERDICT_TEXT = {
  "NEW LOW": "Cheapest price ever seen for this product, verified against past prices.",
  "STRONG": "A deep cut — usually 30% or more off, or a very large dollar saving.",
  "GOOD": "A fair cut. Worth buying if you already wanted it, not a reason to rush.",
  "ROUTINE": "A small cut. Listed so you can see it is routine, not a real bargain.",
};

export function verdictClass(v) {
  return "v-" + v.toLowerCase().replace(" ", "-");
}

export function verdictBlurb(d) {
  const s = saved(d);
  const p = pct(d);
  const lines = [
    `${d.verdict}: ${VERDICT_TEXT[d.verdict]}`,
    `Sale ${money(d.sale)}${d.per || ""} vs usual ${money(d.was)}${d.per || ""} — save ${money(s)}${d.per || ""} (${p}% off).`,
  ];
  if (d.term) lines.push(`Offer terms: ${d.term}.`);
  if (d.note) lines.push(`Note: ${d.note}`);
  if (d.also) lines.push(`Also at: ${d.also}.`);
  return lines;
}

export function verdictBoxHtml(d) {
  const rows = verdictBlurb(d).map((t) => `<p>${t}</p>`).join("");
  return `<section class="evidence" aria-label="Why this verdict">
    <h2>Why this verdict</h2>
    <p class="why">${d.why}</p>
    ${rows}
    <p class="source">Checked ${d.checked} · Source: ${d.source}</p>
  </section>`;
}
