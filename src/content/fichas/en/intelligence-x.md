---
titulo: "Intelligence X"
descripcion: "Search engine for leaked data and dark web archives, to check whether your email or domain shows up in leaks. Defensive use, accounts and limits."
actualizada: 2026-12-12
---

## What it is and what it's for

Intelligence X is a search engine and data archive. According to its own sections, it indexes leaks, databases of stolen
credentials, text posted to paste sites, documents and content from Tor networks (the dark web). It searches by
**selectors**: an email address, a domain, an IP, a URL, a phone number or a cryptocurrency address, among others.

In a legitimate investigation it is mainly used **defensively**:

- Check whether your email or credentials appear in a leak, so you can change passwords in time.
- Review the exposure of your domain or your organisation's domain, if you are authorised to do so.
- Follow leads on the dark web with a defensive aim, as a security team would.

The risk is clear: it holds personal data about third parties and credentials. Search only for your own data or your
organisation's. Never use other people's data to get into their accounts.

## Installation

Normal use is through the website, `intelx.io`. A free account is needed. According to the site, the free plan allows
about 50 queries a day; paid plans allow more.

For automation there is an official Python SDK, installed with `pip`:

```bash
pip install intelx
```

The SDK needs an API key from your own account. Its documentation says public API keys are no longer used, so each user
needs their own.

You can also launch a direct search from the browser with this link pattern, which the SDK documentation describes:

```
https://intelx.io/?s=ana@example.com
```

## Practical example

You want to check whether your email, `ana@example.com`, appears in any leak. Steps:

1. Create a free account with your own email address.
2. Type your email into the search box. It is a supported selector.
3. If results appear, look at the leak date and the kind of data exposed (password, name, phone number…). Do not copy or
   share the content.
4. Change the password on those accounts, turn on two-step verification, and stop reusing that password elsewhere.
5. For your domain or your organisation's, use the domain selector with a wildcard, such as `*.ejemplo.test`, and review
   which addresses appear.

No output is shown here: the case is fictional.

## Requirements and limitations

- An account is required. The API and the SDK need a key.
- The free plan has a daily limit. When it is reached, the site warns you and stops returning results until the next day.
- According to its documentation, it does not support boolean operators. It accepts only the selector types it lists and
  rejects anything else.
- Some data sources are marked PRO on its site, meaning they are only available on a paid plan.
- It indexes what is in its cache. A result not appearing does not guarantee that the data was never leaked.
- Its data is subject to its own policies, and it offers a content removal form.

## Common errors

- **A message that the account has no valid license key** → check the plan linked to your account on the site itself.
- **Daily limit reached** → wait until the next day, or review your plan.
- **A query rejected** → what you typed is not a supported selector. Use the right type: email, domain, IP, phone number…

## Alternatives

If you only want to check your email against known breaches, Have I Been Pwned is the simplest free option. Intelligence X
covers more data types and sources, but it requires an account and has daily limits.
