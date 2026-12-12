---
titulo: "Napalm FTP"
descripcion: "Search engine for files on anonymous FTP servers, according to third-party listings. Its site blocks checks, so this sheet has no test. High risk."
actualizada: 2026-12-12
---

## What it is and what it is for

Napalm FTP is a web search engine for files on **public FTP servers**, meaning servers you can enter without a username
and password. According to third-party listings, it indexes millions of files and lets you search and download them.

Its most useful legitimate use is **defensive**: checking whether your own FTP server exposes files without authentication.
If your server appears in a search engine like this, anyone can find what is inside.

**This sheet has no test.** The site answers every automated check with a 403 error, and we could not see its interface.
What follows is based on third-party listings, not on documentation from the service itself.

## Installation

Nothing to install. Use it in the browser at [searchftps.net](https://www.searchftps.net/). According to a third-party
listing, it is a free web service.

## Worked example

Goal: check that your FTP server does not give anonymous access to sensitive files. We use `ftp.ejemplo.test`, a reserved domain.

1. Check whether your server accepts anonymous login by listing its root. This command **only lists** and downloads nothing:

   ```bash
   curl -s --user anonymous: ftp://ftp.ejemplo.test/
   ```

2. If it returns a listing, anonymous access is open. Review what is there and take off public access anything that should not be on it.
3. Then check whether your domain appears in open-FTP search engines. If the Napalm site offers a search by server name or
   domain, use it; we could not verify that feature.

**No output is shown:** we did not query any third party's server or the Napalm site.

## Requirements and limits

- **No test**: the site blocks automated checks, and the sheet does not describe its interface.
- **Status not verified**: the site responds, but we could not see its content, so we cannot confirm it still indexes servers.
- Third-party listings describe it as free. We could not check that.
- Files on open servers can contain **personal data**, passwords or private documents. Do not download or use them.
- **High risk.** A search engine like this makes other people's data easy to find. Use it only to review your own servers.

## Common errors

- **The `curl` command asks for data or returns an error** → the server does not allow anonymous access, which is what you want.
- **Your server appears in a search engine** → remove anonymous access and review which files were exposed.
- **The site does not load or returns 403** → this is what we saw with automated tools. Try from a normal browser, without automation.

## Alternatives

To check whether your server is reachable from the internet in general, Shodan searches for exposed services by IP address.
