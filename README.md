# black-friday-deal-finder-01-entry-v2

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ferdizi/black-friday-deal-finder-01-entry-v2/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ferdizi/black-friday-deal-finder-01-entry-v2/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Deal Beacon v2 — a Black Friday deal finder with 100 real deals, every one re-checked by hand on 28 Nov 2026. Each card shows the product, store, sale price, usual price, discount, verdict, check date and source — no scrolling needed to see the evidence. The verdict is honest: NEW LOW (cheapest price ever seen), STRONG (a deep cut), GOOD (a fair cut), or ROUTINE (a small cut, buy only if you wanted it anyway). Search, category / store / verdict / minimum-discount filters, five sort orders (best deals first by default), a detail page per deal with a why-this-verdict box and a cross-store price table, and a phone layout that shows real deals above the fold.

## Run it

```sh
node serve.ts
```

Then open http://localhost:4173 in your browser.

## How the deals were checked

Each price was read from deal coverage that cites the store's own price: Slickdeals Black Friday frontpage and streaming guide, 9to5Toys Best Buy week 4, 9to5Mac Best Apple deals, Tom's Guide Walmart deals, DealNews roundups, Product Bible Amazon deals, Popular Science Amazon deals, Target roundups, and KritDeals ad graphics. The was-price is the store's own regular price, not a price invented for the sale. Prices that could not be re-verified on 28 Nov 2026 were dropped, not carried over. Stores covered: Amazon, Best Buy, Walmart, Target, Nintendo, Disney+, Apple, Frndly, ShopSimon, Nike, Dyson, Home Depot, YouTube.

---

<sub>Entered on [make.fun](https://make.fun/?ref=qgr0hfw9&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
