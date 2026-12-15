---
titulo: "Malpedia"
descripcion: "Reference library of malware families: alternative names, the groups that use them and published technical references. Run by Fraunhofer FKIE."
actualizada: 2026-12-12
---

## What it is and what it is for

Malpedia is a **reference library** on malware families. Each family has an entry with its official name, the names other antivirus vendors use for it (synonyms), the groups it is attributed to, a description and references: reports, articles and research papers.

In an investigation it helps you **identify** a malicious program you already have a name for, for example one that appears in an antivirus report or an incident log, and read the context of that family before deciding what to do. It does not run or analyze anything for you: it is a catalog of knowledge.

It is a free service run by Fraunhofer FKIE, a German applied research institute, and its stated goal is to help people identify malware quickly with useful context.

## Installation

There is nothing to install. You use it in the browser at malpedia.caad.fkie.fraunhofer.de. The general overview and recent families are visible without an account, and each family has its own page with the description and references.

Some parts, such as malware samples and non-public YARA rules, require an account. According to the site itself, those accounts are granted by invitation. This article does not create any account.

## Practical example

Suppose a report mentions `Lumma`, an information stealer, and you want to know what is documented about it:

1. Open the library and search for the term in the family search.
2. Open the family `win.lumma`. The entry shows it targets Windows (the `win.` prefix), its alternative names (for example LummaC2) and the groups attributed to it.
3. Check the references section to find the original reports and compare them with what the report you are reading says.

Checked during the test: the page `https://malpedia.caad.fkie.fraunhofer.de/details/win.lumma` responds and shows the family's description, synonyms, attributed group and references; one of those references is dated May 2026.

## Requirements and limitations

- Most of the public content is read-only, but some parts need an account, and those accounts are granted by invitation.
- It is a library of **attributions**. A family can have several attributed groups, and attributions can change over time, so read the original reference rather than relying on the summary alone.
- It does not replace technical analysis or an antivirus.

## Common errors

- **You cannot find a family under the name in your report** → search by synonyms and by the group name too. One program often has several names depending on the vendor.
- **Pages show nothing useful or ask you to sign in** → some sections require an account. Use the public part and the linked references.
- **Confusing a family with one of its variants** → Malpedia groups by family; specific variants are told apart by their hashes in the original reports.

## Alternatives

VirusTotal is the best-known alternative: you search a file or hash and it shows the detections of several antivirus engines, though it does not give family and group context in the same way. Jotti can also check a hash, without context. To check a specific file, start with those services; to understand a family, Malpedia is the reference.
