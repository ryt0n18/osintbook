---
titulo: "Orbit"
descripcion: "Python script that crawls a Bitcoin address's transaction history and draws a graph of the addresses it deals with. Unmaintained since 2022."
actualizada: 2026-12-12
---

## What it is and what it's for

Orbit is a Python script that **explores the network around a Bitcoin address**. It starts from one or more addresses, reads their transaction history and repeats the process with the addresses it finds, down to a depth you choose. The result is a **graph**: each node is an address and each line is a payment between two of them.

Use it to:

- See at a glance which addresses a wallet deals with: where money comes in from and where it goes.
- Spot heavily connected addresses (possible intermediaries or services) as opposed to ones that appear only once.
- Export the graph as JSON to continue the analysis in another program.

It is free software (GPL-3.0). Its repository hasn't received changes since July 2022 and has no published releases. It reads data from the blockchain.info public API.

## Installation

You need Python 3.2 or later (the README says so), `git` and the `requests` library. Clone the repository and enter its folder with these commands:

```bash
git clone https://github.com/s0md3v/Orbit.git
cd Orbit
```

Then run it with `python3 orbit.py`. If your system doesn't let you install Python libraries globally, install `requests` in a virtual environment.

The first time, Orbit **downloads Quark on its own**, the graph viewer from the same author, into the folder you're in. When it finishes, it tries to open the graph in your browser. That's why it's best to always run it from its own folder.

Tested on Linux with Python 3.14.4.

## Practical example

Scenario: you want to study a well-known public address, the one from Bitcoin's genesis block (`1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa`), and save the graph of its connections for review. It's used only as a technical example.

1. Go to the Orbit folder.
2. Start a small crawl, with few transactions and a single depth level:

```bash
python3 orbit.py -s 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa -l 5 -d 1 -o output.json
```

   `-s` is the starting address, `-l` the number of transactions read per address (default 100), `-d` the depth (default 3), `-t` how many addresses per level it follows (default 20) and `-o` the output file.

3. Trimmed output from the test:

```text
[~] Crawling level 1
[!] 1 addresses to crawl
[!] Total wallets:20
[!] Total connections:20
```

4. `quark.html` opens with the graph. If it looks like a tangle, use **Make Clusters** to group nodes into communities, **Color Clusters** to colour them and **Spacify** to separate overlapping nodes and edges.
5. For big crawls, limit each level to the most active addresses with `-t`, for example `-t 20`.

Besides `quark.html`, the folder ends up with `output.json` (the `nodes` and `edges` lists; in the test, 20 and 20) and a `<address>.json.js` file with the graph data.

## Requirements and limitations

- Bitcoin only: it accepts addresses from that chain.
- Unmaintained since 2022: it depends on the blockchain.info public API, which may change or rate-limit requests.
- It needs a connection the first time, to download Quark.
- An address with a huge number of transactions is limited to the latest ones it reads (`-l`). The graph is a sample, not the full history.
- Two connected addresses don't prove they share an owner. It's a lead to investigate, not a conclusion.

## Common errors

- **`ModuleNotFoundError: No module named 'requests'`** → the library is missing. Install it with `pip install requests`, in a virtual environment if your system requires one.
- **The browser doesn't open** → open the `quark.html` file in the Orbit folder by hand.
- **The crawl ends quickly with few nodes** → the address has little activity or the depth is 1. Raise `-d` or `-l`.
- **The graph is unreadable** → lower `-d`, limit each level with `-t` and group with **Make Clusters**.

## Alternatives

Orbit works for a first, free, graphical exploration. To look up one specific address with names of known services, WalletExplorer groups addresses that belong to the same wallet. If what you're investigating is on Ethereum or other chains, Blockscan brings several of them into one search.
