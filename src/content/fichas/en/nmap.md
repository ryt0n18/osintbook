---
titulo: "Nmap"
descripcion: "Open-source network scanner: finds active hosts and which ports and services answer on them. Use it to inventory your own network."
actualizada: 2026-12-12
---

## What it is and what it is for

Nmap (short for *Network Mapper*) is a network scanner. You point it at an IP address or a range and it reports which hosts are up, which **ports** are open (each port is a door programs use to accept connections) and, with version detection, which program and version answers on each one.

In an investigation it helps you check **what a host or network exposes**, for example to review your own infrastructure. Unlike Shodan, it does not query a third-party index: it asks the hosts directly, so the results reflect the moment of the scan.

It is open source, under its own license called NPSL (Nmap Public Source License).

## Installation

Nmap is distributed from the official download page with a package for each system:

- **Windows**: `.exe` installer from nmap.org/download.html.
- **macOS**: `.dmg` installer from the same page.
- **Linux**: RPM packages for Red Hat-based distributions. For other distributions, use your distribution's package or build from source, following the official Nmap book.

The latest official stable release is 7.993. This article's test used 7.98, which was already installed on the test machine:

```bash
nmap --version
```

## Practical example

We want to know which services answer on the machine itself, without touching any other network. We scan `127.0.0.1` (the local machine) on three common ports: SSH (22), web (80) and encrypted web (443).

```bash
nmap -sT -p 22,80,443 127.0.0.1
```

Result of our test (Nmap 7.98, Linux):

```
PORT    STATE  SERVICE
22/tcp  closed ssh
80/tcp  closed http
443/tcp closed https
```

`closed` means the machine answers, but no program is listening on that port. If a web server were running, it would show as `open`. To find out which program serves an open port, add `-sV`:

```bash
nmap -sV -p 22 127.0.0.1
```

`-sT` performs a full TCP connect scan, which needs no special privileges. SYN scans (`-sS`), which are quieter, require administrator rights.

## Requirements and limitations

- Scan only networks and hosts you own or have written permission to scan. Scanning other people's systems can be a crime in many countries and often triggers alerts on the other side.
- A fast scan can miss ports. `-p-` checks all 65,535 ports, but takes much longer.
- A firewall can make a port show as `filtered`: you cannot tell whether it is closed or something blocks it.
- If the host does not answer the initial discovery probes, Nmap may mark it as down. The `-Pn` option skips that step and treats all hosts as up.

## Common errors

- **`Host seems down`** → the host did not answer discovery. Try `-Pn`, and check that the machine is on and reachable.
- **All ports show as `filtered`** → usually a firewall between you and the host. It is not an Nmap bug.
- **`You requested a scan type which requires root privileges`** → the SYN scan (`-sS`) needs administrator rights. `-sT` does not.

## Alternatives

Shodan and Censys offer scan data that they collected from the internet, so you do not have to scan yourself. They are useful for looking at hosts you do not control, within their terms of use. For your own network, Nmap remains the direct option.
