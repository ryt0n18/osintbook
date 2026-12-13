---
titulo: "PhoneInfoga"
descripcion: "Analyses a phone number: country, carrier, line type and search links. Useful for checking your own numbers before you rely on them or report them."
actualizada: 2026-12-12
---

## What it is and what it's for

PhoneInfoga is a command-line tool (it also ships as a Docker image and a small web client) that gathers public
information about an international phone number. It starts with a local analysis: it splits the number, works out the
country code and the formats. It can then query external services, but many of them need an API key, and it also
generates Google search links for you to open yourself.

In a legitimate investigation it helps you check whether a number is valid, which country it belongs to, or whether
it looks like a voice-over-internet (VoIP) line rather than a mobile one. It is also useful for documenting what
public traces exist about **your own** number, for example to see whether it appears in scam reports.

The same analysis that helps you review your own number can be pointed at someone else, so treat it with care. The
project states that it cannot track a phone or its owner in real time, cannot give a precise location, and does not
verify the data it returns.

## Installation

On macOS, with Homebrew:

```bash
brew install phoneinfoga
```

With Docker, using the official image:

```bash
docker pull sundowndev/phoneinfoga:latest
docker run --rm -it sundowndev/phoneinfoga version
```

On Linux and Windows, download the binary from the releases page of the official repository, extract it and run it.
Scanners that call paid or account-based services need their keys set as environment variables or in a `.env` file.

## Worked example

Take a fictional number, `+1 555 010 0123`, from the range reserved for testing. First, the local analysis:

```bash
phoneinfoga scan -n "+1 555 010 0123"
```

Actual output from our test (version 2.11.0, Linux x86_64, binary checked against its SHA-256 sum; the block of search
links has been trimmed):

```text
Running scan for phone number +1 555 010 0123...
Results for local
Raw local: 5550100123
Local: (555) 010-0123
E164: +15550100123
International: 15550100123
2 scanner(s) succeeded
```

The local result gives no country or carrier because this fictional number is not assigned to a real operator. With
a real number of your own, the country would appear. For carrier and line-type data, the `numverify` scanner needs an
APILayer key, which requires an account. The search scanners only produce Google links (`site:` and `intext:`
queries); the tool does not show their content.

## Requirements and limits

- Enter the number with its country code (E.164 or international format).
- The project is listed as **unmaintained**: new bugs will not be fixed, and the repository could be archived. The
  latest release is 2.11.0, from February 2024.
- Many scanners need keys from third-party services, often paid or account-based.
- Results can be outdated or wrong. Check any figure before you use it.

## Common errors

- **No carrier or country shown**: the country code is missing, or the number is not in the local database. Retry with
  `+` and the country code.
- **Scanners return nothing**: scanners that need API keys are skipped when no key is set. That is expected.
- **macOS blocks the downloaded binary**: install it with Homebrew, or check the system security settings before
  allowing it to run.

## Alternatives

If you only want to know whether a number is mobile, landline or VoIP, a web validator such as Phone Validator answers
that without installing anything. PhoneInfoga covers more ground, but it needs more setup and is no longer maintained.
