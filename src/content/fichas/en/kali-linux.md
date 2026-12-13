---
titulo: "Kali Linux"
descripcion: "Debian-based Linux distribution with hundreds of security tools, for learning and practising on your own machines and labs only."
actualizada: 2026-12-12
---

## What it is and what it's for

Kali Linux is a free, open-source operating system based on Debian, built for security auditing and penetration testing.
It ships with several hundred tools for analysis, reconnaissance and forensics. Many of them are also used in OSINT, such
as those that enumerate domains or collect public information.

In an investigation it works as a ready-made workbench, kept apart from the computer you use every day. It is the usual
base for learning security in a lab. It is meant for systems you own or are explicitly authorised to test. Investigating
or attacking systems that are not yours without permission is illegal in many countries.

## Installation

Kali can be installed in several ways. The most practical options to start with are:

- **Docker container**, if you already run Docker. It is the quickest option and leaves your system untouched. The commands are below.
- **Virtual machine image** (VirtualBox or VMware) or **ISO installer** for a machine you own. Downloads and their SHA256
  checksums are on the official download page.
- **WSL** on Windows, from the Microsoft Store.

With Docker, pull the image and start a container:

```bash
docker pull docker.io/kalilinux/kali-rolling
docker run --tty --interactive kalilinux/kali-rolling
```

If Docker is not installed yet, the official documentation explains how to set it up on Kali (see this page's tutorials).

## Practical example

We want an environment with OSINT tools to practise with sample data, without installing anything on our main machine.

1. Pull the `kalilinux/kali-rolling` image and start the container with the command above.
2. Inside the container, run `apt update` before installing anything.
3. Practise with reserved domains such as `example.com` and documentation IP ranges such as `192.0.2.0/24`.
4. Leave the container with `exit`. Unless you save your changes, they are lost when it stops.

Do not run scanning tools against networks or domains that are not yours or a lab you are authorised to use.

## Requirements and limitations

- You need basic Linux and terminal skills. If you don't have them, start with a simpler tool.
- As a full distribution, it takes a lot of disk space and includes many tools that OSINT work does not need.
- In a Docker container, systemd services such as `systemctl` do not work.
- Kali is not a tool for hiding your identity. For that, see Tails.

## Common errors

- **`docker run` cannot find the image** → run `docker pull` first and check your connection.
- **`docker` is missing on Kali** → install the `docker.io` package, not the `docker` name, following the official guide.
- **A service does not start on the full distribution** → Kali disables network services by default. Enable only the ones you need.

## Alternatives

For OSINT and browsing, many tools work the same on your usual system without a dedicated distribution. If you need
privacy rather than analysis tools, Tails is a better fit.
