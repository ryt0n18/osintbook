---
titulo: "OpenRailwayMap"
descripcion: "Open map of the world's rail infrastructure, based on OpenStreetMap: tracks, stations, metros and trams. Useful for route planning and network analysis."
actualizada: 2026-12-12
---

## What it is and what it's for

OpenRailwayMap is a map of the world's railway network built on OpenStreetMap data. It shows tracks, stations, metro lines,
trams, funiculars and miniature railways, and colour-codes each segment by type. The project is
free software, with its code published under the GPL-3.0 licence.

In an investigation it helps you see how an area connects to the rail network, spot level crossings or disused lines,
or prepare a map with the rail network as a base layer. The data can also be loaded into GIS programs such as QGIS.

It is a low-risk tool because it does not handle personal data. Keep in mind that the map is only as good as the
OpenStreetMap data behind it, which volunteers maintain. A badly tagged segment will look wrong here too.

## Installation

Nothing to install. Open the map in your browser. To use it inside another website or program, you can add it as a tile
layer in the standard format. The project asks that any map showing its data credits both OpenStreetMap and
OpenRailwayMap.

## Worked example

You want to see whether a station in a sample city is well connected to the regional network:

1. Open the map and search for the city, for example "Zaragoza".
2. Turn on the legend to tell high-speed lines from conventional ones.
3. Follow the tracks leaving the station and check for junctions or crossings.
4. For a closer analysis, add the map to QGIS as an XYZ tile layer.

This example involves no personal data, so nothing needs to be anonymised.

## Requirements and limits

- You need an internet connection to view the map; offline use is not directly available.
- How up to date the map is depends on OpenStreetMap volunteers. A line closed recently may still appear.
- OpenStreetMap data is licensed under the ODbL, so reuse must credit the source.

## Common errors

- **A track shows as active when it is no longer in use**: the data may be out of date. Check the track's tags on OpenStreetMap.
- **Small stations are missing**: the map only shows what is mapped in OpenStreetMap. You can add it yourself if you know the area.
- **The map is slow**: zoom out a little or turn off layers you do not need.

## Alternatives

OpenStreetMap shows the same base of roads and buildings without the detailed rail layer. For satellite imagery and for
comparing how a line has changed over time, Google Earth Pro is a useful complement.
