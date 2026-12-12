---
titulo: "WhatsApp-OSINT"
descripcion: "Terminal script that queries public WhatsApp data for a phone number: photo, Business account or privacy settings. Needs a RapidAPI key."
actualizada: 2026-12-12
---

## What it is and what it's for

WhatsApp-OSINT is a terminal script written in Python. It queries a third-party API hosted on RapidAPI to get the
visible data of a WhatsApp number. The menu has six lookups: profile photo, user status, Business account verification,
linked-device information, full information and privacy settings. The script only sends the number and prints the
answer; the data comes from the API.

The useful, defensive use is checking what a stranger sees for **your own number**. If the photo, status or privacy
result is not what you have configured, you know what to change. It also shows what someone who has your number saved can see.

The risk lies in the data. A number that belongs to someone else is personal data about that person, and the photo or
status can reveal a lot. Querying third-party numbers without a legitimate reason is an invasion of their privacy.

## Installation

The README gives these steps (on Windows, replace `cp` with `copy`):

```bash
git clone https://github.com/kinghacker0/whatsapp-osint
cd whatsapp-osint
pip3 install -r requirements.txt
cp .env.example .env
```

Then open `.env` and replace the example value with your key:

```
RAPIDAPI_KEY=your_key_here
```

To get a key, the README asks you to choose a plan on the API page on RapidAPI (it mentions the Basic plan) and copy
the API Key from your account. Finally, run the script with `python3 whatsapp-osint.py`. On Windows the command is usually `python`.

## Practical example

Scenario: you want to check your own number. Always use your own number. No sample output is shown, because the API
was not queried with any number or key.

1. Start the script and choose option **6** (Privacy Settings) to see what privacy configuration the API returns.
2. Choose option **1** (Profile Photo) and check what someone who does not have you saved would see. If the photo is one
   you do not want to show, change the visibility in the app's privacy settings.
3. Use option **2** (User Status) to see the status. If it contains personal details, edit it.
4. Repeat a query only after you change a setting, so you do not spend the key's quota.

## Requirements and limitations

- You need a RapidAPI key. Prices and whether a free plan exists could not be checked; review the API page before you start.
- Python 3.8 or later, plus the `requests`, `python-dotenv` and `colorama` libraries.
- The README declares an MIT licence, but the repository does not include a LICENSE file.
- The last repository change dates from October 2025.
- The README does not document each field the API returns: what you receive depends on RapidAPI's response.

## Common errors

- **The API rejects the key**: check that `.env` contains `RAPIDAPI_KEY=` followed by the full key, and that the chosen plan is active.
- **`cp` is not recognised on Windows**: use `copy .env.example .env`.
- **No photo appears**: the tool reports when the photo is hidden or missing. That is not a script error, and it proves nothing by itself.
- **Number rejected for its format**: enter it with the country code and without spaces, as the script's menu indicates.

## Alternatives

To check whether a number is active, which carrier it uses and whether it has been ported, HLR Lookup gives network
data, without a name or photo. To identify who is calling, Hiya shows the name and call reason its database links to a
number. Neither covers what this tool does: if you need the photo or the privacy configuration, this is the one that retrieves them.
