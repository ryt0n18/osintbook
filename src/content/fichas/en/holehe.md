---
titulo: "Holehe"
descripcion: "Command-line tool that checks over 120 websites to see whether an email address has an account. Use it to find where your own address is registered."
actualizada: 2026-12-12
---

## What it is and what it's for

Holehe is a Python command-line tool that checks whether an email address is registered on more than a hundred websites (social networks, shops, music services…). To find out it uses each site's "forgot my password" or sign-up screen: from the way the site answers, it works out whether an account already exists for that address.

According to its README, some sites also return a masked recovery email or phone number (`ex****e@gmail.com`).

The useful angle for you is **defensive**: run your own addresses and list where you're signed up. That list helps you close forgotten accounts, change reused passwords and shrink what an attacker could exploit. If something shows up that you don't recognise, someone may have created an account with your address.

## Installation

It installs with `pip` (command above, from its README). There is also a Docker route: clone the repository and build the image. It needs Python 3.

Then run it with the address as an argument:

```bash
holehe your_address@example.com
```

## Practical example

Scenario: find out where your address is registered. Tested with version 1.61 on Linux (Python 3.14, virtual environment). With a documentation address, showing only the sites where an account exists:

```bash
holehe --only-used --no-color --no-clear osintbook_demo@example.com
```

Result (trimmed):

```text
********************************
   osintbook_demo@example.com
********************************

[+] Email used, [-] Email not used, [x] Rate limit
121 websites checked in 5.94 seconds
```

No `[+]` line came out: that sample address has no account on any of the 121 sites. With your real address you'll see a `[+]` line for each site that does have an account: that's your list of accounts to review or close. The warning `Some characters could not be decoded` may appear; it doesn't stop the result.

Other useful options: `-NP` skips the password-recovery checks, `-C` saves a CSV and `-T` changes the maximum wait time.

## Requirements and limitations

- It needs Python 3 and internet access; no account or key.
- The project is **unmaintained**: the latest change in the repository is from September 2024. Some sites change their forms, so a module can give false negatives.
- A negative result doesn't prove you have no account; a positive one can be wrong if the site changed its response.
- If you run many queries in a row, sites throttle you (`[x] Rate limit`).
- Use it only on your own addresses. Checking other people's addresses is a way of tracking them.
- It sends real sign-up or recovery requests to each site. The author claims it doesn't alert the address owner, but don't take that for granted.

## Common errors

- **`error: externally-managed-environment` when installing** → recent Linux distributions block system-wide Python packages. Use a virtual environment (`python3 -m venv`) or `pipx install holehe`.
- **Lots of `[x] Rate limit`** → too many queries from the same IP. Wait a while; the README suggests changing IP.
- **A site shows up with an account you don't remember** → check with that service's recovery feature and, if it isn't yours, change that address's password and turn on two-step verification.
- **Noisy screen output** → add `--no-color --no-clear` to get clean text.

## Alternatives

Epieos does a similar check in the browser, partly paid. GHunt goes deeper on a single Google account. To find out whether your address has appeared in a known breach, Have I Been Pwned answers a different question and pairs well with Holehe.
