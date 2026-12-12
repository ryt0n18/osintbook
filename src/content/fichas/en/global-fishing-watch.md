---
titulo: "Global Fishing Watch"
descripcion: "Map of fishing activity and sea traffic built from AIS and satellite data. Useful for studying fishing grounds and marine protected areas."
actualizada: 2026-12-12
---

## What it is and what it's for

Global Fishing Watch is a non-profit platform that maps vessel movements using AIS transponder data and satellite
imagery. The map marks which boats appear to be fishing, where and when, and lets you filter by vessel type, flag or area.

In an investigation it helps you study illegal or unreported fishing, check whether a protected area sees activity, or
follow a port's patterns across a year. Journalists and conservation teams use it often.

As with any location data, remember that vessels belong to people and companies. The data helps you understand activity;
on its own it does not prove that anyone broke the rules.

## Installation

Nothing to install. Open the map in your browser. Chrome or Firefox work best, because the map needs WebGL. A free account
lets you save views and use some advanced features. The site also offers APIs and downloadable datasets for people who
work with code.

## Worked example

You want to review fishing activity in a sample marine protected area. As a general case, with no specific vessels:

1. Open the map and turn on the fishing activity layer (the areas where the data indicates fishing).
2. Set the date range with the timeline control at the bottom, for example one quarter.
3. Select the protected area and note the months with the most activity.
4. Record your conclusions without naming any vessel: the question is the area, not the boat.

We show no output, because the map changes with each date range and a screenshot could identify real vessels.

## Requirements and limits

- AIS data depends on the vessel transmitting its position. Some boats switch their transmitter off, which shows as a gap.
- The "fishing" label is a calculation from the data, not a direct observation, so it can be wrong.
- Data has a delay; the most recent positions may not be available yet.
- The APIs have their own documentation and access conditions, which are worth reading before you use them.

## Common errors

- **The map does not load**: WebGL is disabled in your browser. Enable it in the settings or try another browser.
- **No vessels appear in an area**: there may be no AIS coverage there, or the date range may be too short.
- **A vessel is labelled as fishing when it is not**: the label is statistical. Check other sources before publishing
  anything.

## Alternatives

VesselFinder tracks AIS for specific ships, and is better suited to finding one vessel by name or identifier. For
geographic context and protected-area boundaries, OpenStreetMap complements the map well.
