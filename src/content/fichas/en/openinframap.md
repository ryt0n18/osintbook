---
titulo: "OpenInfraMap"
descripcion: "Open map of electricity, telecom, gas and oil networks, built from OpenStreetMap data. Free and open source."
actualizada: 2026-12-12
---

## What it is and what it's for

OpenInfraMap (Open Infrastructure Map) shows infrastructure: power lines, substations, telecom networks, gas and oil
pipelines. It is built from OpenStreetMap data, the open map the community edits, and its code is published on GitHub
under the BSD-3-Clause license.

In an investigation it helps you to:

- Understand how the electricity or communications network of an area is organised.
- Check whether a known piece of infrastructure appears in OpenStreetMap or is missing.
- Tell transmission lines from distribution lines, based on the map's tags.

## Installation

Nothing to install: use it at openinframap.org. If you want to host your own copy, the code is in the
openinframap/openinframap repository on GitHub.

## Practical example

You want to see whether the high-voltage lines crossing the Sierra de Guadarrama, north of Madrid, appear in OpenStreetMap.

1. Open openinframap.org and move the map to the Sierra de Guadarrama. If you already have an OpenStreetMap link for that area, change the domain to openinframap.org to reach the same spot.
2. Look at the power line routes. According to OpenStreetMap tags, transmission lines are marked `power=line` and distribution lines `power=minor_line`.
3. Open the same spot on OpenStreetMap and check whether the data matches.
4. Note the date of your check. The data changes whenever someone edits it.

No output is shown: the map changes with each edit to OpenStreetMap, so these are the steps only.

## Requirements and limitations

- It needs an internet connection and a browser with JavaScript enabled.
- The data is collaborative. It may be incomplete or outdated, and a line may be classified wrongly.
- Energy and telecom networks are sensitive infrastructure. Use the map to understand a territory, not to find weak points or plan damage.

## Common errors

- **The area is empty** → it may not be mapped in OpenStreetMap yet. Check the base map at openstreetmap.org.
- **You cannot tell whether a line is transmission or distribution** → check the element's tags in OpenStreetMap; the map uses them to colour lines.
- **The page stays blank** → enable JavaScript in your browser and reload the page.

## Alternatives

OpenStreetMap shows the full map, not only infrastructure. Overpass Turbo lets you query the same data with your own
filter when you need a specific element.
