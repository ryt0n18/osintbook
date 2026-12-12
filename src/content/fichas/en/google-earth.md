---
titulo: "Google Earth"
descripcion: "Google's virtual globe with satellite and aerial imagery: historical views with the timeline, on the web, on mobile and in the Pro desktop app."
actualizada: 2026-12-12
---

## What it is and what it's for

Google Earth shows the Earth with **satellite and aerial imagery**, terrain and, in many areas, 3D buildings. You can
use it in the browser (`earth.google.com/web`), in the mobile app, and in the desktop version **Google Earth Pro**,
which adds measuring and export tools.

In an investigation it helps to:

- **Verify a location**: check that a photo matches the terrain, streets or buildings it claims to show.
- See **how an area changed** with historical imagery: construction, demolition, new roads or vehicles parked on
  another date.
- Measure distances and areas, and study building **shadows** on a given date, which helps date an image.

Bellingcat's toolkit recommends the desktop version for open-source research. It is a viewing tool, not a live feed.

## Installation

The web version needs nothing installed. For desktop, Google publishes installers for Windows, macOS and Linux (on
Linux, `.deb` and `.rpm` packages) on its versions page, `google.com/earth/versions`. On iPhone and iPad it is in the
App Store, and on Android in Google Play; search for "Google Earth".

According to that official page, the desktop download is currently version 7.3 and the desktop version will no longer
be available for download from **25 June 2027**. Install it before then if you need it.

## Practical example

A photo of a building reaches you, and you want to confirm the city where it was taken and whether the facade looks
the same as two years ago:

1. Open Google Earth in the browser and search for the place name, or enter coordinates if you have them.
2. Turn on the **timeline** from the top toolbar: a slider appears with the dates of available imagery. Not every
   area has many dates.
3. Move the slider to the date you need and compare the same view. Note the date of each image.
4. Look for details that confirm the location: the shape of a junction, a building facade, the line of a river or the
   vegetation.
5. If you need to match the photo to a specific time of day, the shadow tool in the Pro version helps you check it.

We did not run this on the test machine: the app is visual, so no output is shown; these are the steps.

## Requirements and limitations

- The web version works in the browser without an account. The desktop version is free, according to Google.
- Imagery dates depend on each area: some places have many dates, others only one.
- Imagery is not real time; a capture can be months or years old.
- The 3D building models are not historical: they do not reflect the date you pick on the timeline.
- For some layers or for Pro on Linux, check the requirements for your distribution in Google's help.

## Common errors

- **The timeline does not appear** → make sure the view is in 3D and that the area has historical imagery. The option
  is in the top toolbar; if it is missing, that area has no further dates.
- **The photo does not match the imagery** → the capture may be from another date or the angle may differ. Try several
  dates before ruling out the location.
- **The desktop download is unavailable** → check the version Google lists on its official page; older downloads may
  no longer be offered.

## Alternatives

Google Maps includes Street View, which offers street-level photos that Google Earth does not provide in the same way.
For open maps and data queries, OpenStreetMap is a free alternative. For publicly accessible satellite imagery with
older dates, USGS EarthExplorer is another option.
