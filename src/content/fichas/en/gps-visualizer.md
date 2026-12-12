---
titulo: "GPS Visualizer"
descripcion: "Free web utility that turns an address into GPS coordinates and shows them on a map, including lists of addresses. Needs your own API key."
actualizada: 2026-12-12
---

## What it is and what it's for

GPS Visualizer is a set of web utilities for working with location data. For investigations, its most useful part is the **geocoder**: you give it an address or a place and it returns the coordinates (latitude and longitude), which you can then paste into another map or into your investigation notes.

There are two geocoding tools. The **Quick Geocoder** looks up one address and shows the result on a small map with a centre crosshair you can move to refine the position. The **Multiple Address Locator** processes a list of addresses in one go.

In an investigation it helps turn a written address into a point on a map, and to record the coordinates of the places that appear in a case.

## Installation

There is nothing to install. You use it in the browser at [gpsvisualizer.com](https://www.gpsvisualizer.com). The geocoder needs a free API key from a map provider; the page itself lists which providers it accepts and where to request a key.

## Practical example

Suppose you need to record the position of an example address, "Calle Ejemplo 1, Madrid", in a case report:

1. Open the Quick Geocoder and type the full address, with street, number, city and country.
2. Enter the API key you obtained in the corresponding field.
3. Read the coordinates shown in the "Center" box in the lower-left corner of the map.
4. If the point is not in the right place, move the map until the crosshair sits on the building's entrance and read the coordinates again.
5. For several addresses, use the Multiple Address Locator with the full list. Check each result before you rely on it.

This page has no output: no address has been sent to the service. The result depends on the map provider you use, so exact coordinates may vary.

## Requirements and limitations

- A personal API key from a map provider. The page says it is free and that each provider limits the number of queries per day.
- The coordinates are those returned by the map provider. For a precise point, adjust it by hand on the map.
- It looks up addresses and places, not businesses or people by name: the page itself warns that those lookups do not work.
- It is not a full mapping application; for terrain or satellite imagery, use other maps.

## Common errors

- **The address is not found** → type the full address, with city and country. A business or person's name will not be found.
- **An API key or quota error appears** → check that the key is typed correctly and that you have not exceeded the provider's daily query limit. Try again the next day.
- **The point lands on the next street** → the geocoder returns an approximate point. Move it by hand on the map and note that it is an estimate.

## Alternatives

To check the sun's position in a scene with shadows, [SunCalc](https://www.suncalc.org) calculates it from coordinates and a date. If you have a photo without an address, [Picarta](https://picarta.ai) tries to estimate the place from the image. GPS Visualizer does not find the place for you: it converts an address you already have into coordinates.
