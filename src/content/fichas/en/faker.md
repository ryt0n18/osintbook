---
titulo: "Faker"
descripcion: "Python library that generates fake data such as names, addresses, example emails and text. Useful for examples, tests and fictitious datasets."
actualizada: 2026-12-15
---

## What it is and what it is for

Faker is an open-source Python library that generates random, fake data: names, addresses, dates, text and example
emails. It is used to fill test databases, create sample documents or stand in for real data when a plausible
substitute is needed.

In an investigation or in teaching material it lets you create fictitious people for a practice case. The data
belongs to nobody, but its format is realistic, so always label it as fictitious.

## Installation

Faker is installed with pip and needs Python 3.10 or later:

```bash
pip install Faker
```

The official documentation, with every provider and supported locale, is at
[faker.readthedocs.io](https://faker.readthedocs.io/en/master/).

## Practical example

A short script that generates a fictitious person and an email on a reserved domain:

```python
from faker import Faker

fake = Faker("es_ES")
print(fake.name())
print(fake.address())
print(fake.safe_email())
```

Each run produces different values. `safe_email()` uses reserved domains such as `example.com`, so the result never
points to a real mailbox.

## Requirements and limitations

- Python 3.10 or later, and pip.
- The data is random. By chance, a generated name or address can match a real person. Do not treat it as real.
- It does not guarantee that a generated document number or bank account is valid with any authority.
- Available locales and local formats depend on the list the project publishes.

## Common errors

- **`ModuleNotFoundError: No module named 'faker'`.** The library is installed in a different Python environment.
  Use the same interpreter you installed the package with.
- **A locale is missing.** Check the locale list in the official documentation and use the exact code.
- **You want the same output every time.** Set a seed with `Faker.seed(...)` to repeat the same results.

## Alternatives

If you only need one fictitious name, a web name generator works without installing anything. To generate many
records inside a program, Faker is the usual choice.
