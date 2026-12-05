---
titulo: "Have I Been Pwned"
descripcion: "Check whether your email or a password shows up in known data breaches, and get alerts about new ones. Free, no sign-up needed."
actualizada: 2026-12-05
---

## What it is and what it's for

Have I Been Pwned (HIBP) is a website that collects known **data breaches**: databases stolen from online
services that ended up being published. You type in your email and it tells you which breaches it appears in,
when each one happened and what data was exposed: passwords, names, phone numbers, addresses and so on.

Use it to:

- **Find out whether your accounts are exposed** and which passwords you need to change.
- **Check a password** before you use it: if it's already in breaches, attackers have it on their lists.
- **Monitor your company's or organisation's domain** and get an alert when its addresses show up in a new
  breach.

Security researcher Troy Hunt launched it in 2013. It now holds more than 1,000 breaches covering almost 18
billion accounts. The site never shows anyone's leaked passwords, only which breaches an email appears in.

## Installation

There's nothing to install: everything runs in the browser.

- **Search an email**: type it on the home page and hit search. No account needed.
- **Check a password**: use the *Passwords* section.
- **Get alerts**: enter your email under *Notify me*, confirm the link you receive, and you'll be emailed if it
  turns up in a new breach.
- **Search a domain**: use *Domain search*. First you have to prove you own the domain, for example with a DNS
  record or an email to an address on that domain.

To automate lookups there's an API (a way for programs to request data). Checking passwords and listing
breaches is free and needs no key. Searching emails through the API requires a paid subscription.

## Practical example

We want to know whether the password `password` is safe without sending it anywhere. The passwords API uses
**k-anonymity**: you only send the first 5 characters of the password's SHA-1 *hash* (a fingerprint that can't
be reversed) and get back every fingerprint that starts the same way. The final match happens on your machine.

```bash
printf 'password' | sha1sum
# 5baa61e4c9b93f3f0682250b6cf8331b7ee68fd8
curl -s https://api.pwnedpasswords.com/range/5BAA6 | grep -i 1E4C9B93F3F0682250B6CF8331B7EE68FD8
```

```text
1E4C9B93F3F0682250B6CF8331B7EE68FD8:52373976
```

- The number at the end is how many times that password appears in breaches: over 52 million. Never use it.
- If `grep` returns nothing, the password isn't in the database. That doesn't make it safe if it's short or
  easy to guess.
- The breach list is public too: `curl -s https://haveibeenpwned.com/api/v3/breach/Adobe` returns the date
  (2013), the number of accounts (over 152 million) and the types of data exposed.

## Requirements and limitations

- It only knows breaches that have been made public and loaded by the project. **Not being listed doesn't mean
  your data is safe.**
- It doesn't tell you which exact password leaked from your account, only the breach and the type of data.
- Some breaches are **sensitive** (dating or adult sites). They're hidden from public search and only shown to
  the address owner after verifying through *Notify me*.
- Email lookups through the API are paid and rate-limited per minute depending on the plan.

## Common errors

- **"Oh no — pwned!" and you don't know what to do** → change the password for that service and anywhere else you
  reused it, and turn on two-factor authentication. An old breach doesn't mean someone has logged in.
- **The API returns `401 Unauthorized` when searching an email** → that lookup needs a paid key. Password checks
  (`api.pwnedpasswords.com`) and the breach list don't.
- **With a paid key, the API returns `403 Forbidden`** → authenticated requests must send a `User-Agent`
  header. Add one with `curl -A "my-script"`.
- **The *Notify me* confirmation never arrives** → check your spam folder. You won't get alerts until you confirm.

## Alternatives

HIBP is the free go-to for checking your own emails and passwords, and the most trustworthy because it never
shows leaked data. If you use a password manager or Google's or Apple's browser, many already warn you about
leaked passwords using the same technique. To monitor many domains or plug breach data into a company's
security tooling, there are paid threat intelligence services with more sources.
