---
titulo: "HLR Lookup"
descripcion: "Queries a mobile number's HLR record: whether it is active, which carrier runs it and whether it was ported. It does not give the owner's name."
actualizada: 2026-12-12
---

## What it is and what it's for

HLR Lookup is a web and API service that queries the HLR (Home Location Register) of a mobile number's carrier. It returns
whether the number is valid and active, which network it is on, whether it has been ported to another carrier and whether
the subscriber is roaming. It does not call or message the number, and it **does not say who owns it**.

In an investigation it helps confirm that a number exists and is active before you use it as a contact detail or as part
of a case. On the defensive side, it helps clean a customer database: finding inactive or malformed numbers before you send notices.

The risk is medium to high. Although it does not reveal a name, it confirms the activity of someone else's line, which is
personal data. Use it on your own organisation's numbers or on lists you have a legal basis to process.

## Installation

There is no program to install. The service is used through its web panel or its API, and the provider offers official SDKs
(for example, for PHP). To start, the provider gives 100 test queries on sign-up; that decision is yours.

## Practical example

Scenario: your company has a customer list with mobile numbers and wants to remove the ones that no longer exist. The numbers
in the example are fictional: `+44 7700 900123` falls within a fictional range.

1. Export only the phone column from your CRM, in international format (with `+` and the country code).
2. Send the list through the API or upload it to the panel for the HLR query.
3. Review each result: whether the number is active, which network it belongs to and whether it was ported.
4. Flag the inactive ones for manual review. Do not call those numbers to check.
5. Save the result in your CRM and delete the data you no longer need.

There is no sample output: the service was not queried with any number.

## Requirements and limitations

- It is paid per query, on a prepaid model. Prices are published by volume, in euros, and the provider offers 100 test queries.
- It does not identify the person who uses the number.
- Results depend on the data each carrier returns. If a result matters for your decision, check it against another source.
- Third-party data must be processed in line with the GDPR or the law that applies in your country.

## Common errors

- **Number rejected**: enter it in full, with the international prefix (`+` and country code), without letters or stray separators.
- **The query does not run**: check the balance in the panel. Without credit, the service does not respond.
- **Empty result for a number you know exists**: this can come from the carrier or from a landline. Do not treat it as invalid without checking.

## Alternatives

If you only need to check the format and country of a number, phone-validation libraries are enough and cost nothing. For
the line's status, HLR Lookup is more direct. Hiya identifies incoming calls; it is not for validating a list. If you want
to know which WhatsApp profile a number maps to, WhatsApp-OSINT performs that query.
