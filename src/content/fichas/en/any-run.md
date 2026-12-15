---
titulo: "ANY.RUN"
descripcion: "Interactive online malware sandbox to watch a sample's behaviour: processes, network and files, with a limited free Community plan."
actualizada: 2026-12-12
---

## What it is and what it's for

ANY.RUN is an **interactive sandbox**: you upload a file or a URL, the service runs it inside a virtual machine and you
watch what it does in real time. You can operate the machine with the mouse and keyboard, and see the process tree,
the network traffic and the files the program creates or changes.

In an investigation it helps you understand what a suspicious file does (a document with macros, a doubtful installer,
a download link) without running it on your own computer. The result includes a verdict, threat tags and indicators
you can export.

It is a commercial service with a free **Community** plan. According to its plans page, that plan includes part of the
sandbox functions (the site puts it at 20 %). Paid plans are quoted through sales.

## Installation

There is nothing to install to use the website: go to [any.run](https://any.run), sign up for the Community plan and
start an analysis from the dashboard.

To automate it, there is an official Python SDK that uses your API key:

```bash
pip install anyrun-sdk
```

Use the key as it is, without a prefix, as the SDK documentation explains.

## Practical example

You want to analyse an antivirus test file (the standard EICAR file, which is not malicious but is detected by security
tools as if it were). From the website:

1. Log in and create a new analysis.
2. Upload the file `eicar_test.com` and choose the virtual machine's operating system (for example, Windows).
3. Check the verdict shown at the top of the session.
4. Open the process tree to see which process the file started.
5. Export the report or the indicators if another tool needs them.

No output is shown here: the example describes the steps without a concrete result.

## Requirements and limitations

- You need an account to use the sandbox.
- The free plan limits virtual machine time, file size and features. The figures change over time, so check the plans
  page before planning a long analysis.
- Mind privacy. Depending on the analysis mode you pick, the result can end up visible in the public report database.
  Do not upload documents with real data about people or organisations.
- Running malware always carries risk. Use the service instead of your own machine, not alongside it.

## Common errors

- **The file is not analysed or reports a size error** → the free plan limits file size. Compress the file or use a paid
  plan.
- **The SDK key does not work** → use the key without a prefix, exactly as it appears in your account.
- **Unsure whether the analysis is public** → check the privacy mode before submitting the file, not after.

## Alternatives

**Hybrid Analysis** offers a free community sandbox that works in a similar way, with fewer interactive features. To
check a hash without running anything, **VirusTotal** is usually the first step.
