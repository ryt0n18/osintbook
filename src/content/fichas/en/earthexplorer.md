---
titulo: "EarthExplorer"
descripcion: "USGS search tool for satellite and aerial imagery such as Landsat: search by area and date, and download with a free account."
actualizada: 2026-12-12
---

## What it is and what it's for

EarthExplorer is the geospatial data search tool of the **United States Geological Survey (USGS)**. It lets you search
for satellite imagery (such as the Landsat series) and aerial imagery, and download it. It is not a map: it is a catalogue
of scenes with their date, area and cloud cover.

In an investigation it helps to:

- Get **satellite imagery from earlier dates** for an area, to see how the terrain has changed.
- Check the **state of an area on a specific date**, for example to compare a video or photo with what the satellites
  recorded that day.
- Measure changes in **construction, fires or deforestation** by comparing scenes from different years.

It is a US public service, so its data covers the whole world, but availability depends on the satellite and the area.

## Installation

Nothing to install. You use it in the browser at `earthexplorer.usgs.gov`. For large downloads, the USGS also offers a
bulk download application that runs in the browser.

## Practical example

You want to see how an area changed between two dates, for example a new road in a sample location:

1. Open EarthExplorer and define the area: you can type a place name or coordinates, or draw the area on the map.
2. Set a date range, for example 2018 to 2024, and filter by cloud cover. A scene full of clouds is no use for comparing
   the ground.
3. Review the results. Each scene shows its date and a preview.
4. Sign in to download. If you have no account, register with your own details; registration is free.
5. Open the two scenes in an image viewer or a GIS and compare the same area.

We could not run the search with an account, because downloading requires registration; so no output is shown here,
and these are the steps.

## Requirements and limitations

- You can search without an account, but **downloading and ordering scenes requires signing in**. Registration is free
  and must use your own details; do not use someone else's data to create one.
- Landsat scenes are large, several hundred megabytes each. Plan your disk space.
- Imagery availability depends on the satellite, the area and the date. Some areas have few cloud-free scenes.
- It is a government service with its own terms of use; read them before publishing imagery.

## Common errors

- **No results appear** → widen the date range or raise the cloud-cover limit. An area may have few cloud-free scenes.
- **You can see a scene but cannot download it** → you need to be signed in.
- **A download stops partway** → scenes are large. Use a stable connection or the bulk download application.
- **The images do not look like Google Earth's** → they come from different satellites, with different resolution,
  angle and date. Do not expect the same sharpness.

## Alternatives

Google Earth has historical imagery for many areas with a simpler interface, although it does not give direct access to
the original scenes. OpenStreetMap helps locate places and streets, but does not offer older satellite imagery.
