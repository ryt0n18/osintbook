---
titulo: "Namechk"
descripcion: "Checks whether a username or domain is free or taken across many sites at once. Useful for seeing where your own accounts show up online."
actualizada: 2026-12-12
---

## What it is and what it's for

Namechk is a username search tool. You type a name and it tells you which sites already have an account with that
name. It also checks domains. Bellingcat's toolkit describes it as a free name-search tool, showing red results for
taken names and green ones for free names.

In a legitimate investigation it helps you to:

- Check whether a name you use across several sites is still free or already taken.
- See which platforms have accounts under your name, so you know what others can find about you.
- Check which domains have been registered with a name similar to your organisation's.

A red result is a lead, not proof. It may be a different person who chose the same name.

## Installation

There is nothing to install. Go to namechk.com, type the username in the search box and run the search.

## Practical example

You are about to sign up for a new site and want to know whether your usual name, `osintbook_demo`, is still free,
and where it already appears:

1. Type `osintbook_demo` in the search box.
2. Review the sites marked in red: each one has an account with that name.
3. Open only the accounts that are yours and note the address of each.
4. If you find an account you do not recognise, do not assume it is yours. Compare photo, dates and content first.

No real output is shown here: these are the steps.

## Requirements and limitations

- It is a lookup website: you need a browser and an internet connection. No software to install.
- Common names show up on many sites and tell you little.
- Results are leads. Two accounts with the same name do not necessarily belong to the same person.
- According to Bellingcat's guide, the service's privacy policy covers data collection, cookies and sharing with
  third parties. Read it before entering personal details.

## Common errors

- **Everything comes back red** → the name is very common. Try variants with dashes or numbers, and do not treat the
  result as evidence.
- **An account shows up that is not yours** → it may be a coincidence. Compare it before drawing conclusions.
- **The page does not load or asks for a check** → the site uses protection against bots. Wait a while and try again
  from your usual browser.

## Alternatives

If you prefer the terminal and want to read the code, Sherlock and WhatsMyName run a similar search from a list of
sites you can inspect. Namechk is more convenient when you only want a quick check on whether a name is free.
