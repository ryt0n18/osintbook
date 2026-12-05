---
titulo: "SunCalc"
descripcion: "Work out the sun's position and shadow length for any place and date, and use it to estimate what time a photo was taken."
actualizada: 2026-12-05
---

## What it is and what it's for

SunCalc is a website that draws the **sun's path** over a map for a given place and day: when it rises and sets,
how high it is above the horizon and which direction its light comes from. Give it an object's height and it also
shows **how long its shadow is** and where it points.

In OSINT it is used for **chronolocation**: estimating when a photo or video was taken from its shadows. If you know
where an image was shot, the direction and length of the shadows give away the approximate time of day, and
sometimes the season. It also helps with **geolocation**: a shadow pointing one way tells you which way the camera
was facing, which rules places out.

- **Altitude**: the sun's height above the horizon, in degrees (0° is the horizon, 90° is straight overhead).
- **Azimuth**: the direction the sun is in, in degrees from north (90° east, 180° south, 270° west). The shadow
  points the opposite way.

It is maintained by Torsten Hoffmann, who also runs MoonCalc for the Moon. It's free, funded by ads and donations.

## Installation

Nothing to install and no account needed: open [suncalc.org](https://www.suncalc.org), find the place on the map
and set the date and time at the top.

To save or share a query, the page address stores everything in this format, as described in the
[author's documentation](https://www.torsten-hoffmann.de/apis/suncalcmooncalc/link_en.html):

```text
https://www.suncalc.org/#/latitude,longitude,zoom/YYYY.MM.DD/HH:MM/object_height/map_type
```

The map type is a number: `0` OpenStreetMap, `1` Esri satellite, `2` OSM Humanitarian, `3` Esri streets.

## Practical example

We're sent a photo of Puerta del Sol, the main square in Madrid, captioned "taken at sunset on 21 June 2026". It
shows a lamp post about 2 m tall whose shadow is a bit under one and a half times its height, pointing west.

We open SunCalc with the place, the date, an evening time and a 2 m object:

```text
https://www.suncalc.org/#/40.4169,-3.7036,17/2026.06.21/18:00/2/1
```

What we got (Madrid local time, summer time):

```text
18:00 → altitude 40.58°, azimuth 267.64° (sun in the west), 2.34 m shadow pointing EAST
10:00 → altitude 34.25°, azimuth 86.98° (sun in the east),  2.94 m shadow pointing WEST
Sunrise 06:44 · sunset 21:48
```

In the evening the shadow would point east. In the photo it points west and is almost 1.5 times the post's
height, which matches **around 10 in the morning**. So the caption is wrong. To narrow it down, drag the time
slider until the shadow on the map matches the photo in both direction and length.

The menu also has **Reverse Calculation**: enter the sun's altitude and azimuth and it returns the dates and times
when they occur at that spot.

## Requirements and limitations

- You need to know **where** the photo was taken. Geolocate the image first, then use SunCalc.
- Shadow measurements only hold on **flat ground** with vertical objects. Slopes, steps and camera perspective
  distort them.
- Work with **ratios** (shadow ÷ height) measured within the photo, not centimetres on your screen.
- The same shadow occurs on **two dates** a year, one on each side of the solstice. If you don't know the day, you
  get two possible answers.
- Overcast days don't cast sharp shadows, so the technique won't work.
- The site shows ads and asks for consent to advertising cookies on arrival: you can adjust that under "Manage options".

## Common errors

- **The time is off by an hour or two** → SunCalc uses the time zone of the place on the map, including daylight
  saving. Check the zone shown next to the time before comparing it with the photo's timestamp.
- **The shadow points the wrong way** → azimuth is the direction *of the sun*. The shadow is the opposite (add or
  subtract 180°).
- **No time matches** → check the height you entered. If you don't know how tall the object is, compare ratios with
  something of known size, like a door or a person.
- **A shared link opens somewhere else** → the address got cut off when copied. Make sure it includes everything
  after `#/`.

## Alternatives

SunCalc is the go-to for working out shadows by hand because it puts the map, the sun's path and the shadow length
on one screen. If you know the date and time but not the place, some tools work the other way round and suggest
regions of the world where that shadow is possible. For the Moon, use MoonCalc by the same author.
