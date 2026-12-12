---
titulo: "Hudson Rock"
descripcion: "Free tools from a cyber-intelligence company to check whether your email, username or domain shows up in computers infected by infostealers."
actualizada: 2026-12-12
---

## What it is and what it's for

Hudson Rock is a cyber-intelligence company that works with data from computers infected by **infostealers**: malware that steals passwords, session cookies and other data saved in the browser. Its free tools page offers, among others:

- A search by **email or username**, to see whether it appears in an infection.
- A search by **domain**, to see whether employees or customers of your organisation are affected.
- A search by **Android app** (using the Google Play package name), to see whether users of that app have compromised credentials.

It works like Have I Been Pwned, but for device infections instead of service breaches. Use it on your own emails and your organisation's domain: if you get a hit, the next step is to clean the device and change credentials.

## Installation

There's nothing to install: it's a website. Go to the [free tools page](https://www.hudsonrock.com/threat-intelligence-cybercrime-tools), pick the search and enter your data. For larger-scale use there is a paid API with a key, documented at `docs.hudsonrock.com`.

## Practical example

Scenario: you want to know whether your email appears on an infected computer. The searches reject reserved addresses and domains (such as `example.com`), so no output is shown here; these are the steps.

1. Open the email search and type **your own** address.
2. A result means a computer with your account saved was infected at some point.
3. Scan your devices with antivirus (or reinstall the one you doubt) **before** changing anything: if it's still infected, the malware will see the new password.
4. Sign out of that account everywhere, change the passwords from a clean device and turn on two-step verification.
5. If you manage a domain, repeat the search with it and hand the list of affected accounts to your security team.

## Requirements and limitations

- The free part is limited; full detail and the API are paid.
- "Not found" doesn't guarantee you're clean: it only covers the infections Hudson Rock has.
- Search only your own emails and domains you manage.
- Its site uses anti-bot protection and may block VPNs or automated access.

## Common errors

- **The page blocks you or asks for an anti-bot check** → turn off the VPN or ad blocker and reload.
- **Your email shows up and you don't know what to do** → start by cleaning the device, then change the passwords.
- **The search rejects a domain** → reserved domains (`example.com`) aren't accepted; use a real domain you manage.

## Alternatives

Have I Been Pwned warns about service breaches and is the first place to look; Hudson Rock completes the picture with device infections. To analyse a file you suspect is an infostealer, use VirusTotal.
