---
titulo: "Startpage"
descripcion: "Privacy-focused search engine with \"Anonymous View\" to open results without the destination site seeing your IP. Free, no account."
actualizada: 2026-12-12
---

## What it is and what it's for

Startpage is a search engine pitched as a private alternative: it doesn't tie your identity to your searches. The
company explains on its site where its results come from.

Its most useful feature in OSINT is **Anonymous View**: next to each result there's a mask icon that opens the page
through a Startpage proxy. The destination site sees Startpage's address, not yours.

## Installation

Nothing to install: go to [startpage.com](https://www.startpage.com).

## Practical example

Case: you want to open a dubious website without it seeing your IP address.

1. Go to [startpage.com](https://www.startpage.com).
2. Search the name or domain, for example `example.com`.
3. Next to the result, click the mask icon (**Anonymous View**).
4. The page opens through a Startpage proxy: the destination site sees Startpage's address, not yours.
5. Browse without leaving that mode. Don't type personal data or sign in: Anonymous View doesn't protect you from
   what you send yourself.
6. When you're done, close the tab.

Startpage blocks automated queries, so no output is shown here; these are the steps.

## Requirements and limitations

- Anonymous View does **not** protect you from what you send to a site yourself (forms, logins).
- Trackers and cookies on the destination page may stay active even when you use it.

## Common errors

- **A captcha shows up** → it happens with suspicious traffic (VPN, many queries); solve it in the browser.
- **A site looks broken in Anonymous View** → open it without the proxy only if you don't mind it seeing your IP.
- **Results less precise than another engine** → drop the operators and cross-check with another engine.

## Alternatives

DuckDuckGo is the best-known privacy option, Brave Search uses
its own index and so does Mojeek.
