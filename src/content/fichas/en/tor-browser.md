---
titulo: "Tor Browser"
descripcion: "Browser that routes your traffic through the Tor network so websites don't see your real IP. Download it only from torproject.org or Google Play."
actualizada: 2026-12-12
---

## What it is and what it's for

Tor Browser is a Firefox-based browser that sends your traffic through the Tor network. Your connection takes several
detours through volunteer relays before it reaches the website. The site you visit does not see your real IP address,
and someone watching your connection from outside can see that you use Tor, but not which pages you open.

In an investigation it lets you read sources without the site logging your personal connection, and it shows you how
a website sees an outside visitor. Note that Tor protects the connection, not you. If you log in to a personal account
or identify yourself on the page, the site knows who you are.

## Installation

- **Windows, macOS and Linux**: download the package from The Tor Project's official download page
  (torproject.org/download). There are no commands to run: install it or unpack it, then open the browser.
- **Android**: The Tor Project publishes the "Tor Browser" app on Google Play.

When you open it, press **Connect**. The first connection can take a while.

## Practical example

We want to know whether our connection goes through Tor. The site `check.torproject.org` tells you. From a terminal,
a normal connection without Tor returns this:

```text
$ curl -s https://check.torproject.org/api/ip
{"IsTor":false,"IP":"<omitted>"}
```

That output comes from a connection without Tor, checked on 12 December 2026; the IP has been omitted. Open
`check.torproject.org` inside Tor Browser and the page should say you are using Tor. Confirm this before you start
researching.

## Requirements and limitations

- It is slower than a normal browser. That is the cost of the detours.
- Tor does not anonymise you if you log in to a personal account, open documents that identify you or install
  third-party extensions.
- Some websites block Tor users or ask them to complete extra checks.
- It is legal in most countries, but some restrict it. Check the rules where you are.
- Tor Browser protects browsing, not the computer. If you need to leave no trace on the machine, look at Tails.

## Common errors

- **It does not connect** → check the system clock and the firewall. On networks that block Tor, the official manual
  explains how to use bridges.
- **You still see your own IP** → you are using another browser or an extension that bypasses the proxy. Always browse
  with Tor Browser.
- **Pages load slowly** → this is normal. Close tabs and avoid heavy videos.

## Alternatives

Tails is a complete operating system that routes everything through Tor and leaves no trace on the computer by default.
It is the better choice if you want an isolated session. To check what a website can see from your browser, BrowserLeaks
and ipleak.net are useful tests.
