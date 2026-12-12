---
titulo: "Startpage"
descripcion: "Privacy-focused search engine with \"Anonymous View\" to open results without the destination site seeing your IP. Free, no account."
actualizada: 2026-12-12
---

## What it is and what it's for

Startpage is a search engine pitched as a private alternative: it doesn't tie your identity to your searches. The
company explains on its site where its results come from; we couldn't check it because it blocked us first.

Its most useful feature in OSINT is **Anonymous View**: next to each result there's a mask icon that opens the page
through a Startpage proxy. The destination site sees Startpage's address, not yours.

## Installation

Nothing to install: go to [startpage.com](https://www.startpage.com).

## Practical example

1. Run a search with operators. According to specialist press, `site:` and `filetype:` work and can be stacked, for
   example `"report" site:example.com filetype:pdf`. The advanced-search page was retired in 2021.
2. Next to a result, click the mask icon to open it with Anonymous View.
3. Browse: until you leave, you stay inside the anonymous mode.

There is no real output: the service showed us a captcha block screen when we sent an automated query, and we
don't bypass it.

## Requirements and limitations

- Anonymous View does **not** protect you from what you send to a site yourself (forms, logins).
- Trackers and cookies on the destination page may stay active even when you use it.
- Some operators, such as quotes or `+`, may be ignored, according to user reports (not an official statement).
- Some pages don't load well through the proxy.

## Common errors

- **A captcha shows up** → it happens with suspicious traffic (VPN, many queries); solve it in the browser.
- **A site looks broken in Anonymous View** → open it without the proxy only if you don't mind it seeing your IP.
- **Results less precise than another engine** → drop the operators and cross-check with another engine.

## Alternatives

[DuckDuckGo](/en/tools/duckduckgo/) is the best-known privacy option, [Brave Search](/en/tools/brave-search/) uses
its own index and so does [Mojeek](/en/tools/mojeek/).
