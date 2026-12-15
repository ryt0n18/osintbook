---
titulo: "Etherscan"
descripcion: "Ethereum block explorer: look up public transactions, addresses, tokens and contracts, with an API to automate the queries."
actualizada: 2026-12-12
---

## What it is and what it's for

Etherscan is an Ethereum **block explorer**: a website that lets you look up everything recorded on that chain, which is public. For each **address** (the identifier of a wallet or a contract) you can see its balance, its tokens and the list of transactions it took part in. For each **transaction** you see its status, block, date, sender, recipient and fee.

In an investigation it helps you:

- Check whether a payment arrived and when.
- Follow funds from one address to another.
- Read a smart contract's code, when its author has published it.
- See the labels Etherscan attaches to known addresses (for example exchanges or well-known contracts).

It also has an API to query this data from a program. There are other explorers from the same group for other chains.

## Installation

There's nothing to install. The site works without an account; with a free account you can save addresses, add notes and create API keys. The API documentation is at [docs.etherscan.io](https://docs.etherscan.io/introduction).

## Practical example

Scenario: see what an address holds and follow a transaction. We use Ethereum's "burn" address (`0x000000000000000000000000000000000000dEaD`), which is public and belongs to no one.

1. On [etherscan.io](https://etherscan.io/) paste the address into the search box.
2. On the address page, look at the balance and the transactions and token-transfers tabs.
3. Click a transaction identifier (the *hash*): you'll see its status, block, where it came from, where it went and what it cost.
4. Click the sender or recipient address to follow the funds to the next step.
5. Note each address, hash and date to document the path.

To automate it, call the API with your key. A request without a key returns this error:

```json
{"status":"0","message":"NOTOK","result":"Missing/Invalid API Key"}
```

(API v2 uses `https://api.etherscan.io/v2/api` with a `chainid` parameter.) Create a free key following the documentation and add it to the call.

## Requirements and limitations

- You only see what's on the chain: addresses and movements, not who is behind them.
- A label shows what Etherscan knows about an address; many have none.
- The free API limits the number of calls. Check the limits in its documentation.
- It only covers Ethereum and the chains Etherscan lists; for other chains you need another explorer.
- An address isn't a person: don't attribute a wallet to anyone without a solid source.

## Common errors

- **`Missing/Invalid API Key`** → the API key is missing or wrong. Generate it in your account.
- **A recent transaction doesn't appear** → it may be pending. Wait for it to confirm.
- **You paste an address and nothing is found** → check it's an Ethereum address (starts with `0x`, 42 characters) and not from another chain.

## Alternatives

Blockchair is an explorer covering many chains, Bitcoin included, with an API you can try without a key. Arkham Intelligence focuses on linking addresses to known entities. Etherscan is the usual starting point for Ethereum thanks to the amount of data and guides it has.
