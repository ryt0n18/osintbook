---
titulo: "Current Location: geotagged photos on a map"
descripcion: "Map site showing geotagged Flickr and Wikimedia Commons photos near a point. Useful for checking places; mind the privacy of other people."
actualizada: 2026-12-12
---

## What it is and what it's for

Current Location shows, on an OpenStreetMap base, geotagged photos from Flickr and Wikimedia Commons, iNaturalist
observations and Wikipedia points of interest near your position or any place you pick. You can filter by date (today,
the last 7 or 30 days, the last year, or a custom range) and change the search radius, which defaults to 1,000 metres.

For OSINT it helps check whether a photo matches a place, see what surrounds a location, or compare an image with the
real environment. It can also show where people took photos in an area, which can be used to locate someone. Use it
for places, not to follow anyone.

## Installation

There is nothing to install. Open current-location.com. The browser will ask for permission to use your location. You
can decline and type a place or coordinates in the search bar instead.

## Practical example

Checking a public place, such as a square:

1. Type "Plaza Mayor, Madrid" in the search bar.
2. Adjust the radius and the date filter to see recent or older photos.
3. Hover over the Commons markers to preview a photo. When you open one, you see its title, author and a link to the
   original.
4. Compare the photo you doubt with others from the area: buildings, signs, perspective. Keep the source link.

## Requirements and limitations

- It only shows photos that authors published with coordinates. Many photos have none.
- Flickr and iNaturalist results depend on the date filter. Commons and Wikipedia results always show.
- Place search uses OpenStreetMap's Nominatim service.
- We did not find a public repository for the project, and the site does not name a specific author.

## Common errors

- **No photos appear** → widen the radius or the date range.
- **The map centres somewhere else** → drag the red marker or double-click the right spot.
- **Location permission is blocked** → allow it from the browser's padlock icon and reload, or search for the place by hand.

## Alternatives

For other maps, Google Maps. For an open map with editable data, OpenStreetMap, which is also the base of Current
Location.
