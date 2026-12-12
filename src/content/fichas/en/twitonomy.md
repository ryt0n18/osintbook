---
titulo: "Twitonomy"
descripcion: "Analyses your own X (Twitter) account: followers who do not follow you back, growth and posting times. Read the permissions carefully before connecting it."
actualizada: 2026-12-12
---

## What it is and what it's for

Twitonomy is a web analytics service for X (formerly Twitter) accounts. Once you connect your account, it shows
statistics on your posts, lists of your followers and of the accounts you follow, how your follower count changes over
time, and monitoring panels for keywords or lists. It can also export lists to Excel and place followers who list a
location on a world map.

Its most sensible use is on your own account: finding who does not follow you back, seeing when you post most, or
tidying up the accounts you follow. In an investigation it can help you study a campaign or a hashtag, using public
data and a clear purpose.

The risk lies in the fact that the same analysis can be pointed at third-party accounts, and that the tool handles
information about people who never agreed to it: who follows them, where they say they are, who they interact with.
Keep to your own account and to cases you can justify.

## Installation

Nothing to install. Open the website, choose «Sign in» and authorise the connection with your X account. There is a
free version; advanced keyword searches and some features are paid.

Before you accept, read the permissions screen X shows you. The connection link Twitonomy uses requests read permissions
and also write permissions: posting, following and unfollowing, blocking, muting, liking and managing lists. Grant only
what you need, and revoke access from your account settings when you finish.

## Worked example

You want to know which accounts you follow do not follow you back. We use a demo account, `usuario_de_ejemplo`:

1. Connect the demo account from the Twitonomy website, using a test account created for the purpose, never real
   third-party data.
2. Open the «following» report and filter for accounts that do not follow you back.
3. Export the list to Excel if you want to review it at your own pace.
4. Note the criteria you use before unfollowing anyone; do not do it in bulk without reviewing the list.

This example shows no output: data from a real account belongs to third parties, and the steps are the ones the tool
itself describes.

## Requirements and limitations

- You need an X account. The connection is handled by X, and Twitonomy relies on X's API, so if X changes its access
  rules the tool may stop working.
- The free version has limits; more detailed keyword searches are paid.
- The data reflects what X allows the tool to read at each moment. Figures can take time to update.
- The terms of service allow one free account per person and forbid blocking ads in the free version.

## Common errors

- **Sign-in fails**: the service depends on X. Check X's status and try again later.
- **Followers are missing from the map**: only followers who list a location in their profile, and whom X lets the tool
  read, appear.
- **Figures do not match X**: the two update at different times. Wait a few hours and run the report again.

## Alternatives

To see the native statistics of your account, X has its own analytics panel. If you need to look for a username across
several networks, Sherlock does that search without connecting your account to any service.
