---
titulo: "MobSF"
descripcion: "Open-source platform that analyses Android, iOS and Windows apps and produces a security report: permissions, exposed components, trackers and more."
actualizada: 2026-12-12
---

## What it is and what it's for

MobSF (Mobile Security Framework) is a platform for **analysing the security of mobile apps**. You upload an app (for example an Android APK or an iOS IPA) and get a report back: permissions, components the app leaves open to other apps, network configuration, signing certificate, addresses and domains found in the code, and bundled trackers.

It offers **static** analysis (reads the app without running it) and **dynamic** analysis (runs it on an emulator or device and watches what it does). You use it through a local web page and also through a REST API, so it fits into CI.

Use it to:

- Review your own app before publishing it.
- Judge what data an app collects and where it sends it, before you recommend or install it.
- Analyse a suspicious sample in an isolated environment.

## Installation

The route given in the official documentation is **Docker** (commands in the YAML). Then open `http://localhost:8000`; the initial username and password are the ones in the project's README.

You can also install it with `pip` from PyPI (package `mobsf`, version 4.7.1, needs Python 3.12 or later) plus Java, as in the example below. Dynamic analysis also needs a prepared Android emulator or device; follow the official documentation.

## Practical example

Scenario: you want a quick report on an app before recommending it. Tested with MobSF 4.7.1 installed with `pip` in a virtual environment, Linux, and the official F-Droid APK (open source).

1. Start the server locally, listening only on your machine:

   ```bash
   export JAVA_HOME=/path/to/your/java
   mobsf 127.0.0.1:8000
   ```

2. Upload the APK. You can use the web button or the API; the API key is on the "API Docs" page of the interface:

   ```bash
   curl -F "file=@fdroid.apk" -H "Authorization: YOUR_API_KEY" http://127.0.0.1:8000/api/v1/upload
   ```

   It returns a `hash` for the app.
3. Start the analysis with that hash:

   ```bash
   curl -X POST --data "hash=RETURNED_HASH" -H "Authorization: YOUR_API_KEY" http://127.0.0.1:8000/api/v1/scan
   ```

4. It takes a couple of minutes. The result identifies the app (`F-Droid`, package `org.fdroid.fdroid`, version 2.0.3, minimum SDK 24), gives it a security score of 36 out of 100 and sorts the findings: 5 high severity, 21 warnings, 2 informational and 2 secure. Among the high ones, the network configuration allows clear-text traffic and trusts user-installed certificates.
5. The full report also lists 31 permissions, 34 URLs and 32 domains found in the app. Go through the findings one by one: a low score does not mean the app is malicious.

## Requirements and limitations

- It needs Docker, or Python 3.12 or later plus Java; it is a heavy install.
- The first run downloads tools (such as JADX) and creates a `.MobSF` folder in your home directory with the database and uploads.
- Dynamic analysis requires a prepared test environment, preferably isolated.
- It is an automatic aid: it produces false positives and does not replace manual review.
- Only analyse apps you are entitled to analyse.

## Common errors

- **`JDK 8+ is not available` on start** → install Java and set `JAVA_HOME` or `JAVA_DIRECTORY` in `~/.MobSF/config.py`.
- **`Address already in use`** → another program is using that port. Start MobSF on another one, for example `mobsf 127.0.0.1:18765`.
- **The API answers with an authorization error** → the `Authorization` header with the API key is missing.
- **A large app takes a long time** → that's normal; static analysis of a mid-sized APK took a couple of minutes.

## Alternatives

If you only want to read an Android app's code without a report, JADX is lighter and is what MobSF uses underneath. To look for forgotten secrets in code repositories, see Gitleaks.
