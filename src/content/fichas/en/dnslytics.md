---
titulo: "DNSlytics"
descripcion: "Web platform linking domains, IPs and providers: which other domains share an IP (Reverse IP), hosting history, plus WHOIS and DNS data."
actualizada: 2026-12-12
---

## What it is and what it's for

DNSlytics is a web platform for **investigating domains and IP addresses**. It shows relationships between them: which
other domains are hosted on the same IP, which servers a domain has used over time, which name or mail servers it
uses, and WHOIS data. Its main tool for this is **Reverse IP**.

In an investigation it helps to:

- See **which other domains share a server** with one you are looking at. A suspicious domain and a fake shop can sit
  on the same IP, which is a lead.
- Review the **hosting history** of a domain: changes of provider or IP over time.
- Find domains that use the same **name servers** (Reverse NS) or **mail servers** (Reverse MX).

The data comes from DNS observations and historical records. Use it to form hypotheses, not as proof.

## Installation

Nothing to install. Use it in the browser at `dnslytics.com`. For automation there is a paid API that needs a key;
its documentation is at `dnslytics.com/api/`.

## Practical example

A report mentions the domain `ejemplo.test`, reserved for testing, and you want to know which other domains share
its IP:

1. Open the **Reverse IP** tool (`dnslytics.com/reverse-ip`).
2. Enter the domain, or the IP if you already have it, and run the search.
3. Review the domains listed. Note which belong to the same organisation and which are third parties (shared hosting
   groups hundreds of unrelated sites).
4. For each domain of interest, check its hosting history and WHOIS, and note the dates.
5. Save the search with its date: results change over time.

We could not view live results without a paid plan, so no output is shown here; these are the steps.

## Requirements and limitations

- We could not confirm what is available without an account or what each plan costs. The website shows monthly and
  yearly plans.
- An IP shared by many domains does not mean they are related. That is typical of shared hosting.
- The data can be incomplete or out of date.
- Use the results as leads and verify them with other sources, such as the WHOIS record itself.

## Common errors

- **The domain returns nothing** → it may not be in the index, or it may have no active IP at the time of the query.
  Try the `www` version.
- **Hundreds of unrelated domains appear** → this is the typical shared-hosting case. Filter for the matches that
  matter, such as the same contact email or registrant.
- **The history does not match what you see today** → the data is historical; hosting changes and the database can
  take time to reflect it.
- **You cannot use the API** → you need a key from a plan that includes it.

## Alternatives

DNSdumpster and dnsviz help map a domain's DNS infrastructure; Shodan shows which services answer on an IP. To check a
domain's certificates, crt.sh is a free option.
