---
titulo: "Google Programmable Search Engine"
descripcion: "Build your own search engine that queries only the sites you choose, powered by Google. Handy for researching specific sources."
actualizada: 2026-12-12
---

## What it is and what it's for

Programmable Search Engine (formerly Custom Search Engine) lets you build your own search engine that uses Google but
only looks at the sites you specify. You manage it at
[programmablesearchengine.google.com](https://programmablesearchengine.google.com), where the old `cse.google.com`
address now redirects.

In OSINT you use it to build a topic-specific engine: say, one that queries only official registries, one
country's media, or document repositories. You search once across twenty sites at the same time.

## Installation

Nothing to install. You need a Google account. In the control panel click **Add**, enter the sites to include, and
you get a search page and a code to embed it in a website.

## Practical example

Case: you want a search engine that only queries two reference sites, `example.com` and `example.org`.

1. Go to [programmablesearchengine.google.com](https://programmablesearchengine.google.com) signed in to your
   Google account.
2. Click **Add** to create a search engine.
3. Under "Sites to search", add `example.com` and `example.org`.
4. Name it and click **Create**.
5. Open the engine's public page and try a search: only results from those two domains appear.
6. If you want to use it on a website, copy the embed code the control panel gives you.

Creating an engine requires signing in, so no output is shown here; these are the steps.

## Requirements and limitations

- It's free with ads; you can pay to remove them.
- **Mind the calendar**: the Custom Search JSON API, the one programs use, is closed to new customers, and existing
  ones have until **1 January 2027** to migrate. Its free tier was 100 queries a day. Google states this in its
  documentation.
- Results are not identical to google.com.

## Common errors

- **There's no "search the entire web" option** → create the engine with a list of sites; whole-web search depends on what Google offers in its control panel.
- **The API returns 403 on a new account** → the API is closed to new customers.
- **A site's results are missing** → Google may not index it well; try `site:` on Google itself.

## Alternatives

If searching by hand across a few sites is enough, a general engine with a `site:` operator such as
Brave Search does the same without an account. For academic literature, see
BASE.
