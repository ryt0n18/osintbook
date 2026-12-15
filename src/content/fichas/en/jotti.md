---
titulo: "Jotti's malware scan"
descripcion: "Free browser scanner: checks a file with several antivirus engines or looks up an already analyzed hash. Think first about what you upload."
actualizada: 2026-12-12
---

## What it is and what it is for

Jotti's malware scan is a free web service that runs a **file** through several antivirus engines at once and shows which ones flag it as malicious. It can also search for a **hash** (a file's fingerprint) that was analyzed before, without uploading anything.

In an investigation it serves as a quick check: whether other people have already analyzed a suspicious file, or whether a second opinion from several engines matches your own. It does not replace an antivirus on your machine.

It is a private service run by its author for many years. It is not licensed as free software.

## Installation

There is nothing to install. Use it in the browser at `virusscan.jotti.org`. For hash searches, go to the "Search hash" section of the site.

## Practical example

We want to know whether a file has already been analyzed, without uploading it. We compute its SHA-256 hash and search for it. For the test we use the **EICAR** string, a standard text that antivirus products flag on purpose and that is not malicious:

```bash
sha256sum eicar.txt
# 275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f  eicar.txt
```

Then, in "Search hash", we paste that value. The site shows the report of an analysis that already existed:

```
Status: Scan finished. 14/14 scanners reported malware.
EICAR Test-NOT virus!!!
EICAR-Test-File (not a virus)
Eicar-Test-Signature
EICAR_Test_File
```

Someone else generated that report by uploading the file. We uploaded nothing: we only looked up the hash. If the hash had no previous analysis, the site would show no report, and the only way to get one would be to upload the file.

## Requirements and limitations

- **What you upload is stored and shared with antivirus companies.** According to its privacy policy, submitted files are kept and shared with anti-malware vendors to improve their detections, and analysts can read them. Do not use it for personal documents, third-party data or anything you would not want others to read.
- Each submission accepts up to **five files**, each up to **250 MB**, according to the upload form itself.
- It scans files only, not URLs.
- A clean result does not guarantee that a file is safe, and detections do not by themselves prove that it is malicious.
- It does not help clean an infected machine.

## Common errors

- **"Search hash" returns no report** → nobody has analyzed that file before. You can upload it, but weigh the privacy points above first.
- **Your local antivirus gives a different result** → engines update at different times and can disagree on false positives. Compare the dates of the reports.
- **You look for a file you uploaded and cannot find it** → the site does not return copies of submitted files, and its policy does not allow retrieving them.

## Alternatives

VirusTotal is the best-known alternative: it also analyzes files and searches hashes, with more engines and an API. Before uploading anything to a service like this, read its terms and privacy policy carefully, because almost all of them share files with the security industry.
