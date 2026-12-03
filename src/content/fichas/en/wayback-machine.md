---
titulo: Wayback Machine
descripcion: "See what a website looked like in the past and save dated copies of pages as evidence. The Internet Archive's free web archive."
actualizada: 2026-12-03
---

## What it is and what it's for

The Wayback Machine is the web archive of the **Internet Archive**, a US non-profit. Its crawlers have been
saving copies (called **captures** or snapshots) of web pages since 1996, hundreds of billions of them by
now. You type an address and see what that site looked like on each captured date.

In OSINT it's used mainly for three things:

- **Recovering deleted content**: a page that's gone, a statement that was edited, a site that went offline.
- **Tracking how a site changed**: what a company said years ago, when a detail appeared or vanished.
- **Preserving evidence**: *Save Page Now* creates a dated copy of a page that anyone can check later through
  a permanent link.

## Installation

There's nothing to install: it runs in the browser at [web.archive.org](https://web.archive.org). If you use
it a lot, the Internet Archive publishes official extensions for
[Chrome](https://chrome.google.com/webstore/detail/wayback-machine/fpnmgdkabkmnadcjpehmlllkndpkmiak),
[Firefox](https://addons.mozilla.org/en-US/firefox/addon/wayback-machine_new/) and
[Edge](https://microsoftedge.microsoft.com/addons/detail/wayback-machine/kjmickeoogghaimmomagaghnogelpcpn),
plus apps for [Android](https://play.google.com/store/apps/details?id=com.internetarchive.waybackmachine) and
[iOS](https://apps.apple.com/us/app/wayback-machine/id1201888313). All of them are published by the Internet
Archive itself (we checked the developer in each store). The extension saves the page you're on in one click
and tells you when a broken page has an archived copy.

## Practical example

We'll use `example.com`, a domain reserved for examples that the archive has been capturing since 2002.

1. **Capture calendar**: open `https://web.archive.org/web/*/example.com`. Each dot is a day with captures.
   The colour shows what the server returned: blue, OK; green, redirect; orange, client error (404…); red,
   server error.
2. **Jump to a date**: `https://web.archive.org/web/2010/https://example.com/` takes you to the capture
   closest to 2010.
3. **List every archived page on a domain**: `https://web.archive.org/web/*/example.com/*`.
4. **Compare two captures**: on a capture page, the *Changes* option highlights what changed between two
   dates.

To automate it, the CDX API returns captures as plain text:

```bash
curl "https://web.archive.org/cdx/search/cdx?url=example.com&from=2002&to=2003&limit=3"
```

```text
com,example)/ 20020120142510 http://example.com:80/ text/html 200 HT2DYGA5UKZCPBSFVCV3JOBXGW2G5UUA 1792
com,example)/ 20020328012821 http://www.example.com:80/ text/html 200 UY3I2DT2AMWAY6DECFCFYMT5ZOTFHUCH 481
```

Each line is one capture: timestamp (`20020120142510`), original URL, type, HTTP status and a content
fingerprint. If two captures share the same fingerprint, the page didn't change.

## Requirements and limitations

- Free, with no account needed to browse or to use *Save Page Now*. A free account lets you do more, such as
  keeping your own collections.
- **It doesn't have everything**: pages nobody linked to, password-protected pages, pages blocked by
  `robots.txt` and pages their owners asked to exclude are missing.
- Highly dynamic pages (social networks, sites that load everything with JavaScript) often look broken or
  empty.
- *Save Page Now* saves **one page**, with its images and styles, but not the pages it links to or the whole
  site.
- A new capture can take 3 to 10 hours to show up in searches.

## Common errors

- **"This URL has been excluded from the Wayback Machine"** → the owner asked for it to be hidden. Try other
  web archives.
- **The capture loads without styles or images** → those files weren't archived. Try a capture from a nearby
  date.
- **You saved a page and can't find it** → wait a few hours. Meanwhile, use the link *Save Page Now* gave you.
- **The calendar is empty but you know the site existed** → try with and without `www`, with `http` and
  `https`, or look up a specific subpage.

## Legal and responsible use

Viewing public captures is legal and standard practice in journalism and research. What you find is still
covered by **copyright and data protection**: cite the capture with its date and link, and don't republish
private individuals' data just because it's archived. If a page of yours shows up and you want it removed,
the Internet Archive handles requests at `info@archive.org`. More in our [ethics guide](/en/ethics/).

## Alternatives

The Wayback Machine is the largest archive and the first place to look. If a page isn't there, try other web
archives that save copies on user request: they often hold social media posts that crawlers miss. To pull a
domain's archived URLs in bulk, there are command-line tools that query the CDX API for you.
