---
titulo: "IntelOwl"
descripcion: "Self-hosted, open-source platform that runs dozens of analyzers on domains, IPs, URLs, hashes and files and merges the results in one report."
actualizada: 2026-12-05
---

## What it is and what it's for

IntelOwl lets you **submit one indicator and get many analyses back at once**. You give it an observable (a domain, IP address, URL, hash or file), and it sends that value through a set of analyzers: DNS lookups, WHOIS, blocklists, reputation services, sandboxes and more. The results land in a single job report.

Where it helps:

- Triage of a domain or IP pulled from a phishing email.
- Scanning a suspicious file with several engines without uploading it by hand to each website.
- Automation: your own scripts can call its API (the interface programs use to talk to each other) and feed results into other tools.

The project started at the end of 2019. According to the [official repository](https://github.com/intelowlproject/IntelOwl), development has been **entirely in the hands of Certego**, an Italian security company, since version 6.8.0. The code is free software under the AGPL-3.0. You don't need an external account, although many analyzers need an API key for the service they query.

## Installation

The supported way to run IntelOwl is **Docker with Docker Compose**. The platform is made of several parts (web app, database, task queues), and Compose starts them together. You need a Linux host (Debian-based distributions are supported, Windows is not), `docker` 19.03+, Docker Compose 2.3.4+ and `bash` newer than version 4.

A test install runs on 2 CPUs, 4 GB of RAM and 20 GB of disk. For heavy use, the docs suggest 8 CPUs, 16 GB and 80 GB.

The setup script writes the config files, then the start script brings up the production stack, and a final command creates your admin user. Once it is up, browse to `http://localhost/login`. To confirm the containers are running:

```bash
sudo docker ps --filter name=intelowl
```

Optional analyzers ship disabled. Turn them on and add their API keys in the plugin configuration pages of the web UI. Shut everything down with `./start prod down`.

## Practical example

You want a quick DNS check on `example.com` straight from the terminal, using the official Python client `pyintelowl` instead of the web UI.

```bash
pip install pyintelowl
pyintelowl config set -k YOUR_API_KEY -u "http://localhost:80"
pyintelowl analyse observable example.com -al Classic_DNS -t CLEAR -p
```

Indicative output (rebuilt from the client's source code, not from a real run; the job number is just an example):

```text
Requesting analysis..
    observable: example.com
    analyzers: ['Classic_DNS']
    connectors: none
    tags: []

Polling finished.
Execute pyintelowl jobs view 1 to view the result
```

Reading the result:

- **Every analysis becomes a numbered job.** Run `pyintelowl jobs view` with that number to see the full report, the same one the web UI shows.
- `-al` takes a comma-separated list of analyzers. Leave it out and every configured analyzer runs.
- `-t` sets the TLP level, a label that says how widely the data may be shared (CLEAR, GREEN, AMBER or RED).
- If the same analysis already exists, the client says so and stops. Add `--check force-new` to run it again.

Create your API token in the "API Access/Sessions" section of the web UI. Raw API calls send it in an `Authorization: Token` header.

## Requirements and limitations

- A Linux server with Docker and enough resources. This is not a quick laptop install.
- **Results are only as good as the analyzers you enable** and the API keys you hold. Many third-party services have free tiers with tight query limits.
- It handles technical indicators, not people. There is no profile or username search.
- Some analyzers send your data to outside services. Think twice before submitting anything confidential.
- Upgrades need care: read the release notes, since major versions can change the configuration.

## Common errors

- HTTP 500 errors in the UI right after the first start → Database migrations are still running. Wait a few minutes and reload.
- One analyzer keeps failing → It is usually missing its API key or is disabled. Check the plugin configuration.
- The setup script stops early → Check your `docker`, Compose and `bash` versions; older ones are not supported.
- The client returns authentication errors → The URL or token saved with `pyintelowl config set` is wrong. Set them again.

## Alternatives

IntelOwl is a good fit when you want one entry point for many analysis services and can look after a server. Cortex covers similar ground and makes more sense if your team already handles cases in TheHive. If you only check an indicator now and then, a public site such as VirusTotal answers in seconds with nothing to install, at the cost of sharing what you submit.
