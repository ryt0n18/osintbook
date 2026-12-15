---
titulo: "MISP"
descripcion: "Open-source platform to store and share threat indicators between security teams, with the PyMISP Python client for scripting."
actualizada: 2026-12-12
---

## What it is and what it's for

MISP (Malware Information Sharing Platform) is an open-source platform for **storing, organising and sharing indicators of compromise** (IOCs): IP addresses, domains, file hashes or URLs seen in an attack. Incident response teams, analysis centres and sector groups use it to pass information to each other.

Each case is an **event**, and each piece of data inside it is an **attribute** (an IP, a domain, a hash...). Events can carry tags from taxonomies such as MITRE ATT&CK and be exported to formats that firewalls and SIEM systems read.

In an investigation, it helps you organise what you have found about a campaign and compare it with what other organisations have shared. To use the full platform you need your own instance or access to a community's instance.

## Installation

MISP is a server. The most practical way to try it is with Docker, following the project's documentation. Deployment steps change between versions, so we do not copy them here: follow the official guide.

To write scripts against an instance, there is **PyMISP**, the official Python library. Install it with:

```bash
pip3 install pymisp
```

The repository itself recommends a virtual environment (`python3 -m venv`). We tested with Python 3.14 and PyMISP 3.0.0.

## Practical example

This example needs no server: it creates an event with fictitious data and prints its attributes, so you can see how the information is structured before sending it to a real instance.

```python
from pymisp import MISPEvent

evento = MISPEvent()
evento.info = "Example: test phishing email (fictitious data)"
evento.distribution = 0
evento.threat_level_id = 2
evento.analysis = 0

evento.add_attribute("domain", "ejemplo.test", comment="Example domain (RFC 6761)")
evento.add_attribute("ip-dst", "192.0.2.10", comment="IP reserved for documentation (RFC 5737)")
evento.add_attribute("url", "https://ejemplo.test/factura.html", comment="Fictitious URL")

print("attributes:", len(evento.attributes))
for atributo in evento.attributes:
    print(f"{atributo.type:10} {atributo.value:32} to_ids={atributo.to_ids}")
```

Test output:

```text
attributes: 3
domain     ejemplo.test                     to_ids=True
ip-dst     192.0.2.10                       to_ids=True
url        https://ejemplo.test/factura.html to_ids=True
```

To send the event to a server, `PyMISP` needs the instance URL and an API key that you generate in your user profile. We have not run that step, because we have no instance.

## Requirements and limitations

- A MISP server needs a Linux machine with enough resources, and its installation takes time. For a quick test, PyMISP is enough.
- PyMISP needs Python. Its README lists 3.10 as the reference version; our test used 3.14.
- The API key gives access to everything your user can see. Do not paste it into scripts you share.
- Who sees each event is set in the instance itself, through its distribution rules.

## Common errors

- **`error: externally-managed-environment` when running `pip3`** → recent Linux distributions block global Python installs. Use a virtual environment.
- **`ModuleNotFoundError: No module named 'pymisp'`** → the script runs with a different Python. Check with `python3 -c "import pymisp"` inside the same environment.
- **Certificate error when connecting to the instance** → the server uses a certificate your machine does not trust. On your own test server, install the certificate; do not turn off verification for someone else's server.
- **Authentication error with the key** → the key is wrong or expired. Generate a new one from your profile.

## Alternatives

If you only need to look up single IOCs, a service such as VirusTotal or Pulsedive answers the question without setting anything up. MISP is worth it when you want to keep history, link events together and share them with other organisations under your own rules. To automate analysis around a case, Cortex and IntelOwl fit well alongside it.
