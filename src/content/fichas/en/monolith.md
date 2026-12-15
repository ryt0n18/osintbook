---
titulo: "Monolith"
descripcion: "Save a complete web page, with its CSS and images, into a single HTML file. A command-line tool for archiving pages you can open offline."
actualizada: 2026-12-15
---

## What it is and what it is for

Monolith is an open-source command-line tool that takes a web page and saves it as one HTML file. The styles,
images and fonts are embedded in that file, so you can open it offline and nothing depends on external
servers.

In an investigation it helps you keep evidence. A page can change or disappear; a file saved with its capture
date keeps a copy of how it looked at that moment.

## Installation

Monolith is written in Rust. On Linux, macOS and Windows you can install it with the package manager you
already use:

- With Cargo, on any system with the Rust toolchain: `cargo install monolith`.
- On macOS, with Homebrew: `brew install monolith`.
- On Windows, with Winget: `winget install --id=Y2Z.Monolith -e`.

The project lists more options (Chocolatey, Scoop, Arch Linux, Docker) in its
[official README](https://github.com/Y2Z/monolith#installation). If the command is not found after a Cargo
install, check that `~/.cargo/bin` is in your `PATH`.

## Practical example

We save `example.com`, a domain reserved for documentation:

```bash
monolith https://example.com -o ejemplo.html
```

The command downloads the page and its resources and writes `ejemplo.html`. Open that file in any browser: it
looks the same without a connection. To leave parts out there are options such as `-i` (no images), `-j` (no
scripts), `-s` (no styles) or `-f` (no web fonts). The full list is in `monolith --help`.

## Requirements and limitations

- No account and no payment. You only need the system and the package manager you chose.
- **It does not run JavaScript.** A site that builds its content with scripts may save incomplete. The `-B`
  option lets an installed browser render the page before saving it; the README explains the setup.
- Pages with many images or videos produce large files.
- It does not save what only appears after logging in or clicking buttons, unless you pass cookies with `-C`.

## Common errors

- **"monolith: command not found".** A Cargo install leaves the binary in `~/.cargo/bin`. Add that folder to
  the `PATH`, or use your system's package manager.
- **The saved file is almost empty.** Usually the site is built with JavaScript. Try `-B` with an installed
  browser.
- **The file is too big.** Leave out what you do not need, for example images with `-i`.

## Alternatives

Choose Monolith if you need a single file from the terminal, for example to automate captures. If you prefer
to save the page from the browser you already have open, extensions such as SingleFile do the same without a
command line.
