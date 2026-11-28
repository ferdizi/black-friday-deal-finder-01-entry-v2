// views.js — the two pages: the deal grid card and the deal detail page.
// Cards are compact on purpose: product, store, sale price, was price,
// discount, verdict, checked date + source, and the store link all fit on
// the card, so a screenshot shows real evidence without scrolling.

import { money, saved, pct } from "./deals.js";
import { verdictClass, verdictBoxHtml } from "./verdict.js";

export function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function cardHtml(d) {
  const s = saved(d);
  return `<article class="card">
    <div class="card-top"><span class="chip">${esc(d.store)}</span><span class="cat">${esc(d.category)}</span></div>
    <h3 class="card-name"><a href="#/deal/${d.id}">${esc(d.product)}</a></h3>
    <div class="card-price"><span class="sale">${money(d.sale)}${d.per || ""}</span>
      <span class="was">${money(d.was)}${d.per || ""}</span>
      <span class="off">-${pct(d)}%</span></div>
    <div class="card-save">Save ${money(s)}${d.per || ""}${d.term ? " · " + esc(d.term) : ""}</div>
    <div class="card-verdict"><span class="badge ${verdictClass(d.verdict)}">${d.verdict}</span>
      <span class="checked">Checked ${d.checked} · ${esc(d.source.split(",")[0])}</span></div>
    <div class="card-actions"><a class="view" href="${d.url}" target="_blank" rel="noopener">View at ${esc(d.store)} →</a>
      <a class="why-link" href="#/deal/${d.id}">Why this verdict?</a></div>
  </article>`;
}

export function gridHtml(list) {
  if (!list.length) {
    return `<p class="empty">No deals match those filters. Clear the search or lower the minimum discount.</p>`;
  }
  return `<div class="grid">${list.map(cardHtml).join("")}</div>`;
}

export function compareTableHtml(d) {
  const rows = [`<tr><td>${esc(d.store)}</td><td class="num">${money(d.sale)}${d.per || ""}</td><td class="num">This deal</td></tr>`];
  if (d.also) {
    for (const part of d.also.split(" · ")) {
      const i = part.lastIndexOf(" $");
      if (i > 0) {
        rows.push(`<tr><td>${esc(part.slice(0, i))}</td><td class="num">${esc(part.slice(i + 1))}</td><td class="num">—</td></tr>`);
      }
    }
  }
  return `<section class="compare" aria-label="Price across stores">
    <h2>Price across stores</h2>
    <table><thead><tr><th>Store</th><th>Price</th><th>Note</th></tr></thead>
    <tbody>${rows.join("")}</tbody></table>
  </section>`;
}

export function detailHtml(d) {
  const s = saved(d);
  return `<div class="detail">
    <p class="back"><a href="#/">← All deals</a></p>
    <div class="detail-top"><span class="chip">${esc(d.store)}</span><span class="cat">${esc(d.category)}</span></div>
    <h2>${esc(d.product)}</h2>
    <div class="price-box">
      <div><span class="label">Sale price</span><span class="big">${money(d.sale)}${d.per || ""}</span></div>
      <div><span class="label">Usual price</span><span class="was-big">${money(d.was)}${d.per || ""}</span></div>
      <div><span class="label">You save${d.per ? " (per month)" : ""}</span><span class="big save">${money(s)} (-${pct(d)}%)</span></div>
    </div>
    ${d.term ? `<p class="term">Offer terms: ${esc(d.term)}${d.note ? " · " + esc(d.note) : ""}</p>` : ""}
    ${verdictBoxHtml(d)}
    ${compareTableHtml(d)}
    <p class="cta"><a class="view big-btn" href="${d.url}" target="_blank" rel="noopener">View at ${esc(d.store)} →</a></p>
    <p class="source">Checked ${d.checked} · Source: ${esc(d.source)}</p>
  </div>`;
}
