---
titulo: "IP2Location"
descripcion: "Free lookup that estimates the country, region, city, provider and usage type of an IP address, based on its geolocation database."
actualizada: 2026-12-12
---

## What it is and what it is for

IP2Location is a company that sells IP geolocation databases and offers a **free lookup** on its website. For a given address it returns an estimate of the country, region and city, plus the provider (ISP), the associated domain and the usage type of that network: residential, data center, mobile or transit, among others.

In an investigation it gives you a **starting context** for an IP that appears in a log: whether it belongs to a server provider or a home connection, and roughly where it sits. It is an estimate, not a postal address.

## Installation

There is nothing to install. In a browser, go to `https://www.ip2location.com/demo` and enter the IP. You can also open the address directly with the IP in the URL, such as `https://www.ip2location.com/8.8.8.8`, which shows the same result.

To use the lookup from programs, the company offers its IP2Location.io service with an API key. We did not test that part for this article.

## Practical example

We have the IP `8.8.8.8` in a log and want to know what the database says about it:

```bash
curl -s https://www.ip2location.com/8.8.8.8
```

Result of our test (December 12, 2026), main fields:

```
Country:    United States of America [US]
Region:     California
City:       Mountain View
ISP:        Google LLC
Domain:     google.com
Usage Type: (DCH) Data Center/Web Hosting/Transit
```

The reading: the database places the IP in California, but the useful field is the usage type, which marks a **data center**. That means the address belongs to Google's infrastructure, not to a person in that city. The city is an estimate derived from the network; it does not confirm where the equipment is.

## Requirements and limitations

- The location is **approximate**: the database assigns each range to an area, and it can be wrong, especially in small towns and on mobile networks.
- A VPN, a proxy or a corporate network can show the location of the exit point rather than the real user's.
- The result reflects the database at the time of the query; ranges change hands.
- The web lookup is free and needs no account. Heavy use from programs requires its paid service or a plan with a key.

## Common errors

- **The city does not match what you expected** → it is an estimate. Check the provider and the usage type first.
- **The page says "VPN Not Detected" and you rely on it** → detection depends on the database; a VPN or proxy may not be flagged.

## Alternatives

Hurricane Electric BGP Toolkit shows which network announces each IP, which is a more reliable way to learn who administers it. To see the services answering on that IP, Shodan is the complementary tool.
