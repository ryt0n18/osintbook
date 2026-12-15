---
titulo: "Ahmia"
descripcion: "Open-source search engine for Tor onion services, reachable from the regular web. It filters child abuse material using a public blocklist."
actualizada: 2026-12-12
---

## What it is and what it's for

Ahmia is a **search engine for onion services**: websites that can only be reached through the Tor network. It was founded and is led by security researcher Juha Nurmi, and its stated goal is to be the go-to search engine for that part of the internet.

For an investigation, the key points are:

- You can **search from the regular web** (`ahmia.fi`). To open an `.onion` result you need the Tor Browser.
- The site publishes a **blocklist** and filters child sexual abuse material. That doesn't guarantee everything else is harmless.
- Its code is open source. The `ahmia-site` repository (the search website) is under a 3-clause BSD licence. The project also publishes the index (`ahmia-index`) and crawler (`ahmia-crawler`) components.

It's a tool for defensive use: checking whether your organisation or brand shows up on onion services, or whether your own onion service is indexed.

## Installation

Nothing to install. Go to [ahmia.fi](https://ahmia.fi/) from any browser. To open an `.onion` result, use the Tor Browser from the Tor Project, never a regular browser.

If you want to run your own search engine, the code is in the [ahmia](https://github.com/ahmia) organisation on GitHub.

## Practical example

Scenario: you work in security for Example Inc., a fictional company, and you want to know whether someone is publishing a page on Tor that impersonates its login portal.

1. Go to `ahmia.fi` and search for the brand name (`Example Inc.`) and variations (`example inc login`, `example.test`).
2. Look only at result titles and descriptions. **Don't open or download anything** you don't need.
3. If a result looks like a copy of your portal, note the title, the search date and the keyword that found it. Pass it to whoever handles incidents in your organisation.
4. Repeat the search from time to time with the same keywords and keep dated notes, so you can spot anything new.

No output is shown here: results change over time and depend on what the search engine has indexed.

## Requirements and limitations

- It only knows the services it has indexed or that were submitted to it. **It doesn't see everything on Tor**, so a missing result doesn't mean something doesn't exist.
- A result is unverified: it may be a scam, a copy or a service that's down.
- Opening an `.onion` result requires the Tor Browser.

## Common errors

- **A result won't load** → the service may be down, which is common on Tor. For `.onion` results, open them with the Tor Browser.
- **A service you know exists doesn't appear** → try other keywords. It may not be in the index.
- **You're warned about fake copies of Ahmia** → this is a warning from the site itself. Always get to it by typing `ahmia.fi` or following the link the site gives, never a link from a third party.

## Alternatives

Ahmia is the simplest open-source option for searching onion services from the regular web. For the public side of a brand or domain, combine it with urlscan.io or crt.sh, which cover other sources on the regular web.
