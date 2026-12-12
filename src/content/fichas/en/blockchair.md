---
titulo: "Blockchair"
descripcion: "Blockchain explorer for Bitcoin and other chains, with an address and transaction search and an API you can try without a key."
actualizada: 2026-12-12
---

## What it is and what it's for

Blockchair is a **blockchain explorer** covering Bitcoin and other chains. You type an address, a transaction identifier or a block and it shows what's recorded on the chain: balance, movements and status. It also offers an API (documented at `blockchair.com/api/docs`) to query the same data from a program.

In an investigation it helps you check payments, follow funds from one address to another and get a sense of a chain's state (blocks, transactions, fees). It's an alternative to Etherscan when the chain isn't Ethereum.

## Installation

There's nothing to install. Use it from [blockchair.com](https://blockchair.com/) or through its API. The API can be tried without a key, with usage limits; for heavier use its documentation says how to request one.

## Practical example

Scenario: check the current state of the Bitcoin chain and, from there, follow a transaction.

1. Ask the API for Bitcoin's statistics:

```bash
curl -s https://api.blockchair.com/bitcoin/stats
```

2. The response is JSON inside `data`. Some of its fields (values change with every block):

```json
{"blocks": 979817, "transactions": 1495159356, "blocks_24h": 131, "transactions_24h": 523628, "best_block_height": 979816}
```

3. To follow funds, open the website, paste a public Bitcoin address (for example one a shop publishes for donations) and review its transactions.
4. Open a transaction and look at which addresses the funds come from and go to.
5. Note addresses, identifiers and dates to document the path.

## Requirements and limitations

- The keyless API has limits: if you overdo it, the service blocks your IP for a while and returns an error with code 430.
- For large volumes you need an API key, which you request from Blockchair.
- You only see what's on the chain: addresses and movements, not who is behind them.
- An address isn't a person: don't attribute a wallet to anyone without a solid source.
- The website may reject automated access (it returns a 401 to scripts).

## Common errors

- **Code 430 in the API response** → your IP is temporarily blocked for too many requests. Wait, slow down or request a key.
- **The website answers 401 from a script** → use the API instead of downloading pages.
- **An address isn't found** → check you chose the right chain; a Bitcoin address isn't valid on Ethereum.

## Alternatives

Etherscan is the reference explorer for Ethereum, with more detail on contracts and tokens. Arkham Intelligence adds entity labels on top of addresses. Blockchair stands out for covering many chains with a unified interface and API.
