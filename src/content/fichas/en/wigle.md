---
titulo: "WiGLE"
descripcion: "Collaborative database of Wi-Fi networks with their locations. Useful for studying your own network's reach, but it exposes data tied to homes."
actualizada: 2026-12-12
---

## What it is and what it's for

WiGLE (Wireless Geographic Logging Engine) is a database of wireless networks. It is built from observations that users
submit with an app or a logging program that records signals and their GPS position. For each network it stores the name
(SSID), the device identifier (BSSID), the encryption type and where it was seen, and shows them on a map.

In an investigation it helps you see which networks existed in an area on a given date, study the wireless coverage of
a place, or check the encryption used by access points in a public area. Security researchers and network analysts use
it often.

The risk is high, and this entry treats it carefully. An SSID and its location can reveal where someone lives or
works. Use WiGLE to understand networks in public places or to check your own. Do not search for other people's network
names to work out where they are.

## Installation

Nothing to install to browse the map: open the website. To search with more options and to upload data, you need a free
account. There is also an Android app that records the networks it detects with the phone's GPS and uploads them to the
database.

## Worked example

You want to check which Wi-Fi networks appear in a public square, such as Madrid's Puerta del Sol:

1. Open the basic search map and centre the view on the square.
2. Use the map filters (possible free or commercial networks, and those discovered by you or by others).
3. Review the encryption statistics over time to see how the networks in the area have changed.
4. Note your conclusion without identifying any specific network.

To check your own network, search its exact name. If it appears, you know anyone can look it up. We show no output,
because any real result could belong to a home.

## Requirements and limits

- Searching and uploading need an account. The API has its own documentation and usage limits.
- The data depends on what someone recorded, where and when. A network that no longer exists can still appear.
- Positions are approximate and may not match the exact spot where a device was.
- The database holds networks that belong to people. Treat it as personal data when you work with it.

## Common errors

- **Your network does not appear**: nobody may have recorded it, or the position may be imprecise. That tells you nothing.
- **The map shows networks that no longer exist**: the data is historical. Compare dates before drawing conclusions.
- **You cannot upload data**: uploads need an account, and the app needs location permission.

## Alternatives

To map mobile phone coverage rather than Wi-Fi networks, OpenCelliD is the right resource. If you need public information
about a place, OpenStreetMap gives the map context without network data.
