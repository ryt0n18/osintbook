---
titulo: "Masscan"
descripcion: "Port scanner for huge IP ranges: finds which ports answer in minutes. Use it only on networks you own or have written permission to test."
actualizada: 2026-12-12
---

## What it is and what it's for

Masscan is a **port scanner** built for very large ranges of IP addresses. It sends TCP packets to many machines
at once and records which ports reply. It does not log in to services or identify the software behind them: it only
tells you whether a port answers.

It works much like Nmap, the best-known scanner. The difference is the focus: Nmap gives detailed results for a
few machines, while Masscan is for wide sweeps. In an investigation or a self-audit it helps you:

- Check which ports stay open across a **range you own** (your network, your servers, your hosting provider).
- Confirm that a firewall change closed what it was meant to close.
- Build an inventory of what your organisation exposes to the internet.

Scanning networks you do not control without permission can have legal consequences. Use Masscan only on systems
you own or with written authorisation.

## Installation

There is no installer. The official documentation says to build it from source. On Linux and macOS you need `make`
and a C compiler (gcc or clang). The commands below come from the project's README:

```bash
git clone https://github.com/robertdavidgraham/masscan
cd masscan
make
make install
```

`make` produces the binary in `bin/masscan`. `make install` copies it into the system; if it fails because of
permissions, run it with administrator privileges. To check the build:

```bash
masscan --help
```

## Practical example

Say you want to confirm that the test server of `ejemplo.test` only has ports 80 and 443 open. In the documentation,
`192.0.2.0/24` is a range reserved for examples (RFC 5737), so we use it here. First, the `--echo` option prints the
configuration Masscan would use **without sending any packets**:

```bash
masscan --echo -p80,443 192.0.2.0/24
```

Abridged output from our test (Masscan built on Ubuntu with gcc 15 and make):

```
rate = 100
ports = 80,443
range = 192.0.2.0/24
```

The `rate` line is the sending speed, in packets per second. For a real scan of a range you own, start slow and raise
the speed gradually:

```bash
sudo masscan -p80,443 YOUR_OWN_IP_OR_RANGE --rate 100
```

To reuse a setup, save it with `masscan --echo ... > my-scan.conf` and run it later with `masscan -c my-scan.conf`.

## Requirements and limitations

- You need a C compiler and `make` to install it. The README's examples run with administrator privileges.
- It is designed for wide sweeps. For a detailed look at one machine, use Nmap.
- It has its **own TCP/IP stack**, separate from the operating system. The README warns that anything beyond a
  simple port scan can conflict with the local system. To avoid that, set a different source address
  (`--source-ip`) or source port (`--source-port`) and block that port in the firewall.
- A fast scan is visible on the network. Warn the person responsible before scanning a range you do not manage.

## Common errors

- **`make` fails with compile errors or cannot find `gcc`** → install `make` and a C compiler (`gcc` or `clang`),
  as the README requires.
- **Banners (the software name grabbed after connecting) do not show up** → the operating system resets the
  connection before Masscan finishes. Use `--source-ip` or `--source-port` and block that port, as the README explains.
- **The scan is slower than expected or floods the network** → lower the `--rate` value.
- **`make install` fails** → it is a permissions problem: run it with administrator privileges.

## Alternatives

Choose Nmap when you want detail on each machine, such as the version of the software that answers. Masscan stands
out on large ranges. If you only want to see what others have already found on an infrastructure, a search engine
such as Shodan gives you that without you running any scan.
