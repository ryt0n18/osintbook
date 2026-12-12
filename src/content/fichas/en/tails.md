---
titulo: "Tails"
descripcion: "Operating system that boots from a USB stick, routes all traffic through Tor and leaves no trace on the computer by default. For more private browsing."
actualizada: 2026-12-12
---

## What it is and what it's for

Tails is a complete operating system that runs from a USB stick without touching the computer's disk. All its traffic
goes through the Tor network, and by default it stores nothing on the machine: when you shut it down, the session is gone.

In an investigation it lets you work in a clean environment, isolated from your everyday system, especially when the home
or work computer is not trusted or is monitored. Tails does not make you invisible to someone who logs in with you or
identifies you on a page. It protects the connection and the trace the computer would leave.

Tails is free software. The current version is 7.19, published on 8 December 2026.

## Installation

Tails is installed by writing its image to a USB stick from another system. The official documentation has a guide for each one:

- **Windows**: the installation guide for Windows on tails.net.
- **macOS**: the installation guide on tails.net, macOS tab.
- **Linux**: the installation guide for Linux on tails.net, including a command-line option for Debian and Ubuntu.

Writing the stick erases everything on it, so use an empty stick or one you can afford to lose. Then boot the computer
from that stick. The boot menu is reached through your BIOS or UEFI settings.

## Practical example

We want to confirm that a Tails session goes through Tor before running a test search:

1. Boot Tails from the stick and wait for the start screen.
2. Open **Tor Connection**. When it finishes connecting, Tails reports that you are connected to the Tor network.
3. Open the Tails browser and go to `check.torproject.org`. The page should say you are using Tor.
4. Run the test search with a fictional term, then shut Tails down.

If you want to keep something between sessions, Tails offers encrypted persistent storage. Check first what you save.

## Requirements and limitations

- You need a USB stick of suitable size and a computer that can boot from USB. The official site lists the requirements.
- Tails does not run on phones or tablets, whose hardware is very different from computers'.
- It is slower than a normal system, because everything goes through Tor.
- What you do inside Tails can still identify you if you log in to a personal account or download documents that identify you.
- Some websites block Tor users or ask them to complete extra checks.

## Common errors

- **The computer does not boot from the stick** → change the boot order in BIOS or UEFI, or disable Secure Boot if the guide says so.
- **Tails does not connect to Tor** → check the network. On networks that block Tor, the official documentation explains how to use bridges.
- **Data disappears after shutdown** → this is the default behaviour. To keep something, use Tails' encrypted persistent storage.

## Alternatives

Tor Browser is the option when you only need to browse through Tor without changing operating system. Tails is better
when you also want the computer to keep no trace of your session.
