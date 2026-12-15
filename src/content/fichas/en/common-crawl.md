---
titulo: "Common Crawl"
descripcion: "Public archive with petabytes of web pages crawled since 2008. Its index says whether a URL was captured and where the copy is, no account needed."
actualizada: 2026-12-12
---

## What it is and what it's for

Common Crawl is an organisation that **crawls the web periodically and publishes the data openly**. The corpus has
been collected since 2008. Each crawl has an identifier such as `CC-MAIN-2026-47` and holds pages stored in WARC
files, plus metadata.

It isn't a tool for "viewing an old website" the way the Wayback Machine is. It's a **data source** built for
large-scale analysis. In OSINT it helps you:

- Check whether a specific URL was in a crawl and retrieve its content from then.
- List **every known URL of a domain** (`*.example.org`) without touching the organisation's own server.
- Download just a slice of a huge file, without fetching the whole crawl.

## Installation

Nothing to install to query the index: it's a web API at [index.commoncrawl.org](https://index.commoncrawl.org/).
`curl` is enough to request content. For large jobs, the organisation explains how to reach the data through Amazon
S3 or over HTTPS in its getting-started guide. Read its terms of use before automating requests.

## Practical example

Scenario: you want to know whether `example.com` appears in the November 2026 crawl and see what was stored.

1. Query the index of crawl `CC-MAIN-2026-47`:

   ```bash
   curl -s "https://index.commoncrawl.org/CC-MAIN-2026-47-index?url=example.com&output=json&limit=3"
   ```

   Each line is one capture. What matters: `url`, `timestamp` (here `20261106154953`), `status` (200), `filename`
   (the WARC file), and `offset` and `length` (where the capture starts inside it and how large it is).

2. Request only that slice. Add `length` to `offset` and subtract 1:

   ```bash
   curl -s -r 690524623-690525620 \
     "https://data.commoncrawl.org/crawl-data/CC-MAIN-2026-47/segments/1793958566771.27/warc/CC-MAIN-20261106152147-20261106182147-00865.warc.gz" \
     | gunzip | head -c 700
   ```

   You get the WARC header (`WARC-Target-URI: https://www.example.com/`, the date, the server IP) and the stored
   HTTP response.
3. To list a whole domain, use a wildcard and pick the fields you want:
   `?url=*.example.org&output=json&fl=url,status,mime`.

The `offset` and `length` values differ for every query: copy the ones the index returns.

## Requirements and limitations

- It's a crawl, not a complete archive: a page may be missing, or present in only some crawls.
- There's one index per crawl: to follow a URL over time you must query several.
- The files are huge; work with range requests and filters.
- The content still belongs to its authors, and Common Crawl's terms of use apply to what you do with it.

## Common errors

- **The index answers "No Captures found"** → that URL isn't in that crawl. Try another identifier or
  `url=example.com/*`.
- **You get unreadable data** → the slice is gzip-compressed: pipe it through `gunzip`.
- **Errors or slowness** → it's a free, shared service. Space out your queries and avoid parallel requests.
- **The copy lacks content** → the crawl stores the HTML, and not always images or whatever JavaScript loads.

## Alternatives

The Wayback Machine offers an interface for browsing old copies of a page and is better for "what did it look
like". Common Crawl wins when you need **bulk lists** or want to process many pages with a program. Waybackpack
automates downloading copies from the Wayback Machine.
