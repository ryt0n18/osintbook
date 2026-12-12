---
titulo: "Swisscows"
descripcion: "Swiss web search engine that states it uses no cookies and builds no user profiles, with a family-friendly filter. Handy for private searching."
actualizada: 2026-12-12
---

## What it is and what it's for

Swisscows is a **web search engine** run by Swisscows AG, a company based in Egnach, Switzerland. Its privacy policy says it uses no cookies or other tracking techniques, builds no user profiles and stores only the minimum data, anonymised, to run the service. According to its website, it works with Brave for its results. It offers web, image, video and music search.

Two traits set it apart from other search engines:

- **Privacy**: designed so your queries aren't tied to a profile of you.
- **Family-friendly environment**: according to its website, it guarantees a search environment free of violent and pornographic content.

In OSINT it helps you start from a "clean" position, with no history or personalisation, and to cross-check the results of other search engines.

## Installation

Nothing to install: use the website (https://swisscows.com/en). You can make it your default search engine: the site shows, below the search box, how to do it in each browser. You can also start a search straight from an address:

```text
https://swisscows.com/en/web?query=your+search
```

## Practical example

Scenario: you want to see what is published about your association (`example.org`) without the query mixing with your personal history.

1. Open https://swisscows.com/en.
2. Type the association's name in quotes and press Enter. You can also go straight to `https://swisscows.com/en/web?query=%22example.org%22`.
3. Look at the Web, Images and Video tabs to see the different kinds of result.
4. Repeat the search in another search engine and compare. Any result that shows up in one and not the other deserves a second look.
5. Note the relevant addresses and save them with the date of the search.

Results are loaded with JavaScript from the site itself, so the steps are described here without sample output.

## Requirements and limitations

- No account needed.
- The family-friendly filter **trims results**. For some topics it may hide relevant information; don't use it as your only source.
- Results depend on its collaboration with Brave, rather than a full index of its own.
- Not building profiles doesn't make you invisible to your internet provider or to the pages you visit afterwards.
- The company offers other services (email, VPN, messaging, cloud); this entry covers only the search engine.

## Common errors

- **An advanced search that works in another engine behaves differently** → each engine has its own operators. Try phrases in quotes.
- **Results that appear in another engine are missing** → it could be the family filter or the index. Cross-check with another one.
- **You want it as your default engine but don't know how** → follow the per-browser instructions the site shows below the search box.

## Alternatives

Swisscows is a general-purpose engine: good for a first look. To search the **code** of websites rather than their visible content, see PublicWWW; to look up an IP or exposed infrastructure, Shodan.
