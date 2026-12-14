# Lead Book

**Every lead, where it came from, and what it's worth, so a small business can see which of its efforts actually bring in work.**

Most small business owners can't answer "where did my last ten clients come from?" They post on LinkedIn, go to networking events, answer questions in Facebook groups and hope. The Lead Book records every lead the day it appears, with its source, and turns that into four numbers and two charts.

**[Open the demo](https://mandie-wheeler.github.io/lead-book/)** (made up data; anything you add stays in your own browser)

## What it shows

| Tile or chart | What it answers |
|---|---|
| Leads | How many, and how many are still open |
| Open pipeline | What quotes and estimates are out there, kept apart by currency (EUR, GBP, USD are never added together) |
| Monthly recurring | What active retainers bring in each month |
| Win rate | Of the leads that reached a decision, how many became work |
| Where leads come from | Count by source |
| Which sources win work | Win rate by source. This is the chart that changes decisions: a channel can bring plenty of leads and no clients. |

## The rules that keep it honest

* **The source is always asked, never guessed.** A lead with an unknown source is a lead you can't learn from.
* **Won means the deposit is paid.** A verbal yes stays at "Proposal sent" until money arrives.
* **Lost and parked leads stay in.** Leaving them out makes every channel look better than it is.
* **Pipeline drops to zero the moment a lead is won or lost,** so the open number is always money still in play.

## How I run it

I use the same structure for my own business. My AI operations partner adds a row the moment a lead appears (an enquiry, a booked call, a referral, a reply) and updates it when the status changes, so the book is never a week behind. The version here is a standalone page so anyone can try the idea.

## Run it

```bash
npm test          # 5 tests: pipeline by currency, recurring, win rate, source charts
npx serve .       # then open the page
```

| Path | What it is |
|---|---|
| `index.html` | The page: tiles, charts, add a lead, the table |
| `lead-book.js` | The sums, kept apart from the page so they can be tested |
| `sample-leads.js` | Ten made up leads |
| `lead-book.test.js` | Tests |

---

Built by [Mandie Wheeler](https://www.linkedin.com/in/mandie-wheeler/), [Optimal Operations](https://optimaloperations.ie). I implement AI using automation, agents and processes.
