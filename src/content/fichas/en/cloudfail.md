---
titulo: "CloudFail"
descripcion: "Looks for the real server IP behind Cloudflare. Use it to check whether your own site's origin address is exposed, then lock it down."
actualizada: 2026-12-12
---

## What it is and what it's for

CloudFail is a command-line tool that tries to find the **real IP address of the server** behind a site that uses
Cloudflare. When a site sits behind Cloudflare, visitors see Cloudflare's addresses, and the origin server's address
stays hidden. If that address leaks, anyone can reach the server and bypass the protection.

To look for it, the tool combines three checks: it queries historical DNS records through DNSDumpster, consults a
database of addresses from Crimeflare, and walks through roughly 2,500 common subdomains. Its author calls it a
reconnaissance tool, and its README warns that it does not guarantee results.

The legitimate use is **checking your own site**. If the origin address shows up, you know it needs closing. The risk
is in the same data: whoever finds the origin of someone else's site can attack it directly. The README asks users to
obtain authorisation from the network owner before running it. This page covers only auditing sites you own.

A note on the source: part of the Crimeflare data depends on a site that no longer provides that service. Crimeflare.com
now shows unrelated content, so its results should not be trusted.

## Installation

The steps follow the README: install `pip3`, then the dependencies.

```bash
sudo apt-get install python3-pip
pip3 install -r requirements.txt
```

In our test (Ubuntu, Python 3.14), the versions pinned in `requirements.txt` did not start: `urllib3 1.24.2` fails on
that Python release. We installed `requests`, `urllib3`, `beautifulsoup4`, `colorama` and `dnspython` without pinned
versions, inside a virtual environment, and the tool started. `python3 cloudfail.py --help` confirms it runs. The banner
reports version 1.0.5.

## Practical example

You want to check whether the origin server of your own site is still exposed. Replace `ejemplo.test` with your domain:

1. Confirm that your domain resolves to Cloudflare addresses, not to your server's address.
2. Run the tool against your domain:

```bash
python3 cloudfail.py --target ejemplo.test
```

3. If an address that does not belong to Cloudflare appears, check whether it answers requests for your domain. If it
   does, that origin is exposed.
4. Fix it: restrict the server's firewall to the IP ranges Cloudflare publishes, and review DNS records that bypass
   Cloudflare, since they can reveal the real address.

This page shows no results from any site: the tool is not run against other people's domains.

## Requirements and limitations

- Python 3 and the dependencies. No account is needed, but the tool depends on third-party services such as DNSDumpster.
- Its README says it does not guarantee results. Finding nothing does not prove your origin is protected.
- The Crimeflare database can be empty or out of date. The `-u` option updates it, but it downloads from a server other
  than the original site.
- The project publishes no releases, and its last code change is from March 2024.

## Common errors

- **`urllib3` or `six` errors when it starts** → install current versions of `requests` and `urllib3`, as in the test
  above, instead of the pinned ones.
- **It finds nothing** → that is not proof you are safe. Check your origin with other methods, such as your domain's
  historical DNS records.
- **Addresses that do not belong to your site** → if an address does not answer for your domain's host name, it is
  probably not your origin.

## Alternatives

Censys and Shodan search for services exposed on the internet using their own scans, without depending on the
Crimeflare database. Use them to check your own infrastructure, and compare more than one result.
