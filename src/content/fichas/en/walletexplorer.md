---
titulo: "WalletExplorer"
descripcion: "Bitcoin explorer that groups addresses into wallets and names some services. Has a public API with no key. The site gives no date for its service names."
actualizada: 2026-12-12
---

## What it is and what it's for

WalletExplorer is a **Bitcoin blockchain explorer** with two extras over an ordinary one:

- **It groups addresses into wallets**: it shows a common identifier for addresses that, by its own criteria, belong to the same wallet.
- **It names some wallets** of known services. Its categories include exchanges, mining pools, services, gambling and older entries.

Use it to:

- See, from one address, the others that probably belong to the same wallet.
- Find out whether money passed through a named service, such as an exchange.
- Query its data from your own programs through the API.

It's a free service. Its website says its author now works at Chainalysis.

## Installation

Nothing to install: go to [walletexplorer.com](https://www.walletexplorer.com/) and search from the home page. The API is public, needs no key, and its documentation is on the site.

## Practical example

Scenario: a sextortion email gives you a suspicious Bitcoin address and you want to know which wallet it belongs to. We use the genesis block address (`1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa`) only as a technical example.

1. Paste the address into the home page search box to see which wallet it belongs to and what transactions it has.
2. Ask the API which wallet the address belongs to:

```bash
curl -s "https://www.walletexplorer.com/api/1/address-lookup?address=1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"
```

Output from the test (12/12/2026):

```text
{"found":true,"wallet_id":"9155adea5d855091","updated_to_block":979720}
```

3. Ask for the address's transactions with the `address` method, which accepts `from` and `count`:

```bash
curl -s "https://www.walletexplorer.com/api/1/address?address=1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa&from=0&count=1"
```

   The response includes `txs_count` (67858 transactions in the test) and, for each transaction, `txid`, amounts sent and received, block height, time and balance.

4. With the `wallet_id`, list the wallet's addresses with the `wallet-addresses` method and its movements with `wallet`. All parameters are mandatory, and `from` moves in steps of 100.

## Requirements and limitations

- **Bitcoin only.**
- The site doesn't say when its service names were compiled. Treat them as a lead, not a certainty, and remember that a wallet without a name doesn't prove it isn't a service's.
- Wallet grouping is an estimate: it can merge distinct wallets or split addresses that are really one wallet.
- The API has no usage limits for now, but the site warns they could be introduced.
- A wallet ID only means something inside this site.

## Common errors

- **`{"found":false}`** → the address or ID isn't in its database.
- **Error when requesting transactions** → `count` runs from 0 to 1000 and `from` must be 0 or a multiple of 100.
- **HTTP 429 response** → too many requests in a row. Wait a moment and add pauses between requests.

## Alternatives

WalletExplorer is useful for grouping Bitcoin addresses, and its API is free. To see an address's connections as a graph, Orbit draws the network between wallets. If what you're investigating is on another chain, Blockscan covers several.
