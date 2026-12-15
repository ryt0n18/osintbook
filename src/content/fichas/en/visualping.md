---
titulo: "Visualping"
descripcion: "Web service that watches a page and alerts you when its look or text changes. Nothing to install: you just need an account and the address to follow."
actualizada: 2026-12-12
---

## What it is and what it's for

Visualping is a web service for **change monitoring**. You give it a page address, choose how often to check it, and
it sends you an alert when something changes. It compares how the page **looks** and also its text.

For open-source research it helps when you want to:

- Know when an organisation updates a statement, a legal notice or a public list.
- Follow just one area of a page and ignore the rest.
- Get alerts by email or through the integrations it offers.

Its website also advertises a Chrome extension, AI features that summarise what changed, and an MCP server.
Everything runs in the company's cloud: they do the checking.

## Installation

Nothing to install. Go to [visualping.io](https://visualping.io), create an account (the site offers a free start)
and add your first page. Paid plans raise the number of pages and the frequency; check its pricing page, since it
changes.

## Practical example

Scenario: you follow the "legal notice" page of a fictional company, `https://example.com/legal-notice`, to learn
whether its registered name or address changes.

1. Create your account and sign in.
2. Paste `https://example.com/legal-notice` as the page to watch.
3. Select only the area with the legal text, so the menu or ads don't trigger alerts.
4. Choose how often to check and which email receives the alerts.
5. When an alert arrives, open the comparison and note the date. Keep a copy of the new version in your case file.

Visualping doesn't hold a full history of a site from before you add it. That's what the Wayback Machine is for.

## Requirements and limitations

- You need an account. The watching happens on its servers, so they can see which pages you follow.
- The free plan has limits on pages and frequency; very frequent checks are paid.
- A page that requires a login is hard to watch from an outside service.
- It isn't open source: you can't inspect or change how it works.

## Common errors

- **It alerts you about changes you don't care about** → the selected area is too large or includes ads and dates.
  Shrink the area or watch the text only.
- **It can't see the page** → the site may block bots or ask for a login. Try another public address on the same
  site, or use a tool you install yourself.
- **You stop receiving alerts** → check whether you've exceeded your plan's limit or the email lands in spam.

## Alternatives

Change Detection does the same job but you install it yourself: the data stays on your machine and the only page
limit is your hardware. To see **earlier** versions of a site, use the Wayback Machine.
