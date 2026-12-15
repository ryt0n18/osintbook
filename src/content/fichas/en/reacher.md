---
titulo: "Reacher"
descripcion: "Checks whether an email address exists and can receive mail, without sending any message. Useful for cleaning your lists and validating your own addresses."
actualizada: 2026-12-12
---

## What it is and what it's for

Reacher (the `check-if-email-exists` project, written in Rust) checks whether an email address is valid and can receive messages **without sending any email**. It checks the syntax, the domain's DNS (MX) records, whether the server accepts connections and what the mail server (SMTP) answers when you ask about the mailbox.

The result includes, among other data:

- Whether the address is reachable: `safe`, `risky`, `invalid` or `unknown`.
- Whether the domain is a disposable-mail provider.
- Whether it's a role account (like `info@` or `sales@`).
- Whether the server accepts any address (*catch-all*), and whether the mailbox is disabled or full.
- Optionally, the Gravatar image and whether it appears in Have I Been Pwned (with your own key for that API).

It's open source (MIT). Its authors also offer a paid service with a web interface.

The sensible use is **verifying your own addresses**: cleaning your association's or business's contact list before a mailing, or checking that your domain's generic mailboxes (`contact@`) are set up correctly.

## Installation

There are three routes, all in the official README:

- **HTTP server with Docker** (command above): then send a `POST` request to `http://localhost:8080/v0/check_email` with the address in the body.
- **Command-line binary**: download it from the releases page (Linux and macOS builds exist), unpack it and run `check_if_email_exists`. This binary checks from your own machine, with no backend in between.
- **Rust library** (`check-if-email-exists` in `Cargo.toml`), if you code.

The SMTP check needs your network to allow outbound connections on **port 25**; many home and cloud providers block it.

## Practical example

Scenario: check an address before adding it to a contact list. Tested with the 0.11.11 Linux (`x86_64`) binary:

```bash
tar xzf check_if_email_exists-x86_64-unknown-linux-musl.tar.gz
./check_if_email_exists ana@example.com
```

Output (trimmed):

```json
{
  "input": "ana@example.com",
  "is_reachable": "invalid",
  "mx": { "accepts_mail": false, "records": ["."] },
  "smtp": { "can_connect_smtp": false, "is_deliverable": false },
  "syntax": { "domain": "example.com", "is_valid_syntax": true, "username": "ana" }
}
```

The syntax is valid, but `example.com` is a reserved domain with no mail server (`accepts_mail: false`), so the address comes out as `invalid`. With a real address on your domain, `is_reachable` will be `safe` if the mailbox exists, and `smtp.is_deliverable` tells you whether the server would accept the message.

To clean a list: run it on each address, drop the `invalid` ones, look at the `risky` ones (for example *catch-all* domains) and keep the `safe` ones.

## Requirements and limitations

- It needs outbound port 25 for the SMTP check; without it the `smtp` result isn't reliable.
- Querying many addresses on the same server from one IP can get you blocked. For large volumes the README recommends SOCKS5 proxies.
- The latest stable release is 0.11.11; there are also beta releases.
- Use it on your own addresses or your contacts'. It isn't a tool for guessing other people's emails.

## Common errors

- **`is_reachable: unknown`** → it couldn't be determined whether the address is deliverable. It doesn't mean the address is fake.
- **`can_connect_smtp: false` on a real domain** → your network blocks port 25. Try another network or a cloud server that allows it.
- **Every address on a domain comes out `risky`** → the domain accepts any address (*catch-all*), so a specific mailbox can't be confirmed.
- **The Docker container doesn't answer** → check that you mapped the port (`-p 8080:8080`) and that you use `POST`, not `GET`.

## Alternatives

VoilaNorbert includes email verification inside a paid prospecting service. Email Format doesn't verify addresses: it shows the email formats a company uses. If what you need is to know whether an address leaked, use Have I Been Pwned.
