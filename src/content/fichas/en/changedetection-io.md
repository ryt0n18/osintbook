---
titulo: "Change Detection"
descripcion: "Watches web pages and alerts you when their text, a price or a PDF changes. Free software you host yourself, with version history and diffs."
actualizada: 2026-12-12
---

## What it is and what it's for

Change Detection (`changedetection.io`) is a program that **checks a website on a schedule and alerts you when it
changes**. It keeps every version it sees and shows you the differences, word by word or line by line.

In an investigation it helps you:

- Follow a page that updates without notice: a press release, a register, an "about us" page.
- Notice when someone **deletes or rewrites** something. The earlier version is stored on your own machine.
- Watch just one part of a page (with CSS selectors, XPath or JSONPath) or a PDF.
- Get alerts by email, Telegram, Discord, Slack or a webhook.

It's open source. You install it on your computer or a server and use it from the browser. Its authors also sell a
ready-made hosted service; this page covers the program you install yourself.

## Installation

The cleanest way is **Docker**: one command (listed on this page) leaves the service running at
`http://127.0.0.1:5000`. With Python, install the package with `pip3` and start the program pointing it at an empty
folder for its data. On Windows, follow the guide in the official wiki. There's also a Chrome extension that adds
the page you're viewing to your installation.

The stored versions live in that folder or in the Docker volume. If you don't want it exposed, keep the
`127.0.0.1` from the command.

## Practical example

Scenario: you want to know whether an organisation changes its contact page. We use `https://example.com/contact`
as a fictional address.

1. Open `http://127.0.0.1:5000` and paste `https://example.com/contact` into the box for adding a new page and
   confirm. The first version is saved.
2. Open the watched page and, in its filters, use a CSS selector (for example `main`) to ignore menus and footers that
   change without interest.
3. Set the check frequency and add an alert address in the notification settings.
4. When the page changes, open the history and compare the two versions to see which text was added or removed.

To use it as evidence, note the date of each version and save a screenshot or export the text.

## Requirements and limitations

- You need somewhere to leave it running: your computer, a Raspberry Pi or a server. When it's off, it doesn't
  check.
- By default it downloads with a fast HTTP client: sites that build their content with JavaScript need a real
  browser (Playwright or WebDriver, per the official wiki).
- If the page blocks bots or requires a login, setup gets harder.
- Local and reserved addresses are blocked by default, so a malicious URL can't make it query your internal
  network.
- The AI features (summaries) send content to an external provider of your choice: don't enable them for sensitive
  content.

## Common errors

- **It reports changes all the time** → the page contains something that always changes (date, counter, ads). Limit
  the watch to one part with a selector, or ignore that text.
- **It doesn't see what you see in the browser** → the content is loaded with JavaScript. Switch the fetch method to
  a browser-based one.
- **"Private or reserved address" error** → the URL points to a local IP. It's a protection; turn it off only on
  purpose, with the environment variable named in the message.
- **Alerts don't arrive** → check the notification address and use the test button.

## Alternatives

If you'd rather not set anything up and a few pages are enough, Visualping runs from the browser. To see what a site
looked like **before** you started watching it, use the Wayback Machine: Change Detection only keeps what it sees
from the moment you add a page.
