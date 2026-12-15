---
titulo: "MITRE ATT&CK"
descripcion: "MITRE's public knowledge base of the tactics and techniques attackers use, and how to consult it during an investigation."
actualizada: 2026-12-12
---

## What it is and what it's for

ATT&CK is a public knowledge base, maintained by MITRE, that describes **how attackers behave**. It is organised into **tactics** (the goal: gaining initial access, maintaining presence, moving through a network...) and **techniques** (the specific method used to reach that goal). Each technique has an identifier such as `T1566`, and some have **sub-techniques**, such as `T1566.001`.

It is not a people or systems search engine. It is a shared vocabulary: if a report says "phishing with an attachment", ATT&CK lets you pin it down exactly and see which variants exist.

In threat intelligence it helps you order what you observe and compare campaigns. It also describes groups of attackers, but identifying a technique does not prove who is behind an incident. Attribution needs more evidence.

## Installation

The website needs no installation. Open it at `https://attack.mitre.org`.

To work with the data automatically, MITRE publishes the content in STIX (JSON) format in the `attack-stix-data` repository. To visualise coverage, the project offers **ATT&CK Navigator**, a web application that runs in the browser. We have not tested either route in this entry.

## Practical example

Suppose your team receives an email with a link to a fake invoice and you want to document the technique. Open `https://attack.mitre.org/techniques/T1566/`: the page describes phishing and lists its four sub-techniques.

You can check the list from a terminal:

```bash
curl -s "https://attack.mitre.org/techniques/T1566/" | grep -o 'T1566\.00[0-9]' | sort -u
```

Test output:

```text
T1566.001
T1566.002
T1566.003
T1566.004
```

Depending on the sub-technique, phishing can arrive as an attachment (`T1566.001`), a link (`T1566.002`), through a messaging service (`T1566.003`) or by voice (`T1566.004`). Write the identifier in your report so any reader knows exactly what you mean.

## Requirements and limitations

- You only need a browser. The site is in English.
- Techniques change between versions of the knowledge base. In a report, state the version you used.
- ATT&CK describes observed behaviour. It does not say whether a particular case belongs to a particular group.
- Automating it requires knowing how to work with JSON or STIX.

## Common errors

- **You cannot find a technique** → use the identifier in capitals and, for sub-techniques, with a dot: `T1566.001`, not `T1566-001`.
- **You confuse tactic and technique** → the tactic is the goal (for example, "initial access") and the technique is the method.
- **You cite a technique without a version** → the same technique can have a different name or description in a later version. Note the date and version you consulted.

## Alternatives

ATT&CK does not compete with search tools; it complements them. If you need to store events and tag them with techniques, MISP supports ATT&CK galaxies and taxonomies. If you want to visualise coverage or plan exercises, the ATT&CK Navigator application is the natural companion.
