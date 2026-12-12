---
titulo: "Wappalyzer"
descripcion: "Detects the CMS, server, libraries and third-party services a website uses. Available as a browser extension to see the technology stack of any site."
actualizada: 2026-12-12
---

## What it is and what it's for

Wappalyzer identifies the technologies behind a web page: the content management system (WordPress, for example), the
JavaScript framework, the server, analytics, advertising tools or third-party services it loads. It works from what
the browser receives: HTTP headers, page code, scripts and known fingerprints of each technology.

In OSINT it gives you a quick sense of how a site is built, for example to review your own website and see which
software versions you expose, or to understand the infrastructure of an organisation whose domain you already have.
It is a reconnaissance aid: it says nothing about the people behind a site.

It is a tiered product: there is a free level for researching websites, and paid plans for lead lists, integrations
and the API.

## Installation

The usual way is the browser extension. Install it from your browser's official store (this sheet links the Chrome
one) and, with the extension enabled, open any page: the icon shows the technologies it detects. Click it to see the
full list.

There are no terminal commands. Automated use requires the API, documented on the Wappalyzer website, which needs an
account.

## Practical example

Scenario: you check whether your personal blog, which we will call `example.com`, reveals its software version. It is
a domain reserved for examples, so the result is illustrative.

1. Open `https://example.com` in the browser with the extension installed.
2. Click the Wappalyzer icon. Review the list of technologies and check whether a content management system or a
   library with a visible version appears.
3. If you see an old version, update the software or remove the header or metadata that shows it.
4. Reload the page and confirm the list has changed.

Because the extension runs inside the browser, there is no terminal output to show; the steps above are the procedure.

## Requirements and limitations

- A browser that supports the extension (Chrome or Firefox). It does not work on mobile.
- It detects what the page exposes. A technology that hides its fingerprints may go unnoticed.
- Detection relies on rules maintained separately. A new technology may not show up until it is added.
- Lists, integrations and the API require a paid plan.

## Common errors

- **The icon shows nothing** → the page has not finished loading, or it is an internal browser page. Reload and try a
  public website.
- **Technologies you don't recognise appear** → they may be third-party services (analytics, advertising, fonts). That
  does not mean they run on the server.
- **The extension fails to open** → disable other extensions that alter headers or scripts and try again.

## Alternatives

If you also need the network data behind a site, Robtex or Domain Dossier give you IP addresses, name servers and DNS
records. To compare traffic and competitors over time, Similarweb and Semrush offer analysis tools, though with a
commercial focus.
