---
titulo: "Hybrid Analysis"
descripcion: "Free community malware sandbox run by CrowdStrike: upload a file or URL and get a report on what it does when it runs."
actualizada: 2026-12-12
---

## What it is and what it's for

Hybrid Analysis is an online service for **analysing suspicious files and URLs** in a sandbox. You submit the sample, the
service runs it in a virtual machine and returns a report on its behaviour: processes it starts, network connections,
files it changes, recognised malware techniques and a verdict.

In an investigation it helps you understand a file someone sent you without running it on your own computer, or check
whether others have already analysed the same file by its hash. CrowdStrike runs the service and also sells the paid
sandbox it is based on (Falcon Sandbox); the community version offers a subset of its features.

It also has an API to submit files and retrieve results from your own programs.

## Installation

There is nothing to install. Go to [hybrid-analysis.com](https://hybrid-analysis.com), search for a hash or upload a
file from the analysis form. To automate it, call the API with your key, following its documentation.

## Practical example

You receive an antivirus test file, the standard EICAR file, and want to see what a sandbox reports about it without
running it on your computer. These are the steps:

1. Compute the file's SHA-256 hash so you can search for it without uploading it: `sha256sum eicar_test.com`.
2. Search for that hash in the service's search box. If someone analysed it before, you will see the existing report.
3. If it does not appear, upload the file from the form and choose the analysis environment.
4. Review the verdict, the threat tags and the list of processes and connections in the report.
5. Before submitting any real sample, check its hash in **VirusTotal** first: often that is enough.

No output is shown here: the example describes the steps without a concrete result.

## Requirements and limitations

- The community version is free but has a monthly upload limit. CrowdStrike's commercial page mentions 30 per month;
  check the site before relying on that figure.
- Not every file format is analysed. If yours is not supported, no analysis will come back.
- What you upload may be visible to the community. Do not upload documents with real data about people or organisations.
- A sandbox does not replace an isolated analysis environment: malware can detect a virtual machine and hide its real
  behaviour.

## Common errors

- **The analysis never produces a report** → the file format may not be supported. Try the original file, without
  compressing it or changing its extension.
- **The upload quota is used up** → wait for the next month, or look up the file's hash to see whether it was already
  analysed.
- **The verdict is "no threat" but the file still looks doubtful** → a sandbox does not see everything a program does in
  your environment. Cross-check with another source and with the file's metadata.

## Alternatives

**ANY.RUN** offers an interactive sandbox: you can operate the virtual machine while the file runs, which Hybrid Analysis
does not allow. To check a hash against dozens of antivirus engines without uploading anything, start with **VirusTotal**.
