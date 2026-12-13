---
titulo: "InfoSniper"
descripcion: "Looks up the country, provider and rough location of an IP address. Useful for making sense of suspicious traffic, not for locating people."
actualizada: 2026-12-12
---

## What it is and what it's for

InfoSniper is a web service for **looking up IP addresses**. You enter an IP and the page returns the public information
attached to it: country, approximate city, internet provider (ISP), autonomous system number (ASN), time zone and an
approximate position on a map.

In an investigation it helps you work out where an IP seen in a log comes from: an attacker trying to get into your
server, a bot, or a hosting company's machine. It helps you decide whether to block the address or which provider to
contact. It is a starting point, never proof.

The risk lies in what an IP address does **not** tell you. An address identifies a network connection, not a person or
their exact location. Using it to pinpoint someone can lead to serious mistakes and point at people with no connection
to the matter. The site also offers a tracking-link service that shows, on a map, where whoever clicks the link is. This
page neither links to it nor recommends it: tracking someone without their knowledge is not legitimate research.

## Installation

Nothing to install. Open the website and use the form on the home page. The API and the Pro version are paid.

## Practical example

Your server's logs for the `ejemplo.test` network show the address `192.0.2.1`. You want to see what public information
is attached to it:

1. Open the website and type the address into the *IP Address* field.
2. Press *Check*.

Abridged output from our test, using the free version:

```
IPv4 Address   192.0.2.1
Location       n/a
ISP            locked (Pro version)
ASN            locked (Pro version)
```

`192.0.2.1` belongs to a range reserved for documentation (RFC 5737), which is why it has no location. A real public
address would return different data. In either case, check the address in other sources before drawing conclusions.

## Requirements and limitations

- No account is needed for basic lookups, but the free version has a daily limit on lookups.
- In the free version, some of the detail (the provider, the ASN and the precise map) is locked and only unlocked by the
  paid Pro version.
- IP addresses change hands over time. The result reflects who holds the address now, not who held it before.
- Different databases may place the same address in different cities. Treat the city as an approximation.

## Common errors

- **`Location n/a`** → the database has no location for that address. This is normal for reserved ranges such as the one
  in the example.
- **The provider appears locked** → that is a feature of the Pro version.
- **You cannot run more lookups** → you have used up the daily limit of free lookups.
- **You confuse the address with another one** → when you arrive, the page shows the address of your own connection. It
  is not the address of the person you are looking up.

## Alternatives

IP2Location and MaxMind GeoIP are also IP geolocation databases. Since each one sees the network differently, check more
than one before drawing conclusions.
