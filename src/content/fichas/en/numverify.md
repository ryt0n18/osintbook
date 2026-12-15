---
titulo: "Numverify"
descripcion: "Web API that validates phone numbers in 232 countries: format, country, carrier and line type. Limited free plan and a required account."
actualizada: 2026-12-15
---

## What it is and what it is for

Numverify is a web API from APILayer that validates phone numbers and returns associated information: whether the
format is correct, the country, the carrier and the line type. According to its website it covers 232 countries. It
is used through HTTP requests and returns JSON responses.

In an investigation it helps check whether a number has a valid format and which country and carrier it belongs to,
for example when cleaning a contact list. It processes personal data, so its use needs a legitimate purpose and
should be limited to numbers you are entitled to process.

## Installation

There is nothing to install. You need an APILayer account and an access key (`access_key`), obtained from the
service's website. The person using it must create the account and generate the key with their own details.

The official documentation describes the endpoints and parameters at
[docs.apilayer.com](https://docs.apilayer.com/numverify/docs/api-documentation).

## Practical example

With your own key, the documentation describes the `/validate` endpoint with the `access_key` and `number`
parameters. For a test, use a fictitious number from the reserved range, such as `+1 555 0100`, rather than a real
person's number. Review the fields in the JSON response you care about: validity, country, carrier and line type.

## Requirements and limitations

- An APILayer account and an access key.
- A free plan of 1,000 queries per month according to the official website; paid plans start at 19.99 dollars per month.
- The data comes from the provider's numbering databases and may not match the real carrier.
- It does not say who the line's owner is.

## Common errors

- **Invalid key.** Copy the full key from the service dashboard, without spaces or line breaks.
- **Unexpected result for a national number.** Include the country code in the matching parameter.
- **Query limit reached.** The free plan has a monthly cap; wait for the next period or change plan.

## Alternatives

PhoneInfoga is an open-source tool that runs locally to investigate phone numbers with public sources. It is the
option if you do not want to depend on a paid API.
