---
titulo: "Wayback Imagery"
descripcion: "Esri's satellite imagery archive with versions of its world map since 2014. Useful to see how a place changed over the years."
actualizada: 2026-12-12
---

## What it is and what it's for

Wayback Imagery is the historical archive of World Imagery, the satellite and aerial imagery map published by Esri.
Each version shows how that map looked on the date its imagery was published. According to the app's own description,
the archive goes back to 20 February 2014.

In an investigation it helps you to:

- See how a place changed, such as a construction site, a new building or a burned area, between two dates.
- Compare two versions of the same spot to see what disappeared or appeared.
- Narrow down when an image or photograph could have been taken, and check that against other sources.

## Installation

Nothing to install: open it in a browser at livingatlas.arcgis.com/wayback. Using it inside ArcGIS Pro or ArcGIS
Online works differently; this page covers the web app only.

## Practical example

You want to know when an industrial estate, the fictional `Polígono de Ejemplo`, was built on the edge of a city.

1. Open the Wayback Imagery web app and search for the area by name.
2. In the list of versions on the side, pick one from before the works and one from after.
3. Use the comparison mode, which places the two versions over the same spot with a slider.
4. Note the publication date of each version and the first version where the building appears.

No output is shown: the example describes the steps. The result depends on the area and on the versions available.

## Requirements and limitations

- It needs an internet connection and a browser.
- The date each version shows is its publication date. The capture may be earlier, sometimes by months.
- It is satellite or aerial imagery, not street-level. For building facades, use a street-level service.
- Not every area is updated at the same time, so two versions can look the same even when time has passed.

## Common errors

- **Two versions look identical** → the imagery did not change between those dates. Try a version further apart in time.
- **The date does not match a photograph** → treat the publication date as a limit: the capture is earlier or on that day.
- **You cannot find the area** → search with a broader name or with coordinates.

## Alternatives

Google Earth also offers imagery from different years. Compare the dates from both services before drawing conclusions,
because each one publishes its versions under its own criteria. Wayback Machine does not do this job: it archives web pages, not satellite images.
