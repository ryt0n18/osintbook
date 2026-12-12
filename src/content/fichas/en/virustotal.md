---
titulo: "VirusTotal"
descripcion: "Check a file, link, domain or IP against dozens of antivirus engines and reputation services at once. Free on the web, nothing to install."
actualizada: 2026-12-12
---

## What it is and what it's for

VirusTotal is a web service that scans **files, URLs, domains and IP addresses** with dozens of antivirus engines
and reputation services at once, and shows you each one's verdict. It is owned by Google.

In an investigation it helps you:

- Check whether a suspicious file or link (from a phishing email, say) is already flagged as malicious.
- Look up a file by its **hash** (a unique fingerprint computed from its contents) without uploading it.
- Explore an indicator's **relations**: which domains a file contacts, which IPs a domain has used, which files were
  downloaded from a URL.
- Read community comments and votes about an indicator.

Besides the website, it has an API (the interface for programs) and an official open-source command-line tool,
`vt`.

## Installation

You don't need to install anything or sign up to run lookups: go to
[virustotal.com](https://www.virustotal.com) and choose file, URL or search.

A free account gives you an **API key** to automate lookups. With it you can use the `vt` command-line tool:
there are executables for Linux, macOS and Windows on the repository's releases page, plus Homebrew and winget
packages maintained by third parties (the commands are listed on this page). Then save your key with:

```bash
vt init
```

## Practical example

Before uploading anything, search by hash. That way you don't share the file, and there's often a report already.
We tried it with the **EICAR test file**, a harmless text string that every antivirus flags on purpose so you can
check it's working.

```bash
sha256sum eicar.com
```

```text
275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f  eicar.com
```

Paste that hash into the website's search box. What we saw:

```text
64 / 66   engines flag it as malicious
Size      68 B
Name      EICAR_Test.txt
Source    distributed by OffSec Services Limited (Kali Linux), per NSRL data
```

- `64 / 66` is how many engines flagged it out of those that scanned it.
- The **Details**, **Relations**, **Behavior** and **Community** tabs show the metadata, links to domains and IPs,
  sandbox behaviour and comments.
- With an API key, the same lookup from the terminal is `vt file 275a021b…`.

## Requirements and limitations

- **Whatever you upload stops being private.** VirusTotal shares samples with the security community, and paying
  customers can download them. Don't upload documents with personal or confidential data: search for their hash.
- The free API is limited to **4 requests per minute and 500 per day**, and can't be used in commercial products
  or workflows.
- Advanced searches and sample downloads are paid features.
- A clean result doesn't prove something is safe: it may be a new threat nobody detects yet.
- A handful of detections from lesser-known engines are often false positives. Look at who flags it, not just how
  many.

## Common errors

- **Searching a hash returns no report** (`NotFoundError` in the API) → nobody has uploaded that file. It doesn't mean it's safe; if it isn't
  confidential, you can upload it for analysis.
- **The API returns `429 QuotaExceededError`** → you've hit the per-minute, daily or monthly limit. The daily quota
  resets at 00:00 UTC. Wait, or spread your requests out.
- **macOS won't open `vt`** → the system quarantines the executable. Remove the flag with
  `xattr -d com.apple.quarantine` followed by the program's path, as the official repository explains.
- **A link comes back clean but still looks like phishing** → URL scans are cached; click **Reanalyze** to request
  a fresh one.

## Alternatives

VirusTotal is the first stop for checking a single indicator: quick, free and full of second opinions. If you need
to process many indicators on your own server without sharing them, look at platforms such as IntelOwl or Cortex,
which query several services from one place. To see how a particular website behaves, a URL scanner that records
screenshots and requests complements VirusTotal well.
