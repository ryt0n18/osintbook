---
titulo: "InSpy"
descripcion: "Command-line tool that lists a company's employees from LinkedIn. Deprecated and written for Python 2. Use it to audit your own organization."
actualizada: 2026-12-12
---

## What it is and what it's for

InSpy goes through the public LinkedIn profiles of a company and builds a list of employees with their job titles and
departments. Optionally, with a Hunter.io API key, it proposes email addresses from a format you define.

In a legitimate investigation it serves one specific purpose: **seeing which information about your own organization
is public**. A security team can use it to review how many staff and which roles are exposed, before someone with bad
intentions does, and then decide which data to trim and how to train staff.

Its risk is high. An employee list is raw material for impersonation and social engineering, such as a phishing email
aimed at one particular role. Use it only on organizations you are authorized to audit.

## Installation

The original repository is [github.com/jobroche/InSpy](https://github.com/jobroche/InSpy). Its README says:

```bash
pip install -r requirements.txt
```

**Note: this command does not work on Python 3.** The code is written for Python 2, and running it with Python 3.14
Python does not get to run it: it stops at a syntax error on a `print` statement (`Missing parentheses in call to 'print'`). The `requirements.txt` also pins
`BeautifulSoup==3.2.1`, a version that does not install on Python 3. Running it requires a Python 2 environment, which
no longer receives support.

For the API key, the README asks you to register at Hunter.io and paste the key into the matching variable in
`InSpy.py`.

## Practical example

You want to know which job titles from your company show up on LinkedIn. This example uses the invented company
`Empresa de Ejemplo` with the domain `ejemplo.test`.

1. Prepare an isolated Python 2 environment so you do not touch the system.
2. Run the help to see the options: `python2 InSpy.py --help`.
3. Launch the search by company name and domain, with the email format your organization uses (for example,
   `first.last@ejemplo.test`).
4. Save the result to CSV or JSON, in your working folder.
5. Review which titles and departments appear. Trim what should not be public and adjust how staff present themselves
   on LinkedIn.

This example describes the steps; it does not include an output.

## Requirements and limitations

- Python 2 to run it, because the code does not work on Python 3.
- A Hunter.io API key (registration required) for the email part.
- The repository states that it is **deprecated** and no longer maintained.
- The search depends on what LinkedIn shows publicly at each moment. Results may be outdated or incomplete.
- Collecting people's profiles has legal and privacy implications depending on the country and the use. Use it only on
  your own organization or with written authorization.

## Common errors

- **`SyntaxError: Missing parentheses in call to 'print'`** → the code is Python 2. It does not start with Python 3.
- **`BeautifulSoup==3.2.1` does not install** → that version does not exist for Python 3. It is the same underlying cause.
- **No employees appear** → check the exact company name on LinkedIn, or the domain, and try the name as it appears on
  the company page.
- **No emails come out** → without a Hunter.io key, the email part does not work.

## Alternatives

To check which data about your organization appears in leaks, see Have I Been Pwned, which covers email addresses. If
what you need is the footprint of one username across several networks, WhatsMyName may be more useful than an
employee list.
