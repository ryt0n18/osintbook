---
titulo: "Tinfoleak"
descripcion: "Analyses the public activity of a Twitter/X account: apps, devices, places and hashtags. Web service and Python program, no longer maintained."
actualizada: 2026-12-12
---

## What it is and what it's for

Tinfoleak is an open-source project (CC-BY-SA-4.0 licence) by Vicente Aguilera Díaz for extracting and organising the
public data of Twitter/X. It comes in two forms that share the same idea: the `tinfoleak.py` program, which runs on your
machine, and the tinfoleak.com website, which produces a report and sends it by email. Both start from a username,
geographic coordinates or a keyword, and look for patterns: which apps the account posts from, where, and which hashtags
and mentions it uses.

In a legitimate investigation it shows what your own account reveals: which devices and apps appear, whether your
photos carry metadata, and whether the locations of your posts say more than you intended. The website describes
itself as free on its own page; the program is free software.

The risk is high. A report can place a person in a location from their posts and photos. It is one of the tools with the
greatest capacity to profile someone, so this entry only covers your own account.

## Installation

The program is written for Python 2.7. The README gives these commands for Debian or Ubuntu:

```bash
sudo apt install python-pip python-dev build-essential python2.7-dev python-pyexiv2 python-openssl
sudo pip install --upgrade pip
sudo pip install --upgrade virtualenv
sudo pip install --upgrade tweepy
sudo pip install --upgrade pillow
sudo pip install --upgrade exifread
sudo pip install --upgrade jinja2
sudo pip install --upgrade oauth2
```

Then edit `tinfoleak.conf` and fill in the four OAuth keys (`CONSUMER_KEY`, `CONSUMER_SECRET`, `ACCESS_TOKEN` and
`ACCESS_TOKEN_SECRET`) of a developer app on X, and run `tinfoleak.py`. The website needs nothing installed: go to tinfoleak.com.

## Practical example

Scenario: you want to review your own account, to see what leaves it when someone analyses it.

1. Create a developer app on X and copy the four keys into `tinfoleak.conf`. Do not share them anywhere.
2. Run `tinfoleak.py` and enter your username.
3. When the analysis finishes, review the devices and applications sections: they show which programs you post from.
4. Look at the map of places. If it reveals your city or your routine, delete the geotags on your posts.
5. Before you upload photos, remove their metadata (location and camera model).

There is no sample output: the steps describe the procedure, and no account was analysed.

## Requirements and limitations

- A developer account on X for the OAuth keys. The README links to older Twitter documentation; today the keys may be obtained differently.
- Python 2.7, which is no longer supported. With Python 3 the `tinfoleak.py` file does not run: it fails with a tab-indentation error.
- The last repository change dates from February 2019. Anything that depends on the X API may no longer work.
- The website does not publish prices or detailed terms of use, and its privacy policy link has no visible content.

## Common errors

- **`TabError` or `SyntaxError` when running**: you are using Python 3. The project needs Python 2.7.
- **Authentication error**: check the four keys in `tinfoleak.conf`, one by one, with no extra spaces.
- **Little or no data**: the X API has changed since the project was written. Without a current API, the program cannot fetch the information.

## Alternatives

To analyse an X account without programming, the website is the most direct option. If you want to see which other
networks a username appears on, Sherlock covers more ground. For photo metadata, ExifTool reads it directly, without
linking it to any account.
