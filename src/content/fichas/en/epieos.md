---
titulo: "Epieos"
descripcion: "Reverse email lookup web service: shows which accounts and public data are tied to an address. Use it to review your own footprint."
actualizada: 2026-12-12
---

## What it is and what it's for

Epieos is a **reverse email lookup** web service: you type an address (phone lookups are supported too) and it shows which accounts and public data are linked to it, for example on Google. The email tool is the one OSINT Framework points to (`tools.epieos.com/email.php`). It has a free version and paid features.

The useful angle for you is **defensive**: run your own addresses to see what can be found. If your Google account publicly shows your name, photo or reviews, or the address appears on services you no longer use, you decide what to hide, what to adjust and which accounts to delete.

## Installation

There's nothing to install. Go to [epieos.com](https://epieos.com), open the email tool, type the address and start the search. For more results the site offers an account and a paid plan.

## Practical example

Scenario: you want to know what a stranger can see about your personal email. The service blocks automated queries, so no output is shown here; these are the steps in your browser.

1. Open the email tool and type **your own** address (in a sample guide it would be `ana@example.com`, which would return nothing).
2. Start the search and wait for all the modules to finish.
3. Review each result. If your name, photo or public Google reviews appear, open your Google account's privacy settings and limit what is visible.
4. Note the services where your address shows up and close the accounts you no longer use.
5. Repeat with your other addresses, especially your work one if your organisation allows it.

## Requirements and limitations

- Without an account you only see part of the checks; the broader ones are paid.
- What it returns depends on each service's privacy settings.
- An address with no results doesn't prove you have no accounts, only that those modules found nothing.
- Use it on your own addresses or your organisation's.
- The site filters automated access: with a VPN or scripts you may get a block page.

## Common errors

- **The page shows a block or a 403 error** → that's its anti-bot protection. Turn off the VPN or ad blocker, or try another browser.
- **No results for an address you know exists** → the service may expose nothing public. That's the outcome you want.
- **It asks you to pay to see a module** → the extended checks aren't free. For the basics, Holehe does something similar for free from the terminal.

## Alternatives

If you'd rather have something you control that is free, Holehe checks which websites an address is registered on and GHunt focuses on what Google shows about an account. To find out whether your address appeared in a breach, use Have I Been Pwned. Epieos bundles several checks on one page, but it is a closed service.
