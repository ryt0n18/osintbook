---
titulo: "DB-IP"
descripcion: "IP address geolocation with a web lookup and a free API that needs no key: estimated country, region and city, plus downloadable databases."
actualizada: 2026-12-12
---

## What it is and what it's for

DB-IP links **IP addresses** to a geographic area: country, region and city. Like other databases of this kind, the
result is an estimate based on how address blocks are allocated to network operators. It does not show anyone's
exact address.

In an investigation it helps to:

- Get a **first lead** on the country or city of an IP that appears in a log or a report.
- Query many IPs from a script through its free API, to see their rough distribution.
- Download a database and resolve IPs on your own machine, without calling a service each time.

The website allows one-off lookups. The free version 2 API needs no key, and paid plans exist for higher volumes.
DB-IP also publishes a free **Lite** database in CSV and MMDB formats, updated monthly.

## Installation

Nothing needs installing to use the website. To call the API from a terminal, `curl` is enough; most systems
include it:

```bash
curl -s https://api.db-ip.com/v2/free/1.1.1.1
```

To work with the Lite database locally, download it from the official page. You can read the MMDB file with any
library in your language that supports that format.

## Practical example

You have the IP `1.1.1.1` in a report and want a first estimate of its location. We use it because it is a
well-known public service, not a person; reserved example addresses such as `192.0.2.1` usually do not appear in
geolocation databases. This is the output of our test:

```bash
curl -s https://api.db-ip.com/v2/free/1.1.1.1
```

```json
{
  "ipAddress": "1.1.1.1",
  "continentCode": "OC",
  "continentName": "Oceania",
  "countryCode": "AU",
  "countryName": "Australia",
  "stateProvCode": "NSW",
  "stateProv": "New South Wales",
  "city": "Sydney"
}
```

The result is a good reminder of the method's limits: `1.1.1.1` belongs to a service that answers from many places
around the world, and the database assigns it a single city. Treat the city as an estimate and look for other
evidence, such as the context of the record, the operator or the time, before drawing conclusions.

## Requirements and limitations

- The website and the free API need no account. Heavier use requires a paid plan.
- Accuracy varies a lot between countries and operators; it is usually worse in rural areas and on mobile networks.
- The Lite database is licensed under **CC BY 4.0**: you must credit DB-IP. If you display results on a website,
  you must also link back to DB-IP.com.
- Private addresses and reserved ranges have no real geolocation.

## Common errors

- **The API returns an error or stops responding** → you may have exceeded the free usage. Wait a while or check the
  limits in the documentation.
- **The city does not match what you expected** → remember it is an estimate. Compare with another source, such as
  MaxMind, before trusting it.
- **You get a country but no city** → normal when the database has no finer detail for that address block.
- **A bulk script fails** → add pauses between requests and do not repeat lookups you already have; save the results.

## Alternatives

MaxMind GeoIP is the best-known alternative, with a web demo and a widely used Python library. For reliable results
in an investigation, compare both: they often agree on the country and differ on the city.
