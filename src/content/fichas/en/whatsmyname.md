---
titulo: "WhatsMyName"
descripcion: "Checks whether a username exists on hundreds of websites. The project closed in 2026: its data is still free but no longer updated."
actualizada: 2026-12-12
---

## What it is and what it's for

WhatsMyName is an open list describing how to check whether a **username** exists on hundreds of websites:
social networks, forums, gaming and coding platforms. For each site it stores which address to query and how to
tell an "account exists" response from a "no such account" one.

Several tools run on that list. The best known is the **whatsmyname.app** website by OSINT Combine: type a
username and it tells you where it shows up, with a link to each profile.

It helps you:

- Find out which services **your own** username is registered on, and close the accounts you no longer use.
- Check whether an alias you plan to use is free or already taken elsewhere.
- In an investigation, get **leads** on where to look next, always verifying them by hand.

**Note: the project closed on 9 November 2026.** Its author archived the repository and the list stopped at 691
sites. The data is still available under a free licence (CC BY-SA 4.0), but nobody maintains it, so false
positives and negatives will grow month by month.

## Installation

Nothing to install: go to [whatsmyname.app](https://whatsmyname.app), type the username (up to 10, one per line)
and hit search. The site asks you to accept cookies before it works.

If you prefer the command line, there are third-party programs built on the same list (Naminter, Blackbird…).
They aren't part of the project: check their repository before installing them.

## Practical example

To see what it does under the hood, we reproduce one of its checks by hand. The list has this entry for Codeberg
(trimmed):

```json
{
  "name": "Codeberg",
  "uri_check": "https://codeberg.org/api/v1/users/{account}",
  "e_code": 200, "e_string": "\"id\":",
  "m_code": 404, "m_string": "user redirect does not exist"
}
```

- `e_code` and `e_string`: status code and text you get when the account **exists**.
- `m_code` and `m_string`: the ones you get when it **doesn't**.

We try the made-up username `osintbook_demo`:

```bash
curl -s -w '\nHTTP %{http_code}\n' https://codeberg.org/api/v1/users/osintbook_demo
```

Actual response from our test:

```text
{"message":"user redirect does not exist [name: osintbook_demo]","url":"https://codeberg.org/api/swagger"}
HTTP 404
```

Both the 404 code and the "doesn't exist" text match, so WhatsMyName would mark Codeberg as **not found**. The
website runs this check against every site at once, lets you filter by category (social, gaming, coding…) and
exports the results.

## Requirements and limitations

- **Unmaintained** since November 2026: sites change, and its detections will break more and more often.
- A username existing on a site **doesn't prove it's the same person**. Common aliases produce lots of matches that
  have nothing to do with each other.
- Some sites block automated checks and show up as "not found" even when the account exists.
- When you open the result links, your browser visits those sites directly: keep that in mind if you don't want to
  leave traces.

## Common errors

- **The site doesn't search anything** → you haven't accepted the cookies it needs, or an ad blocker is cutting
  off its requests.
- **Results land in the false-positives tab** → the site answered with something that matches neither "exists" nor
  "doesn't exist". Open it by hand to be sure.
- **A profile you know exists doesn't show up** → the site changed since the list was last updated, or it blocks the
  checks. Try Sherlock or Maigret, which use their own detections.

## Alternatives

WhatsMyName is the quickest way to run a first search without installing anything. Since it's no longer updated,
cross-check its results with Sherlock (a well-maintained command-line tool) or Maigret, which also collects data from
the profiles it finds.
