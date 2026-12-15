---
titulo: "PeeringDB"
descripcion: "Public database of internet networks: which ASN belongs to whom, where it is present, what kind of network it is and how it peers, with an open API."
actualizada: 2026-12-12
---

## What it is and what it's for

PeeringDB is a **public, voluntary** directory where internet networks declare who they are: their autonomous system
number (**ASN**), the kind of traffic they carry, the internet exchange points (IXPs) they are present at and the data
centres where they have equipment. The networks maintain their own records, so quality depends on each entry.

In an investigation it helps to:

- Identify **who is behind an ASN**, the number that groups the IP addresses of an operator.
- See which **exchange points and data centres** a network is present at.
- Understand the **infrastructure** of a large organisation, for example whether it runs its own network or relies on
  a provider.

It is free. Reading is public and needs no account; editing records requires an account. PeeringDB recommends using an
email address listed in the ASN's public contact data so that affiliation can be validated automatically.

## Installation

There is nothing to install. Use the website or the API, which runs over HTTPS. With `curl`:

```bash
curl -s "https://www.peeringdb.com/api/net?asn=13335"
```

The API has one endpoint per object type (`net`, `org`, `ix`, `fac` and so on), and filters go in the URL as
parameters. The official documentation is at docs.peeringdb.com.

## Practical example

You want to know what kind of network ASN 13335 is. It belongs to Cloudflare, a very large company. We use it
because the example needs it: it is public information about a well-known organisation, not about a person.

```bash
curl -s "https://www.peeringdb.com/api/net?asn=13335"
```

Summarised output from our test (the full record has more fields):

```json
{
  "name": "Cloudflare",
  "asn": 13335,
  "website": "https://www.cloudflare.com",
  "info_type": "Content",
  "info_prefixes4": 80000,
  "info_prefixes6": 30000,
  "info_ratio": "Mostly Outbound",
  "info_scope": "Global"
}
```

- `info_type`: the network type the organisation declares. Here, "Content", a content network.
- `info_prefixes4` and `info_prefixes6`: the number of IPv4 and IPv6 prefixes it announces, as declared by the network.
- `info_ratio` and `info_scope`: the traffic profile and geographic reach it declares.

From there you can continue with other queries: the network record links to its exchange points and locations, which
are requested from their own endpoints.

## Requirements and limitations

- Reading is open. Creating or changing records requires an account.
- Organisations write their own data, so it can be incomplete or out of date.
- PeeringDB does not state the license of its data in its documentation, so check its terms before republishing
  large amounts of it.
- An ASN record shows **what the network says it does**; it does not guarantee the technical reality. Cross-check.

## Common errors

- **The query returns an empty `data` list** → the ASN is not registered or the filter does not match. Try without
  filters or use the website search.
- **You try to create a record and cannot** → writes need an account and authentication. Without them the API is
  read-only.
- **The data does not match what you see on the network** → the record may be out of date. Check the last-update
  date on the record itself.
- **API fields differ from an old tutorial** → always read the current documentation; many guides and slide decks
  date from 2018 to 2020.

## Alternatives

For live routes and prefixes, BGP lookup tools and the regional registries (RIPE, ARIN and others) are useful
complements, because PeeringDB depends on what the networks declare. For the infrastructure behind a domain, Shodan or
DNSlytics give a different view.
