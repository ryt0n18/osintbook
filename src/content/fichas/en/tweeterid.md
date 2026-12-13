---
titulo: "TweeterID"
descripcion: "Converts an X (formerly Twitter) username into its numeric ID, and back. The ID stays the same even when the account changes its username."
actualizada: 2026-12-12
---

## What it is and what it's for

TweeterID is a simple converter. You enter an X username, such as `@username`, and it returns the account's numeric
ID. It also works in reverse: enter an ID and it returns the username.

The ID is the useful piece. The site itself points out that it does not change when an account changes its username.
In an investigation it helps you:

- Follow an account after its username has changed, because the ID stays the same.
- Work out which account an ID in a link or a document belongs to.
- Check whether two usernames point to the same account.

It shows nothing else about the account: no bio, posts or followers.

## Installation

Nothing to install. Open tweeterid.com, type the username or the ID into the box and press convert.

## Practical example

You have a numeric ID from a record and want to know which account it belongs to. Type the ID `783214` and press
convert. Our test on 12/12/2026 returned `@x`, the official X account.

For the opposite direction, type a username. If the name does not exist, the site shows an error message. That
message proves nothing on its own: the spelling may be wrong, or the account may no longer exist. Check the
spelling before drawing conclusions.

## Requirements and limitations

- It only converts. To see the account itself, open its profile on X.
- If the account no longer exists or the name is free, there is no conversion.
- The site shows advertising.
- It is a third-party service with no usage documentation. If you need to convert many names, the official X API is
  the serious option, with its own terms and costs (see the tutorials).

## Common errors

- **An error appears when you type a username** → check the spelling and remove spaces or stray characters. If it
  still fails, the account may not exist.
- **An ID doesn't convert** → an ID contains only digits. Remove letters, spaces or the word "ID" if you copied it with them.
- **The name returned doesn't match the one you searched** → accounts change usernames. Use the ID to confirm the account.

## Alternatives

The official X API has a lookup by username that returns the ID. It requires developer credentials and costs depend
on usage. Other free converters do the same job; compare their results with the original ID before you rely on them.
