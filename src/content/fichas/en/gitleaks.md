---
titulo: "Gitleaks"
descripcion: "Command-line tool that hunts for forgotten passwords, API keys and tokens in git repositories, folders and files, including their full history."
actualizada: 2026-12-12
---

## What it is and what it's for

Gitleaks is a command-line tool that **looks for secrets** (passwords, API keys, access tokens) inside code. It reads git repositories, plain folders or text you pipe into it, and checks every line against a set of detection rules.

What makes it useful is that it can scan a repository's **history**, not just the current files. A secret that someone committed and then deleted in the next commit is still stored in the old commits, available to anyone who clones the repo.

Use it defensively:

- Check your own repositories, or your organisation's, before making them public.
- Work out which keys you must **revoke and reissue** after a slip.
- Add an automatic check (in CI, or as a *pre-commit* hook, a step that runs before every commit) so it doesn't happen again.

According to the official README, the project is "feature complete": future releases will be security patches only, and the author has moved on to a different tool, Betterleaks. It is still fine for everyday use.

## Installation

There are three ways to get it:

- **macOS**: Homebrew, using the command in the YAML.
- **Docker**: official image at `ghcr.io/gitleaks/gitleaks`; mount the folder you want to scan as a volume.
- **Linux and Windows**: download the binary from the repository's releases page, unpack it and run it.

Check that it works with:

```bash
gitleaks version
```

## Practical example

Scenario: before publishing a repository, you want to know whether a key was ever committed. We tried it on a toy repository (version 8.30.1, Linux) where a made-up user, `osintbook_demo`, committed a `config.env` file with an invented token and removed it in the next commit.

1. Go into the repository folder and scan its history with verbose output and partly hidden secrets:

   ```bash
   gitleaks git -v --redact=60 .
   ```

2. Result:

   ```text
   Finding:     GITHUB_TOKEN=ghp_Xk9dQ2mPz7Lr...
   Secret:      ghp_Xk9dQ2mPz7Lr...
   RuleID:      github-pat
   Entropy:     5.271928
   File:        config.env
   Line:        1
   Commit:      360fd6fc1aa3a84bba789af207acff2f87cef435
   Author:      osintbook_demo
   Email:       demo@example.com
   ```

3. Read the finding: `RuleID` is the kind of secret it thinks it is, `File` and `Line` say where, and `Commit` says when it was committed. Even though the file is gone, the token is still in that commit.
4. Act on it: **revoke the token** at the service that issued it and create a new one. Rewriting history is not enough, because other copies of the repository may already hold it.

Note that `gitleaks dir .` on the same folder **found nothing**, because the file was no longer on disk. For history, use `git`.

## Requirements and limitations

- No account and no internet connection needed: everything runs on your machine.
- It finds what matches its rules. A secret with an unusual format can slip through, and a string that merely looks like a secret is a false positive. Review each finding by hand.
- To silence false positives, use your own configuration file, a `.gitleaksignore` file, or a *baseline* of findings you already reviewed.
- It exits with code 1 when it finds something, which makes a CI job fail. You can change that with `--exit-code`.
- By default it does not look inside archives or decode encoded content; turn that on with `--max-archive-depth` and `--max-decode-depth`.

## Common errors

- **`gitleaks dir` doesn't find a secret you know existed** → that command only looks at current files. Use `gitleaks git` for history.
- **Secrets appear in clear text in the report** → add `--redact` to hide them on screen and in the report before sharing it.
- **CI fails on every run because of old findings** → create a report with `--report-path` and feed it back with `--baseline-path`; only new findings will be reported.
- **A `detect` or `protect` command from an old tutorial is missing from the help** → since 8.19.0 they were replaced by `git`, `dir` and `stdin`; the old ones still work but are hidden.

## Alternatives

Gitleaks is a good first choice: one program, fast, no dependencies. If you want to inspect someone else's public repository without downloading it, searchcode offers an online analysis that includes credential scanning. To search the source code of web pages rather than repositories, look at PublicWWW.
