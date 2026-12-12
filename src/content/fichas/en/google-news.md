---
titulo: "Google News"
descripcion: "Google's news aggregator with search by topic, date and outlet. Useful to see how the press covered an event and when it appeared."
actualizada: 2026-12-12
---

## What it is and what it's for

Google News gathers stories from thousands of outlets and groups them by topic. The address of the old "advanced
news search" (`news.google.com/news/advanced_news_search`) no longer opens a page of its own: it redirects to the front
page. The advanced search is still reachable from the footer of [news.google.com](https://news.google.com).

It helps you to:

- See **who published first** and how a story developed.
- Narrow by outlet or date.
- Compare how several outlets covered the same event.

## Installation

Nothing to install. Go to [news.google.com](https://news.google.com); no account needed.

## Practical example

These operators work in the search box, as third-party guides and Google's general help describe:

```text
"example.com" when:7d
intitle:example site:example.org
```

- `when:7d` limits to the last 7 days (`1h`, `1d`… per the third-party guide we read).
- `site:` limits to one outlet.
- Don't leave a space after the colon.

We tried the **unofficial** search RSS feed, which returns the same stories as XML:

```bash
curl -sL "https://news.google.com/rss/search?q=example.com+when:7d&hl=en-US&gl=US&ceid=US:en"
```

It answered 200 and returned a list of results with title, link and date (about 30 in our test). Google doesn't
document this address, so it may stop working.

## Requirements and limitations

- Results depend on your region and language, and on what Google decides to show.
- Not every outlet is included: check that the one you want appears.
- Paywalled articles stay behind their paywall.
- It is not an archive: old stories come out badly ordered. For the past, use a web archive.

## Common errors

- **`when:` does nothing** → check you typed `when:7d` with no spaces.
- **Everything comes from one country** → change the region in **Settings** or in the URL (`gl`, `ceid`).
- **The result link points to Google, not the outlet** → open the story and check the final URL before citing it.

## Alternatives

If you'd rather be notified than check, use [Google Alerts](/en/tools/google-alerts/). To see a story that was
deleted, the [Wayback Machine](/en/tools/wayback-machine/).
