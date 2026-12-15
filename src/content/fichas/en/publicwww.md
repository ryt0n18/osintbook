---
titulo: "PublicWWW"
descripcion: "Search engine for web page source code: find which sites use a given HTML, JavaScript or CSS snippet, an identifier or a specific technology."
actualizada: 2026-12-12
---

## What it is and what it's for

PublicWWW is a **search engine for the source code of websites**. Google indexes what you see on a page; PublicWWW indexes what is *behind* it: the HTML, JavaScript and CSS. According to its home page it has over a billion pages indexed and lets you search for any alphanumeric snippet, signature or keyword inside that code.

That lets you ask questions a normal search engine can't answer:

- Which other sites use **the same analytics or advertising ID**? Sites sharing one often have the same owner.
- Who has **copied my site's code**, for instance to build a phishing clone?
- Which sites use a **specific library or platform** in a version that now has a flaw?
- Which sites link to or mention my brand in their code?

The home page also shows "similar to" queries for a site (`like:`), per-country queries (`site:de`) and regular expressions. Results are sorted by site popularity.

## Installation

Nothing to install: it is a website (https://publicwww.com/). Its home page also lists an API for developers and an MCP server for AI assistants.

## Practical example

Scenario: you run the website of a non-profit (`example.org`) and fear someone copied its donation page. Your page has a unique string in its code, for example the ID of your form, `donaciones-demo-4821`.

1. Open PublicWWW and type the string in quotes into the search box:

   ```text
   "donaciones-demo-4821"
   ```

2. Look at the result: your own domain should appear. Any **other** domain that shows up is using the same code fragment.
3. To narrow it down, add a country with `site:`, for example `"donaciones-demo-4821" site:de`.
4. Open each suspicious domain and compare. If it is a clone, report it to its hosting provider and warn your donors.
5. Repeat with another string of your own (an image URL, a code comment) to refine.

The service asks for a browser check before showing results, so no real output is included here.

## Requirements and limitations

- According to its home page, sites in the top 1,000,000 by popularity are shown for free; the top 3,000,000 need a sign-up, and the rest a paid plan.
- Up to 1,000,000 results per search depending on your plan, with CSV download.
- It only sees the code the page serves, not what runs on the servers.
- It is an index and may not reflect a page's latest version.
- Two sites sharing an identifier is a clue, not proof of the same owner: identifiers can be copied.

## Common errors

- **No results** → the string is too specific or contains special characters. Try a shorter piece in quotes.
- **Thousands of useless results** → the string is too common (for example `jquery`). Use something unique to the page you are after.
- **Small sites don't show up** → the less popular ones are only shown on paid plans.

## Alternatives

NerdyData does something very similar, more geared to lists of companies by technology. If you want to analyse **one specific page** (what it loads, which domains it calls), urlscan.io is more direct. For code repositories rather than web pages, see searchcode.
