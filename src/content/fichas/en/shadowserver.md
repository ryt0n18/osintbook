---
titulo: "Shadowserver Foundation"
descripcion: "Nonprofit that sends free daily reports to whoever runs a network, about exposed services and malware. How to subscribe."
actualizada: 2026-12-12
---

## What it is and what it's for

Shadowserver Foundation is a nonprofit organisation that observes Internet traffic and scanning activity to detect threats. From that data it produces reports on what it has found in networks: misconfigured services exposed to the world, machines infected with botnets, compromised websites and other problems.

Reports are organised by **ASN** (the number that identifies a network), by IP range or by domain. Its main use is therefore **defensive, for your own network**: finding out whether your organisation has something exposed that needs fixing.

It is not an open search engine where you can look up any IP. Other tools do that.

## Installation

There is no software to install. A public statistics dashboard is available at `https://www.shadowserver.org/statistics/`, and a form to subscribe a network is in the network reporting section. Reports are delivered by email or through an API; the API is the recommended route for automating ingestion.

## Practical example

A report is for a network that your organisation controls, so the example is the sign-up process with fictitious data, not a test query:

- Organisation: `ejemplo.test`.
- Documentation network: `192.0.2.0/24` (RFC 5737).
- Documentation ASN: `64496` (RFC 5398).

Steps in the "Subscribe to Reports" form:

1. Enter the network you control, as an ASN or CIDR range.
2. Give an organisation contact. Shadowserver uses the network's whois record to verify identity.
3. Choose the report types you are interested in.
4. Receive the daily CSV files, timestamped in UTC, and process them with your usual tool.

We did not submit any form: subscription requires real contact details and verification by Shadowserver. That is why there is no output to show.

## Requirements and limitations

- It is aimed at whoever controls network space or domains, and at national CSIRTs. If you do not administer a network, you will not receive third-party reports.
- You must show your relationship with the network. Declare only ranges or ASNs you control; the service may ask for clarification.
- Delivery has no guaranteed time. The report generation queue is emptied at least once a month.
- Reports contain IP addresses of third-party machines. Handle them according to your organisation's data protection policy.

## Common errors

- **They ask you to validate the network** → the contact is not in the whois record for that range. Use an email from the organisation that appears there.
- **You declare a full ASN you do not control completely** → the service will question it. Declare only the ranges that are yours.
- **Reports do not arrive** → check the spam folder and your subscription status. Delivery has no fixed timeline.

## Alternatives

Shodan and Censys let you search exposed services for any IP or domain, with a research focus. Shadowserver is for fixing what it finds in your own network, on an ongoing basis.
