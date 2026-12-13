---
titulo: "Hiya"
descripcion: "App and service that identifies callers and blocks spam. It shows names linked to other people's numbers, which may be wrong, so use it with care."
actualizada: 2026-12-12
---

## What it is and what it's for

Hiya is a company that offers caller identification and blocking of spam and scam calls. When its database knows a number,
it shows who is calling and the reason for the call. It has an iPhone app, which its App Store listing describes as free
with in-app purchases, and products for carriers and businesses. The provider says its database covers hundreds of millions of numbers.

In an investigation it tells you whether a number already appears as spam or fraud, or which name the database links to it.
On the defensive side, it helps block fraudulent calls and check whether a number in your organisation is marked as spam.

The risk is high. The database can link a name to a number without its owner asking for that, and the name may be wrong.
Some user reviews mention incorrect identifications. Treat any name it shows as a lead, not as a fact.

## Installation

On an iPhone, download the app from the App Store. Follow the setup it proposes and check the permissions it asks for.
Some advanced features (call screening, AI voice detection and safety alerts) require call forwarding from your carrier,
and according to the provider they only work in the United States and Canada.

## Practical example

Scenario: you want to know whether a number that keeps calling you is already marked as spam.

1. Install the app and keep it active as the caller identifier.
2. When the call arrives, or later from the app's call history, check the name and the spam notice it shows.
3. If it marks the number as spam or fraud, block it from the app.
4. Do not call the number back to find out who it is. That confirms your number to the caller.

There is no sample output: the app was not tested with any number.

## Requirements and limitations

- The app is for iOS. On the website, the provider offers business products, with prices the page does not show.
- Paid features are bought inside the app. According to the App Store, Premium costs about 4 US dollars a month in the United States.
- The symbol "R$" that appears in some OSINT tool lists is not explained on the official website, so do not read it as a price.
- Identification depends on the database. A number that is not identified is not necessarily harmless, or safe.

## Common errors

- **The call is not identified**: the number may not be in the database. This is not an app fault.
- **Advanced features do not activate**: they require call forwarding with your carrier and a supported region.
- **A name looks wrong**: the database may be inaccurate. Compare it with another source before accepting it.

## Alternatives

To check whether a number is active and which network it is on, HLR Lookup gives that data without a name. If you already
have a specific number and want to see which WhatsApp data is linked to it, WhatsApp-OSINT queries that. To block calls,
the phone's own function or your carrier's service is usually the most effective option.
