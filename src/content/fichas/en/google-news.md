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

Case: you want to know when a story about `example.com` first appeared and how outlets covered it.

1. Go to [news.google.com](https://news.google.com) (no account needed).
2. Search `"example.com" when:7d` to limit to the last week. Leave no space after the colon.
3. Narrow by outlet with `site:`: `"example.com" site:example.org`.
4. Open each story and note the date and original outlet; Google's link is not the source.
5. Sort your notes by date: the oldest tells you who published first.
6. If you need to repeat this often, the search RSS feed returns the same stories as XML. Google doesn't document
   it and it may stop working:

```bash
curl -sL "https://news.google.com/rss/search?q=example.com+when:7d&hl=en-US&gl=US&ceid=US:en"
```

That command answered 200 and returned a list of results with title, link and date.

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

If you'd rather be notified than check, use Google Alerts. To see a story that was
deleted, the Wayback Machine.
