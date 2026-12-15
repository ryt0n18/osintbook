---
titulo: "CrowdSec"
descripcion: "Open-source engine that reads your server logs, detects hostile behaviour and can block it. A defensive tool to protect systems you run."
actualizada: 2026-12-15
---

## What it is and what it is for

CrowdSec is an open-source system for defending servers. Its engine, the Security Engine, reads system logs and
those of services such as SSH or a web server, and detects hostile patterns: repeated login attempts, scans of
paths or suspicious requests.

From a threat-intelligence point of view, it offers a shared list of IP addresses reported by other users. You
can check it or use it to block known addresses. It is a defensive tool that protects your own systems; it is
not for investigating people.

## Installation

On Linux, the project publishes packages for Debian, Ubuntu, RHEL and derivatives. Before installing you add the
package repository, a step the official documentation explains for each distribution. Then, on Debian or
Ubuntu:

```bash
sudo apt install crowdsec
```

The official Linux installation guide, with the repository and the steps for each distribution, is at
[docs.crowdsec.net](https://docs.crowdsec.net/u/getting_started/installation/linux). CrowdSec also has
installation paths for Windows, macOS, Docker and other platforms, documented on the same site.

To actually block traffic you also need a remediation component, called a bouncer, which applies the decisions
in the firewall. The `crowdsec-firewall-bouncer-iptables` package is the common choice on Debian and Ubuntu.

## Practical example

Imagine a server receiving SSH login attempts from `203.0.113.7`, an address reserved for documentation. After
several failures, the engine raises an alert and, if a bouncer is active, blocks that address for a period.

To see alerts and decisions you use the `cscli` command-line tool, which ships with the engine. Commands and
their output are in the official documentation, which changes between versions.

## Requirements and limitations

- Administrator rights on the server, and access to its logs.
- It needs configuration: without suitable scenarios and collections it detects little.
- It is meant to protect your own servers. Using it to attack or inspect other people's systems goes against
  its purpose and against OsintBook's ethics.
- The shared list depends on what users report, so false positives happen. Review decisions before you block
  something that is not a threat.

## Common errors

- **The package is not found.** The official CrowdSec repository is missing. Follow your distribution's guide.
- **The engine runs but blocks nothing.** Check that a bouncer is installed and registered.
- **A legitimate user gets blocked.** Review the decision with `cscli` and remove it if it is a false positive.

## Alternatives

If you only need a simple firewall rule for one service, fail2ban is a long-standing alternative with fewer
parts. CrowdSec adds the shared list and components for many services.
