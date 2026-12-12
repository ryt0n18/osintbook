---
titulo: "Google Trends"
descripcion: "Shows how interest in a search topic changes over time, by country and period. Relative values from 0 to 100, useful for dating campaigns and hoaxes."
actualizada: 2026-12-12
---

## What it is and what it's for

Google Trends is a Google service that shows how interest in a search term changes over time, by country, region or city,
and lets you compare several terms. According to Google's own help, it works with an anonymised, aggregated sample of
searches and does not identify anyone.

In an investigation it helps you date things: see when interest in a topic started to rise, compare a campaign with its
impact, or check whether a hoax spiked suddenly or has circulated for months. Combined with Google News, it gives you the
context of what was published on those dates.

## Installation

There is nothing to install. Go to trends.google.com, type a term and choose the country and the time range. Charts can
be downloaded as CSV from the site itself.

## Practical example

We want to know whether interest in a fictional term, "sample product", spiked in Spain during the last month:

1. Type the term in the search box and choose **Spain** and **Past 30 days**.
2. Look at the chart: a sudden peak often matches an event or a campaign. Note the date of the peak.
3. Add a second term to compare them, or change the country to see whether the interest is local or general.
4. Search Google News for that date to see what was published.

If you want the day's trending searches without opening the site, Google also offers an RSS feed, for example
`https://trends.google.com/trending/rss?geo=ES`. It returns XML with each topic and an "approximate traffic" field.
It is not documented as a public API, so it can change without notice.

## Requirements and limitations

- Values are **relative**: 100 is the peak for the period and country you chose, not a number of people. That is why two
  countries cannot be compared by absolute volume, as Google's FAQ explains.
- Low-volume terms may not have enough data to show.
- It only covers searches made on Google. It does not measure social networks or other search engines.
- A peak does not show the cause. Check it against other sources.

## Common errors

- **"Insufficient data" appears** → the term has too little volume in that period or area. Try a more common variant.
- **Two countries don't line up** → the data is normalised by area and period, so the scales are not comparable in absolute numbers.
- **The term does not appear as a topic** → try the term in Spanish and English, and in several spellings.

## Alternatives

Google News helps you find the news for a specific date. Google Alerts notifies you when a new term appears on the web.
Neither measures search interest, so they work best alongside Trends.
