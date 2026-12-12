---
titulo: "Maltego"
descripcion: "Desktop link-analysis app that turns OSINT lookups into graphs connecting domains, people and companies. Includes a limited free plan."
actualizada: 2026-12-05
---

## What it is and what it's for

Maltego is a desktop application for **link analysis**: it maps how pieces of information connect. You start from an entity, such as a domain, email address, person or company, and run transforms. A transform is a small automated query that fetches related data and drops it onto the graph as new nodes.

What investigators use it for:

- Mapping the public infrastructure behind a domain.
- Pulling results from different sources into one picture to spot shared links.
- Showing findings visually in a report or briefing.

It is a **commercial, closed-source product**. The client is now called Maltego Graph (Desktop), and connectors to data sources are added through the Maltego Data Hub. You need a free Maltego ID account even on the no-cost plan.

## Installation

Get the installer from the [official downloads page](https://www.maltego.com/downloads/). There are builds for Windows (`.exe`, with or without a bundled Java runtime), macOS (`.dmg`) and Linux (`.deb`, `.rpm` or `.zip`). On Linux, the docs have you install the downloaded package with `apt` on Debian or Ubuntu, or with `dnf` on Fedora, pointing it at the file you saved.

Maltego runs on **Java**. Windows installers can bundle it, but on Linux and macOS you need a supported version yourself (8, 11, 17 or 21, according to the official FAQ). Plan for at least 8 GB of RAM; 16 GB is recommended.

On first launch you sign in with your Maltego ID and pick a plan. The free Basic plan (formerly Community Edition) includes **200 credits** for paid transforms. Sign up with a government or organization email and you may qualify for Basic+, which has 1,000 credits. Paid plans run to several thousand euros a year.

To confirm it works, create a new graph with the "+" button and drag any entity from the palette onto it. If right-clicking it opens a list of transforms, you're set.

## Practical example

You want to see which public data Maltego links to the domain `example.com`, starting from an empty graph.

```text
1. Click "+" to create a new graph.
2. In the entity palette, find "Domain" and drag it onto the graph.
3. Change the entity's value to example.com.
4. Right-click the entity to open the transforms that apply to a domain.
5. Pick a transform and wait for it to finish.
```

Summarized result (what you see on screen, not text output):

```text
[Domain] example.com
   ├── new node 1 (returned by the transform)
   ├── new node 2
   └── …
Output panel: transform finished, N entities returned
```

How to read it:

- **Each link shows where a piece of data came from**: which transform found it, starting from which entity. Select a node to see its properties in the side panel.
- On the free plan a transform returns at most 24 results, so a short list does not mean there is nothing else.
- The transforms on offer depend on the entity type and on the connectors you installed from the Data Hub.
- Right-click the new nodes to keep expanding the graph one step at a time.

## Requirements and limitations

- Windows, macOS or Linux with a supported Java version and 8 GB of RAM or more.
- An account (Maltego ID) is required, even for the free plan.
- **The free plan is tight**: 200 credits, 24 results per transform and 10,000 entities per graph.
- Many Data Hub sources come from third parties and need their own subscription or API key.
- The graph is only as accurate as those sources. Results can be outdated, and some links may be coincidental, so verify before drawing conclusions.
- It is closed source, so you cannot inspect what it does with your queries.

## Common errors

- Slow performance or crashes on large graphs → Give it more memory with the "Maltego Memory Config" utility (`maltego_memory_config` on Linux).
- It won't start on Linux or macOS → No supported Java version is installed, or the wrong one is selected. Fix the Java setting in that same utility.
- An API key prompt appears after activating your plan → The official knowledge base has an article for this exact prompt. It is usually tied to a specific Data Hub connector.
- The right-click menu shows no transforms → The matching connector is not installed, or the entity is the wrong type.

## Alternatives

Maltego is worth it when you need to see and present relationships across a lot of data and can accept the free plan's limits or pay for a license. If you want free software and don't mind the terminal, SpiderFoot automates similar lookups with no credit system. For purely technical indicators (IPs, domains, files) on infrastructure you control, IntelOwl or Cortex are a better match.
