---
titulo: "TGStat"
descripcion: "Statistics for public Telegram channels and groups: subscribers, reach and mentions between channels. Useful for measuring your own channel."
actualizada: 2026-12-12
---

## What it is and what it's for

TGStat is an analytics platform for public Telegram channels and groups. It shows how subscriber counts change, how far
posts reach, how often a channel publishes, and which channels cite each other. Bellingcat's toolkit describes it as a
company based in Russia.

It helps you to:

- Measure your own channel: growth, reach per post and posting rhythm.
- See which public channels mention each other within a topic, which is useful in disinformation research.
- Compare open communities in the same sector.

## Installation

There is nothing to install. Go to tgstat.com and type the public channel's username in the search bar. Without signing
in you see a summary; many features require an account.

## Practical example

You want to measure how your own public channel is doing. We use a fictional name, `@osintbook_demo`, which you would
replace with your channel's name:

1. Type `@osintbook_demo` in the search bar and open the channel.
2. Read the summary: the subscriber count and how it has changed over time.
3. Check the average reach of recent posts and compare it with the previous week.
4. In the citations section, see which public channels mention yours.

No real output is shown here: it is an example name and the figures change daily.

## Requirements and limitations

- It only covers public channels and groups it has indexed. Private ones do not appear.
- Many features need a sign-in, and the most complete ones are paid, according to Bellingcat's guide.
- The figures depend on what Telegram exposes, so some are estimates.
- Read its terms of use before using it. Bellingcat's guide says they prohibit scraping; for bulk data, look at its paid APIs.
- The same guide warns that data may be shared with Russian authorities. Do not put third-party personal data into the
  platform.

## Common errors

- **You only see a summary** → the full features require signing in.
- **The channel does not appear** → it may be private, or outside the channels the service covers.
- **Figures do not match Telegram** → TGStat's metrics are approximate. For your own channel, compare with the statistics
  Telegram provides to administrators.

## Alternatives

For your own channel, Telegram includes statistics for its administrators, which are more precise than any external
service. To find mentions of a channel outside Telegram, a general web search engine is usually enough.
