---
titulo: "Fake Identity Generator"
descripcion: "Generates fictional identities (name, address, birth date, username and bio) for testing forms and systems. Never for real accounts or impersonation."
actualizada: 2026-12-12
---

## What it is and what it's for

Fake Identity Generator is a web page that produces a **complete fictional identity**: name, address, date of birth,
username, password and a short biography. You can ask for a male or female profile. Each time you generate one, you get
a different identity.

Its legitimate uses are testing and training:

- Filling in the sign-up forms of an application under development, without using anyone's real details.
- Creating test records for a development database or for automated tests.
- Teaching people about OSINT and security by showing what invented data looks like.

The risk is obvious: a fake identity can be used to open misleading accounts, to scam people or to impersonate someone.
That is why this page covers only use with test data. Never use the passwords it generates on real accounts.

The page belongs to a site that also offers people-search services. This page does not link to or recommend those
pages.

## Installation

Nothing to install. Open the generator's page in your browser. No account is needed.

## Practical example

You are testing the sign-up form of an application you run locally. You want to check that its validation rules work
with believable data:

1. Open the generator and choose a male or female profile.
2. Copy the name, address and date of birth into the fields of your test form.
3. For the email, use a reserved example address such as `ana@example.com`, never a real one.
4. Submit the form and check which validations pass and which fail.
5. Store the test records in your development database, clearly marked as fictional.

This page does not reproduce any generated identity: each one is random and must not be treated as belonging to a real
person.

## Requirements and limitations

- No account or payment is needed to generate identities.
- The data is random and not guaranteed to be unique. Reusing the same values across tests can cause collisions.
- It does not check that an address exists or that an ID is valid. It is for filling in forms, not for verifying data.
- Generated fields may not match your application's specific format rules. A configurable generator such as Faker fits
  those cases better.

## Common errors

- **Your form rejects the phone number or postcode** → those fields follow specific formats. Adjust the value, or use a
  test-data library with your country's format.
- **The site leads you to people-search pages** → they are not part of this tool. Do not use them to look up real people.
- **You want to use the identity on a real service or social network** → do not. Creating accounts with false details can
  break the service's rules and harm third parties.

## Alternatives

Faker is a library that generates test data from code, with formats and regional settings. It is the better choice if you
need many records or specific format rules.
