---
titulo: "leaker"
descripcion: "Open-source tool that searches public online sources for leaked credentials. Use it only on your own or authorised accounts, and never publish the results."
actualizada: 2026-12-15
---

## What it is and what it is for

leaker is a command-line tool that queries online sources of leaked credentials to search for emails, usernames,
domains, keywords or phone numbers. It aggregates results from several sources, removes duplicates and can export
them as JSON. Its code is open source under the MIT licence.

Its legitimate use is checking whether your own accounts, or those of an organisation you run and have authorised
you to check, appear in a known leak, so you can change passwords in time. The results contain other people's
personal data: do not publish or share them, and do not use them to access anyone else's accounts.

## Installation

With Go, on Linux or Windows:

```bash
go install -v github.com/vflame6/leaker@latest
```

On macOS, with Homebrew:

```bash
brew install leaker
```

The official repository also offers downloadable binaries and a Docker image at
[github.com/vflame6/leaker](https://github.com/vflame6/leaker#installation).

## Practical example

First, the list of sources and the state of their API keys. This command does not search for any person's data:

```bash
leaker sources
```

For a test search, use a fictitious address such as `ana@example.com`. Many sources require a paid API key; without
keys, only the free sources that support that search type are queried. Limit the number of results with
`--max-results` so you do not receive more data than you need.

## Requirements and limitations

- Go 1.26 or later for `go install`, or Homebrew on macOS.
- API keys for most sources, many of them paid. Each key has its own terms of use.
- Results depend on each source, which may be incomplete or out of date.
- Use the tool only on accounts you own or are authorised to check in writing. Searching for other people's
  credentials without permission can be a crime.

## Common errors

- **No results.** This is normal if the account is not in the sources queried; it does not prove the account is safe.
- **Request limit reached.** Wait, or reduce the number of sources. Do not disable rate limiting: the project itself
  warns that this is dangerous.
- **API key error.** Check the key with `leaker sources` and make sure it has no spaces.

## Alternatives

If you only want to know whether your own email appears in known leaks, Have I Been Pwned is a simpler service with
less setup.
