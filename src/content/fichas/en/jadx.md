---
titulo: "JADX"
descripcion: "Android app decompiler: turns an APK into readable Java code and decodes its manifest and resources, with both a command-line and a graphical version."
actualizada: 2026-12-12
---

## What it is and what it's for

JADX is a **decompiler** for Android. An app is shipped as an APK file whose code has already been compiled to a format (*Dalvik*, `.dex` files) that people can't read. JADX turns it back into readable Java code, and also decodes `AndroidManifest.xml` and the app's other resources.

It comes in two flavours: `jadx` for the terminal and `jadx-gui`, a window with syntax highlighting, text search, jump to declaration and find usages.

In an investigation it helps you to:

- See **which permissions** an app asks for and which components it exposes, by reading the manifest.
- Find the **addresses and domains** it talks to, by searching the code.
- Audit your own app, or your organisation's, for sensitive data baked in (keys, internal URLs).
- Study a suspicious app you already have, without running it.

It accepts APK, AAB, DEX, JAR and other formats. Be aware that it **can't always decompile 100 %**: some methods come out with errors or as unreconstructed code.

## Installation

JADX needs **64-bit Java 11 or later** (the Windows "with-jre" bundle already includes it).

- **Linux**: through the package manager (Arch) or Flatpak, using the commands in the YAML, or by downloading the `.zip` from the releases page.
- **macOS**: Homebrew, or the `.dmg` from the releases page.
- **Windows**: download the `.zip` or the `.msi` from the releases page.

With the `.zip`, unpack it and run what's in the `bin` folder: `jadx` (terminal) or `jadx-gui` (window).

## Practical example

Scenario: you want to know what an app asks for and ships before installing it. We tried it on the official F-Droid APK (an open-source project) with JADX 1.5.7 on Linux.

1. Decompile into a folder:

   ```bash
   jadx -d out fdroid.apk
   ```

2. It takes a while. It processed 8805 classes and ended with `finished with errors, count: 145`, which is normal: those are methods it couldn't rebuild.
3. Open `out/resources/AndroidManifest.xml`. You will see data such as:

   ```xml
   android:versionName="2.0.3"
   package="org.fdroid.fdroid"
   <uses-sdk android:minSdkVersion="24" android:targetSdkVersion="37"/>
   ```

   followed by the list of permissions (`uses-permission`) the app requests.
4. The Java code is in `out/sources/`. Search it with `grep -r "https://" out/sources` to list the web addresses that appear in the code.
5. If you prefer a window, open the same file with `jadx-gui fdroid.apk` and use full-text search.

## Requirements and limitations

- Java must be installed (except for the Windows bundle with a JRE).
- "Obfuscated" apps rename classes and methods to single letters. The `--deobf` option gives them more readable names, but it does not recover the originals.
- A large app can take time and a fair amount of memory.
- It only does static analysis: it doesn't run the app.
- If the app belongs to someone else, make sure you are allowed to analyse it.

## Common errors

- **`java: command not found`, or JADX won't start** → install Java 11 or later and check with `java -version`.
- **"finished with errors" at the end** → normal for large apps. See the decompilation-issues section of the official wiki; `--show-bad-code` lets you see the inconsistent code.
- **Names like `a.b.c` everywhere** → the app is obfuscated. Try `--deobf`.
- **The disk fills up** → a large app produces thousands of files. If you only need the resources, use `-s` to skip the source code.

## Alternatives

If you want an automatic report of an app's security problems rather than just reading its code, MobSF analyses the whole APK and produces a report; it uses JADX internally. JADX is better when you want to read and search by yourself.
