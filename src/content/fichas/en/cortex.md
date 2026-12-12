---
titulo: "Cortex"
descripcion: "Open-source analysis engine for security teams: run IPs, domains, hashes and files through hundreds of analyzers via a REST API."
actualizada: 2026-12-05
---

## What it is and what it's for

Cortex is a server that **runs analyzers against observables** (an IP address, domain, URL, hash or file) and returns the findings as JSON. Each analyzer talks to one source, such as a reputation service, WHOIS, a blocklist or an antivirus engine.

Common uses:

- Enriching incident indicators automatically, for example every IP address found in a web server log.
- Running the same lookups from scripts or other tools through its REST API, the web interface programs use to exchange data.
- Backing TheHive, the case management platform from the same team, which calls Cortex to analyze the observables in each case.

Cortex dates back to 2017 and is now maintained by **StrangeBee**, the company founded by the people behind TheHive. The source code lives in the [official repository](https://github.com/TheHive-Project/Cortex) under the AGPL-3.0, and it is free to use. No outside account is needed, though most analyzers require an API key for the service they query.

## Installation

You have two routes. On Debian or Ubuntu you can install the official `.deb` package, but first you need **Java 11** (the guide uses Amazon Corretto) and **Elasticsearch 8.x**, which is where Cortex stores its jobs. The package command contains the version number, so it goes stale with every release. Check the official guide for the current file name before you run it.

The quicker route for testing is Docker Compose with the files StrangeBee publishes, which starts Cortex and Elasticsearch together. Either way, Cortex runs its analyzers as Docker containers, so the service must be able to reach the Docker socket.

For production, the guide recommends **16 GB of RAM and 8 vCPUs**. Once it is running, open `http://localhost:9001` and work through the first-start steps:

1. Click "Update Database" to create the database.
2. Create the super admin account.
3. Add an organization and an `orgAdmin` user for it.
4. Log in as that user and enable the analyzers you need.
5. Create a user with the `read, analyze` roles and generate an API key for it.

To check the containers on a Docker install:

```bash
docker compose ps
```

## Practical example

You want to analyze the domain `example.com` with whatever analyzers are enabled for domains, without touching the web UI. First list the analyzers that accept domains, then start one and wait for its report.

```bash
curl -H 'Authorization: Bearer API_KEY' 'http://localhost:9001/api/analyzer/type/domain'

curl -XPOST -H 'Authorization: Bearer API_KEY' -H 'Content-Type: application/json' \
  'http://localhost:9001/api/analyzer/ANALYZER_ID/run' \
  -d '{"data":"example.com","dataType":"domain","tlp":0}'

curl -H 'Authorization: Bearer API_KEY' 'http://localhost:9001/api/job/JOB_ID/waitreport?atMost=1minute'
```

Indicative output of the last call (structure from the official docs example, values cut; not from a real run):

```text
{
  "id": "JOB_ID",
  "analyzerName": "…",
  "dataType": "domain",
  "data": "example.com",
  "status": "Success",
  "report": {
    "summary": {
      "taxonomies": [
        { "level": "info", "namespace": "…", "predicate": "…", "value": "…" }
      ]
    },
    "full": { … },
    "success": true
  }
}
```

Reading the result:

- `status` shows where the job is: Waiting, InProgress, Success, Failure or Deleted.
- **`summary.taxonomies` is the short verdict.** Each entry carries a level (info, safe, suspicious or malicious), and it is what TheHive displays. The full analyzer output sits under `full`.
- Recent results are cached. Append `?force=1` to the `run` URL to force a fresh analysis.
- `atMost` sets how long the call waits for the report, using values such as `30second` or `1minute`.

## Requirements and limitations

- A Linux server with Java, Elasticsearch and Docker. It is infrastructure, not a desktop app.
- **It has no data of its own.** Its value comes from the analyzers you enable and the API keys you supply, and many free tiers have strict quotas.
- The web UI is mainly for administration. Day-to-day work happens through the API or TheHive.
- Some analyzers send the observable to outside services, which matters for confidential cases.
- It is built for technical indicators, not for researching people.

## Common errors

- The UI only shows an "Update Database" button on first launch → That is expected. Click it so Cortex creates its indexes in Elasticsearch.
- Analyzers fail as soon as they start → The service cannot use the Docker socket. Make sure the Cortex user is allowed to run Docker.
- API calls are rejected with a permissions error → The key belongs to a user without the `analyze` role. Use a key from a `read, analyze` user.
- An analysis returns stale data → That is the job cache. Add `?force=1` to run a new job.

## Alternatives

Choose Cortex if you already use TheHive or want an analysis engine you drive entirely through an API. IntelOwl covers much the same ground, with a richer web UI for manual analysis and a Docker-only installer. For an occasional one-off check, a public site like VirusTotal is faster, though you share the indicator with a third party.
