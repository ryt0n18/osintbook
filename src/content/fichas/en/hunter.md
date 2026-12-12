---
titulo: "Hunter"
descripcion: "Domain-based email finder: shows which addresses of a company are public. Limited free plan and an API key. High risk."
actualizada: 2026-12-12
---

## What it is and what it is for

Hunter is a web service that finds **email addresses linked to a company**. You give it a domain, such as
`company.com`, and it returns the addresses it has located on public pages. It also has a single-person finder (name
and domain) and a verifier that checks whether an address looks valid.

Its clearest legitimate use is **defensive**: knowing which of your organisation's addresses are visible from
outside. Anyone with that list can target your staff with phishing, so review it yourself first.

Hunter is built for sales prospecting. That makes the person-search features the riskiest part: they can be used to
contact or track someone who has not asked to be contacted.

## Installation

It runs in the browser at [hunter.io](https://hunter.io/). You need an account to sign in. The site also offers a
Chrome extension and an API for programs.

For the API, send your key in the `X-API-KEY` header. Example with a placeholder key:

```bash
curl -s "https://api.hunter.io/v2/domain-search?domain=ejemplo.test" \
  -H "X-API-KEY: YOUR_KEY"
```

## Worked example

Goal: see which addresses of your organisation are visible. We use `ejemplo.test`, a reserved domain.

1. Sign in and open **Domain Search**.
2. Enter your organisation's domain (here, `ejemplo.test`).
3. Review the list. Note which addresses appear, and whether they are generic mailboxes (`info@`, `support@`) or
   personal ones.
4. If more addresses are exposed than you need, decide whether to hide them on the company website or tell whoever
   manages the domain.

A request without a key returns this error. It is the real output from our test:

```json
{
  "errors": [
    {
      "id": "authentication_failed",
      "code": 401,
      "details": "The request contained no API key. Send your key in the X-API-Key header, the api_key parameter, or an Authorization: Bearer header."
    }
  ]
}
```

We did not create an account or use a real key, so no search results are shown.

## Requirements and limits

- An **account** for the web and an **API key** for programs. According to its documentation, keys on free accounts
  that stay unused for a long time are deleted.
- A **free plan** with limits. For example, on a free plan Domain Search does not allow `limit` plus `offset` above 10.
- The API has rate limits per second and per minute, plus usage limits. Going over them returns 403 or 429.
- The addresses are what Hunter found on the web. It does not promise they are complete or still current.
- **High risk.** Addresses are personal data. Do not search for people outside your organisation, and do not store or
  use them to contact anyone without a legitimate reason. Follow your data protection rules.

## Common errors

- **Error 401 `authentication_failed`** → the key is missing. Send it in the `X-API-KEY` header, as in the example.
- **Error 403 or 429** → you have hit the request or usage limit for your plan. Wait, or check your plan.
- **Few results** → the domain may have few public addresses, which is a good sign for your organisation.
- **An address is misspelled or no longer exists** → the data comes from public pages and may be out of date.

## Alternatives

For a company's addresses by domain, Skymem does something similar, but it charges per address. Hunter has a free
plan and an API. To see which services an address is registered with, look at Holehe as well.
