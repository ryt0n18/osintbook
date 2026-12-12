---
titulo: "OpenCelliD"
descripcion: "Open database of mobile phone cell towers built by its community. Shows where cells are and helps estimate coverage in an area. Data under CC BY-SA 4.0."
actualizada: 2026-12-12
---

## What it is and what it's for

OpenCelliD is a database of mobile network cells (GSM, CDMA, UMTS, LTE and 5G NR) with approximate positions. It is built
from observations made by volunteers' apps and devices, which record the identifiers of nearby cells together with their
GPS position. The data is published under the CC BY-SA 4.0 licence.

In an investigation it helps you study coverage in an area, check whether a tower is mapped, or run spatial analysis on
telephony data. It is a common resource for spatial analysis projects.

The risk is medium. Tower positions, combined with other data, can help estimate where a phone is, and the data comes
from people who recorded their location. Use the database to study infrastructure and coverage, not to locate anyone.

## Installation

Nothing to install to view the map: open the website and search for an address or coordinates. To download data or use
the API you need a free account; developers must create an API key.

## Worked example

You want to study coverage at a sample public square, Madrid's Puerta del Sol, using the coordinates `40.4168, -3.7038`:

1. On the website, enter the coordinates in the place search box.
2. Turn on the cell and coverage layers on the map.
3. Count how many cells appear within a radius of a few hundred metres.
4. Note that the markers are estimated locations, not confirmed tower sites.

If you use the API, a lookup by cell follows the same principle: network identifiers and an estimated position. We show no
output, because a specific cell in a populated area can be linked to people.

## Requirements and limits

- Markers are estimates. Several cells can belong to the same physical tower.
- Coverage depends on community participation: some areas are well mapped, others are empty.
- The data comes from volunteer measurements and is not always accurate. A study of the data's quality has raised doubts
  about its precision.
- The CC BY-SA 4.0 licence requires attribution and sharing derivative works under the same licence.

## Common errors

- **No cells appear in an area**: the community has not mapped it. That does not mean there are no towers.
- **A tower appears in the wrong place**: positions are estimates. Check them against another source before relying on them.
- **The API returns an authorisation error**: the key is missing or mistyped. Check it in your account.

## Alternatives

To see the Wi-Fi networks of an area rather than mobile telephony, WiGLE is the right resource. For the road network and
buildings around a tower, OpenStreetMap gives the context.
