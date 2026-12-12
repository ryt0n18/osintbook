---
titulo: "BIN Base"
descripcion: "Commercial database of bank card BINs, used by payment gateways and anti-fraud teams. What it contains and its limits."
actualizada: 2026-12-12
---

## What it is and what it's for

A BIN (bank identification number) is the first digits of a payment card. It identifies the bank or entity that issued the
card, the card type (debit, credit or prepaid), the country and some product attributes. BIN Base is a commercial database
of millions of these ranges, sold to businesses.

Its audience is payments: gateways, payment providers and risk teams that decide how to handle a charge. It is not an
investigation tool. In OSINT it has marginal use, and it does not allow investigating people or organisations.

The risk is high. Knowing a card's issuer is useful for fraud, which is why payment platforms restrict this kind of lookup.
This page describes the tool only so its purpose is clear.

## Installation

There is nothing to install. The website presents the product and its plans. Data is delivered as files or through a paid
API. This page does not link to any data file, and none was downloaded to test it.

## Practical example

As a legitimate use, a merchant checks that the charges in its shop match the card type it expects. To avoid any real
number, the case uses the test card published by Visa, `4111 1111 1111 1111`, whose BIN is the first six digits (`411111`):

1. Look up the BIN in the database or in your payment gateway's response.
2. Compare the country and card type with what your payment flow expects.
3. If they do not match, apply the anti-fraud rule of your own platform, not a third party's.

No output is shown here: the number used is a test number and does not belong to any real account.

## Requirements and limitations

- It is a commercial product. The website shows no prices and refers to each provider's licence.
- It offers a free sample in CSV format, which this page does not link to.
- Its data covers issuer ranges, not people. It cannot identify a cardholder.
- Its performance claims come from the provider and have not been verified by a third party.
- Using it to look up cards that are not yours is fraud, and this page does not cover that use.

## Common errors

- **A BIN is not found** → it may be a new or rare range. Check your gateway's documentation.
- **Different results between providers** → each has its own database and update date.
- **Treating the issuer as proof of something** → a BIN identifies the issuer of the range, not who uses the card.

## Alternatives

To check company data, such as the legal entity behind an issuer, OpenCorporates offers open company registry records. For
payment verification, the source is always your own gateway's documentation.
