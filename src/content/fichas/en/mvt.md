---
titulo: "Mobile Verification Toolkit (MVT)"
descripcion: "Command-line forensic toolkit that checks iPhone backups and Android data for traces of known spyware, using public indicators of compromise."
actualizada: 2026-12-05
---

## What it is and what it's for

MVT is a command-line tool that looks for **signs of spyware** on a phone. It reads a device backup and matches what it finds against indicators of compromise (IOCs): domains, process names and file paths that researchers have tied to specific surveillance tools.

Typical uses:

- Checking the iPhone backup of someone who believes they have been targeted.
- Re-testing a device against the IOCs released with a new threat report.
- Building a timeline of events from a device for a forensic write-up.

MVT was released in July 2021 by **Amnesty International's Security Lab** as part of the Pegasus Project. Amnesty and outside contributors still maintain it in the [official repository](https://github.com/mvt-project/mvt). The source is open, but it ships under its own MVT License 1.1, an adaptation of the MPL 2.0 that only allows use with the consent of the device owner. No account is needed.

## Installation

The documentation recommends `pipx`. It installs each Python application in its own isolated environment, so MVT's dependencies never clash with other tools on your system. You need **Python 3.11 or newer** plus a few system libraries (`sqlite3` and `libusb`), which come from your package manager on Linux or from Homebrew on macOS.

After installing, open a new terminal so the `PATH` change made by `pipx ensurepath` takes effect. The `PATH` is the list of folders your shell searches for commands. Then check that everything is in place:

```bash
mvt version
```

Windows is not officially supported. If that is your main system, run MVT inside WSL (Windows Subsystem for Linux).

Before your first scan, fetch the latest public indicators with `mvt download-iocs`. MVT then loads them automatically on every run.

This page was tested with version 2026.11.30 on Ubuntu 26.04 (Python 3.14).

## Practical example

A user has agreed to let you check their iPhone. You made a local backup and it sits in `~/backups/UDID`, where UDID is the device identifier used as the folder name. You want to know whether it matches any published spyware indicator.

```bash
mvt download-iocs
mvt-ios check-backup --output ~/results/ ~/backups/UDID
```

Trimmed output (from a test run against a nearly empty sample backup):

```text
INFO     [mvt.ios.cmd_check_backup] Loaded a total of 11494 unique indicators
INFO     [mvt.ios.cmd_check_backup] Checking iTunes backup located at: /home/user/backups/UDID
INFO     [mvt.ios.cmd_check_backup] Loaded 28 check-backup modules from 'mvt@2026.11.30'
INFO     [mvt.ios.modules.backup.backup_info] Running module BackupInfo...
WARNING  [mvt.ios.modules.backup.backup_info] This phone is running an outdated iOS version: 17.0 (latest is 27.2.1)
INFO     [mvt.ios.modules.backup.configuration_profiles] The ConfigurationProfiles module produced no detections!
INFO     [mvt.ios.modules.mixed.calendar] There might be no data to extract by module Calendar: unable to find the module's database file
```

How to read it:

- Each module covers one data source: configuration profiles, Safari, SMS, WhatsApp and so on. **"No detections" only means nothing matched the loaded IOCs.** It is not proof that the phone is clean.
- Matches are highlighted in the terminal and written to JSON files with a `_detected` suffix in your `--output` folder.
- Use `--iocs` (`-i`) to load a specific STIX2 file, for example the one attached to a fresh report.
- Encrypted backups must be decrypted first with `mvt-ios decrypt-backup`. Put the password in the `MVT_IOS_BACKUP_PASSWORD` environment variable so it stays out of your shell history.

## Requirements and limitations

- Linux or macOS with Python 3.11+. On Windows, WSL only.
- On iOS it works with a local backup (an encrypted one holds more data) or a full file system dump.
- Android coverage is much thinner. Direct analysis over ADB has been removed, and the project now points to androidqf for collecting data.
- **It can only find what is already in the IOC lists.** New or unpublished spyware will not show up.
- Results need expert judgment. A single isolated match can be a false positive.

## Common errors

- "does not appear to be an iTunes backup folder. Expected Manifest.db and Info.plist" → You pointed MVT at the wrong folder. Use the UDID folder, the one that contains `Manifest.db` and `Info.plist`.
- "command not found" right after installing → The `pipx` bin folder is not on your `PATH`. Run `pipx ensurepath` and start a new terminal.
- Installation fails with a Python version error → MVT needs Python 3.11 or newer. Check yours with `python3 --version`.
- Very few results from a full backup → The backup is probably unencrypted, so key databases are missing. Create an encrypted backup and decrypt it with `mvt-ios decrypt-backup` before scanning.

## Alternatives

Pick MVT when you need a repeatable, evidence-based check built on public indicators, especially for iPhones. People who would rather avoid the terminal can try commercial apps such as iVerify, which run guided checks on the phone itself but give you less control over the analysis. On Android, androidqf is the usual companion for collecting data that MVT then analyses. For high-risk cases, such as journalists or activists, it is safer to contact a specialist group like Amnesty's Security Lab or Access Now's Digital Security Helpline than to rely only on your own scan.
