---
titulo: "NerdyData"
descripcion: "Search engine for website source code: lists the domains that use a technology, script or HTML or JavaScript snippet, with country and rank filters."
actualizada: 2026-12-12
---

## What it is and what it's for

NerdyData is a **search engine for website source code**. According to its home page it crawls over 14 million domains and tracks more than 1,130 technologies. Its crawler renders every page, JavaScript included, so it also sees third-party scripts, cookies and HTTP headers.

You work with "reports": type a technology or a code snippet and it returns the domains that use it. You can combine conditions with **AND / OR / NOT** and filter by country, popularity rank, employee count, estimated tech spend or industry.

It is mostly aimed at sales and marketing, but it also helps you to:

- See which sites use a **specific script or plugin**, for example one that just disclosed a security flaw.
- Check who has **copied a snippet** of your site's code.
- Learn a domain's **technology stack**.

## Installation

Nothing to install: it is a website (https://www.nerdydata.com/). There is also a browser extension and a Gmail add-on, both free according to its pricing page, and a pay-as-you-go API.

## Practical example

Scenario: your company (`example.com`) uses a chat plugin that just announced a vulnerability in one version, and you want to know whether any site in your group still runs it. A script of the plugin loads from `chat.ejemplo.test/widget-1.4.js`.

1. Go to https://www.nerdydata.com/reports/new.
2. In the search box type the snippet: `chat.ejemplo.test/widget-1.4.js`.
3. Open "Filters" and, under "Domains", add your group's domains so only those appear.
4. Run the search. The list will contain the domains whose code loads that file.
5. For each domain on the list, update the plugin. Then repeat the search to confirm it no longer shows up.
6. To keep watching over time, repeat the search from time to time.

The steps are described here without sample output.

## Requirements and limitations

- A free account unlocks up to 100 rows per report, according to its pricing page. Paid plans start at 100 dollars a month and raise the rows per download.
- The API is pay-as-you-go and not included in subscriptions.
- Results include company contact data; use it only for the legitimate purpose you can state.
- It is an index: a page may have changed since the last crawl.
- According to its pricing page, journalists and researchers who will publish a report using its data can ask for free access.

## Common errors

- **The report returns 0 results** → the snippet doesn't match letter for letter. Try a shorter part of the file name or domain.
- **Too many domains** → add country or rank filters, or combine with the NOT condition.
- **You only see a few rows** → the free account limits rows; full downloads need a plan.

## Alternatives

PublicWWW is the closest alternative: simpler for one-off code searches, with less company-oriented filtering. To analyse a single page in detail, urlscan.io.
