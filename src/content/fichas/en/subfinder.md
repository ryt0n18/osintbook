---
titulo: "Subfinder"
descripcion: "Finds subdomains of a domain by querying public sources, without sending traffic to its servers. Open-source command-line tool from ProjectDiscovery."
actualizada: 2026-12-12
---

## What it is and what it is for

Subfinder is a terminal tool that looks for **subdomains** of a domain: names such as `mail.example.test` or `intranet.example.test` that hang off `example.test`. It works **passively**. It asks third-party databases and services that already hold this data (issued certificates, DNS history, search indexes) and does not send requests to the organization's own servers.

In an investigation it helps you map an organization's **attack surface**: how many names it uses, which services it publishes and where new ones may be appearing. It is the step before checking which of those names actually respond, with tools such as Nmap or Shodan.

It is a ProjectDiscovery project under the MIT license. It ships as a binary and can be installed with the Go toolchain.

## Installation

The repository says you need **Go 1.26** to install it with this command:

```bash
go install -v github.com/projectdiscovery/subfinder/v2/cmd/subfinder@latest
```

The executables end up in the `bin` folder of your Go setup (the one `go env GOPATH` shows). If you do not want to install Go, the releases page of the repository has precompiled binaries.

Some sources need an API key. It is optional, but without keys fewer sources are queried and fewer names turn up. Keys are stored in the configuration file the tool creates on first run, under `~/.config/subfinder`.

## Practical example

We want the subdomains of `example.com`, a domain reserved for documentation. With `-silent` only the names are printed, and `-o` writes them to a file:

```bash
subfinder -d example.com -silent -o subdomains.txt
wc -l subdomains.txt
```

Result of our test (version 2.17.0, Linux, no API keys):

```
25524 subdomains.txt
vds5400.example.com
alexpigs312.example.com
jxiang866243.example.com
```

The count teaches the main lesson: passive sources return what they **have seen**, not what exists today. These names sit under a domain that nobody we know administers, so the tool cannot tell real names from leftovers. Before trusting a subdomain, check that it resolves and that it belongs to the organization, for example with DNS lookups and the certificates shown by crt.sh.

## Requirements and limitations

- Installing with `go install` needs Go 1.26. Otherwise, use a binary from the releases page.
- Without API keys some sources return nothing. You can list the sources with `subfinder -ls`.
- The result is **passive**: a name showing up does not mean the server exists or answers.
- Results can include old or unrelated names, so verify them before use.

## Common errors

- **`go: command not found` or a Go version error** → install Go 1.26, or use the release binary.
- **`subfinder: command not found`** → Go's `bin` folder is not in your `PATH`. Add it to your terminal profile.
- **Very few results** → check the API key configuration in `~/.config/subfinder`; without keys, many sources do not respond.

## Alternatives

Amass also does passive enumeration, and it has an active mode that does touch the target. If you only want the passive part, Subfinder is lighter. To see which certificates have been issued for a domain, crt.sh is a useful complementary source.
