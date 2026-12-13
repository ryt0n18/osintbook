---
titulo: "Osintgram"
descripcion: "Local panel that gathers public Instagram account data: followers, hashtags, locations and posting times. Use it to review your own profile."
actualizada: 2026-12-12
---

## What it is and what it's for

Osintgram is an open-source tool (GPL-3.0 licence) that collects the public information of an Instagram account and
lays it out in a panel. Since version 2.0 it is driven from a web interface that runs on your own machine, at
`127.0.0.1`. It has 29 lookups grouped into profile, network, content and contacts.

In a legitimate investigation it shows what a public profile reveals about itself: its bio and links, where its posts
were geotagged, when it publishes and which accounts it interacts with. Its most useful use is defensive: review your
own account to see how much can be inferred from it from the outside.

The risk lies in what it returns. Many lookups concern other people: followers, tagged users, or public emails and
phone numbers of contacts. That data can also be used to profile someone, so the project asks you to use your own test
accounts and to handle results under data-protection law.

## Installation

You need Python 3.10 or later. From the project folder, install the dependencies and start the web interface:

```bash
pip install -r requirements.txt
uvicorn src.web.app:app --host 127.0.0.1 --port 8000 --reload
```

Then open `http://127.0.0.1:8000`. The project also offers `make run` and, with Docker, `docker compose up --build`.

You need a data backend. You can paste a HikerAPI key on the start panel (a paid service), or use your own Instagram
account through instagrapi, which is free but can end up restricted. Keys and credentials are stored in
`config/credentials.ini`, which is git-ignored: never commit it.

## Practical example

Scenario: you want to know what a stranger sees when they look at your profile. Use your own account or a test account
you created for this. In the example, the profile queried is `osintbook_demo`, a fictional name.

1. Start the server and open `http://127.0.0.1:8000`.
2. Paste your HikerAPI key, or choose the instagrapi backend with your test account.
3. In base mode, tick the **Profile** lookups (bio, links, counters) and run them for `osintbook_demo`.
4. Check the output. If the bio shows a public email or phone number, consider removing it.
5. Before running **Contacts** or **Network** lookups, read the cost estimate the panel shows: each lookup costs money.

There is no sample output: the example describes the steps, because Instagram was not queried with a key or an account.

## Requirements and limitations

- It only sees public accounts. Private profiles cannot be queried.
- With HikerAPI every lookup has a cost. The panel calculates it before running.
- With instagrapi you use a real Instagram account, which can be restricted. The README advises against using your main account.
- The web interface has no authentication. It is meant for your own machine: do not expose it to a network.
- AI mode is optional. It needs Ollama and a model of about 4.7 GB (`llama3.1:8b`).

## Common errors

- **Missing modules at startup**: install the dependencies inside a virtual environment with `pip install -r requirements.txt`.
- **The page does not load on port 8000**: another program is using that port. Change `--port` in the command.
- **The HikerAPI key is rejected**: the panel checks it before saving. Make sure it belongs to your account.
- **No data appears**: the profile is private or does not exist. This tool cannot read private profiles.

## Alternatives

For a quick look at how a public profile appears, with nothing to install, a web viewer such as Inflact Instagram
Viewer covers part of the job. Osintgram makes sense when you want network and content analysis in one panel and you
are ready to set up a data backend. To check where the same username appears on other websites, look at Sherlock or Maigret.
