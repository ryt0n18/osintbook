---
titulo: "Lookup-ID"
descripcion: "Gets the numeric ID of a Facebook profile, page or group from its link. Useful for your own pages and for setting up integrations that need it."
actualizada: 2026-12-12
---

## What it is and what it's for

Lookup-ID is a website that reads a Facebook link and returns the numeric ID of the profile, page or group. Facebook's
plugins and apps use that number to identify an account, even if its link changes.

It helps you to:

- Get the ID of your own page or group to configure a plugin or an integration.
- Check that two links point to the same account. A username can change; the ID does not.

## Installation

There is nothing to install. Go to lookup-id.com and paste the profile or page link.

## Practical example

You manage your association's page, which here is a fictional example, `facebook.com/osintbook.demo`, and you need its ID
for an integration:

1. Copy the page link as it appears in the browser address bar.
2. Paste it into the field on the website and run the lookup.
3. Copy the number it returns and store it with the URL in your project documentation.
4. If the link does not match any account, the site will not return an ID. Check that you typed it correctly.

No real output is shown here: the link is fictional.

## Requirements and limitations

- It works with public links. You will not get an ID from a private profile.
- Facebook assigns the ID. If Facebook changes its format, the site may stop working.
- Work with the link, not the name: the site itself does not mention searching by name.
- The ID does not give access to the account or to private data.

## Common errors

- **No ID is returned** → the link is mistyped, or the account is not public.
- **The ID is not the one you expected** → check that the link is the profile or page itself, and not a post or an event.
- **A page asks for your Facebook password to give you an ID** → do not enter it. This lookup does not need it.

## Alternatives

To find out who runs a page, the most reliable step is to check its information section on Facebook, which shows the
details the page owner has published.
