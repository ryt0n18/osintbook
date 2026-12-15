---
titulo: "ddgr"
descripcion: "Open-source DuckDuckGo search for the terminal. Shows search results without opening a browser, with keyboard shortcuts."
actualizada: 2026-12-15
---

## What it is and what it is for

ddgr is an open-source tool that runs DuckDuckGo searches from the terminal. It shows results in the console, with
title, link and summary, and lets you open a link in the browser.

In an investigation it lets you run quick searches without leaving the terminal, for example while you keep other
scripts or logs open. Like any search engine, its results depend on DuckDuckGo and on how you query it.

## Installation

ddgr is installed with pip3:

```bash
pip3 install ddgr
```

The official repository lists other installation methods, including your system's package manager, at
[github.com/jarun/ddgr](https://github.com/jarun/ddgr).

## Practical example

A simple search for a generic term:

```bash
ddgr "web archive tools"
```

A numbered list of results appears. From that list you can open a link in the browser. If you want to copy an
address to the clipboard, ddgr uses the clipboard tools already installed on your system.

## Requirements and limitations

- Python 3 and pip.
- A terminal. On Linux, copying links needs a clipboard tool such as `xclip` or `wl-copy`.
- Results depend on DuckDuckGo and can change between searches or over time.
- It does not search closed sites or social networks with the same depth as a general search engine.

## Common errors

- **`ddgr: command not found`.** The pip scripts folder is not on your PATH. Check your Python installation.
- **The link is not copied.** Install your system's clipboard tool.
- **No results appear.** Try other terms or a shorter query, and check your connection.

## Alternatives

DuckDuckGo in the browser offers the same searches with more visual options. If you prefer another search engine
without a terminal interface, Startpage and Brave Search cover similar needs.
