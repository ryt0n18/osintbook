---
titulo: "MIT PGP Public Key Server"
descripcion: "Public directory of PGP keys, used to encrypt and sign email. Lets you check a key before writing to someone in encrypted form."
actualizada: 2026-12-12
---

## What it is and what it's for

The MIT key server stores public PGP keys, the ones used to encrypt email and verify signatures. Anyone can search for a
published key and download it. Your private key never leaves your machine, and the server never holds it.

It helps you to:

- Look up the public key of a person or organisation before writing to them in encrypted form.
- Check whether your own key is published and what its fingerprint is (the short form used to verify it).
- Look at a key's signatures in the detailed view, to judge how far it can be trusted.

## Installation

A browser is enough for searching. To use the keys you download, you need a PGP program such as GnuPG. Its installation
depends on your system and is not part of this entry.

## Practical example

A project colleague asks you to write to them encrypted and gives you their address, `ana@example.com`, which is a
fictional address in this example:

1. Open the key search and type `ana@example.com` in the text field.
2. Keep the normal index option (not the verbose one) and run the search.
3. If keys appear, compare the fingerprint in the list with the one the person gives you through another channel, in
   person or by phone.
4. If none appear, ask the person for their key or fingerprint directly. A key found on the server does not guarantee
   it belongs to that person.

No real output is shown here: these are the steps.

## Requirements and limitations

- Only keys that someone has uploaded appear. Many people do not publish theirs.
- The server does not verify that a key belongs to the person named in it. Check the fingerprint through a separate channel.
- A very broad search returns too many results, and the server will ask you to be more specific.
- Removing a key from the server follows its own rules. Check its help page.

## Common errors

- **The server does not respond or shows a 503 error** → the service has a temporary fault. Try again later.
- **Too many results** → use the full email address or the key ID, which starts with `0x`.
- **The key is not the one you expected** → compare the full fingerprint, not just the first characters.

## Alternatives

Many people publish their key on their website or professional profile. Other key servers do the same job, each with its
own rules. The strongest check is comparing the fingerprint in person or through a channel you trust.
