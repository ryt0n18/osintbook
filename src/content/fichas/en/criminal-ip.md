---
titulo: "Criminal IP"
descripcion: "Internet asset search engine for IPs, domains and certificates: exposed services and risk ratings for each asset. Requires an account."
actualizada: 2026-12-12
---

## What it is and what it's for

Criminal IP is a search engine for internet assets. It indexes IP addresses, domains and certificates, and for each one
shows open ports, the services that respond, location, network provider and some risk ratings based on its own threat
intelligence.

Its clearest defensive use is reviewing what your organisation exposes: whether your IPs and domains have services that
should not be visible, or whether a certificate or IP is linked to something malicious. It is similar to Shodan, with
more emphasis on risk scoring.

It is an account-based service: there is a free plan with a small number of credits, and paid plans for more queries.

## Installation

There is nothing to install. Create an account on the official website (that step is yours to take) and open the
search. For automated use, the API key is managed from your account. Official videos are in the site's knowledge hub.

## Practical example

Scenario: you want to review the visible services of an IP belonging to your organisation. We use `192.0.2.10`, a
documentation address reserved by RFC 5737, so the result is illustrative.

1. Sign in and type `192.0.2.10` in the search bar.
2. Review the summary: country, network provider and open ports.
3. Check the risk and services sections. An administration port open to the internet, such as remote access, is the
   first thing you would want to close.
4. Repeat the search with the domain of the website that publishes that IP and compare the results.

The search requires an account and limits the free plan's queries, so no output is shown here; these are the steps.

## Requirements and limitations

- You need an account. The free plan has limited credits, so plan your queries.
- The data reflects what its scanning saw at a given time. A service that has just shut down may still appear.
- Risk ratings are indicative: a flagged result does not prove an attack, and a clean one does not guarantee safety.
- Only query assets you are allowed to review, such as your own.

## Common errors

- **The search says there are no credits left** → you have used up the free plan's credits. Wait for the reset or check
  your plan.
- **A result shows a service that no longer exists** → the data can lag behind. Confirm with a direct check on your
  server.
- **Nothing appears for a new domain** → scanning has not indexed it yet. Try the IP of its website.

## Alternatives

Shodan is the best-known reference for exposed services. Netlas does something similar with its own index. SpiderFoot
automates collecting data about a domain from many sources at once.
