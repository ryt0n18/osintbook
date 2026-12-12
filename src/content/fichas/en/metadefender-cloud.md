---
titulo: "MetaDefender Cloud"
descripcion: "OPSWAT service that looks up file hashes and scans files with several antivirus engines. How to use its API and the free-tier limits."
actualizada: 2026-12-12
---

## What it is and what it's for

MetaDefender Cloud is an OPSWAT service that runs a file through several antivirus engines and returns each engine's result. To check whether a file is already known, you do not need to upload it: its **hash**, the fingerprint that identifies its content (SHA-256, for example), is enough. If the hash has earlier reports, the service returns them.

This helps you check a suspicious attachment before opening it, or find out whether a file that appears in an investigation has already been analysed by others.

## Installation

There is no software to install. To use the API you need a free OPSWAT account: the onboarding guide says the key is shown on the account information page. You then send the `apikey` header with each request.

Without a key, the API answers unauthorised. We checked this with the EICAR hash, a standard test file that antivirus products detect on purpose and that is harmless:

```bash
curl -s "https://api.metadefender.com/v4/hash/275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f"
```

Output without a key (HTTP 401):

```json
{"error":{"code":401000,"messages":["Unauthorized"]}}
```

## Practical example

With your key, the same request returns the results per engine for that hash. We could not run it with a real key here, so we do not show that output.

```bash
curl -s -H "apikey: YOUR_KEY" \
  "https://api.metadefender.com/v4/hash/275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f"
```

Steps for an attachment that arrives by email:

1. Compute its SHA-256 on your own machine (`sha256sum file` on Linux, `Get-FileHash` in PowerShell).
2. Look up the hash with the API.
3. If there is a report, check how many engines flag it and when it was analysed.
4. If there is none, that does not mean the file is clean: only that the service does not know it.

Computing the hash locally avoids sending the file to a third party. Upload a file only if it contains no personal or confidential data.

## Requirements and limitations

- A free account and API key. According to OPSWAT's documentation, the free key is meant for testing and personal use; production use requires a commercial licence.
- The free key has a daily call limit. The documentation explains how lookups without a result count against it, at a higher cost. The figures change, so check your account.
- The version 5 threat intelligence endpoints require a commercial licence.
- Uploading a file to an external service exposes it to that third party. Be careful with client documents or real people's data.

## Common errors

- **`401 Unauthorized`** → the `apikey` header is missing or the key is wrong. Check that you copied the whole key.
- **Call limit reached** → you have used up the daily quota. Wait until the next day or review your plan.
- **Hash with no results** → the service has no reports for that hash. It is not a guarantee that the file is clean.
- **Hash rejected** → the format does not match the algorithm. A SHA-256 has 64 hexadecimal characters.

## Alternatives

VirusTotal is the best-known option for comparing many engines, and it has broad documentation. For files you cannot share with any external service, the safest choice is analysis in an isolated environment on your own machine.
