---
titulo: "Google Alerts"
descripcion: "Free Google service that emails you when new content appears about a topic, a brand or your own name."
actualizada: 2026-12-12
---

## What it is and what it's for

Google Alerts emails you when Google finds new content matching a search you saved. It is a cheap way to **monitor**
something without repeating the search by hand.

Defensive and research uses:

- Learn when **your** name, company, domain or brand is mentioned.
- Follow a topic (a vulnerability, a campaign, an industry) as news comes out.
- Spot new content from a specific site (with `site:`).

## Installation

Nothing to install, but you need a Google account: go to [google.com/alerts](https://www.google.com/alerts) and sign
in. Creating an account is up to you.

## Practical example

Case: you want to know when someone mentions your domain `example.com` or your project.

1. Go to [google.com/alerts](https://www.google.com/alerts) signed in to your Google account.
2. Type the search: `"example.com" -sale` (exact phrase plus an excluded word).
3. Click **Show options** and choose:
   - **How often**: as-it-happens, at most once a day, or at most once a week.
   - **Sources**: automatic, news, blogs, web, video, books, discussions or finance.
   - **Language** and **region**.
   - **How many** results.
   - **Deliver to**: the account that receives the alerts.
4. Click **Create Alert**.
5. Repeat with another search, for example `site:example.org "example.test"`, to watch a specific site.
6. When the first alert arrives, check for noise and adjust the frequency or the quotes.

Creating an alert requires signing in, so no output is shown here; these are the steps.

## Requirements and limitations

- It only reports what Google's search indexes, and doesn't promise to be exhaustive.
- Delays and missed alerts happen; don't use it as the only monitoring for anything critical.
- Searches follow [Google search rules](https://support.google.com/websearch/answer/2466433): quotes, `-`, `OR`
  and `site:`.

## Common errors

- **Too much noise** → switch from "as-it-happens" to "once a day" and quote phrases.
- **Nothing arrives** → check your spam folder, and that the search isn't so strict it never matches.
- **Results in another language** → set the language and region in the options.

## Alternatives

To look at news on demand, see Google News. To see how a page used to look, use the
Wayback Machine.
