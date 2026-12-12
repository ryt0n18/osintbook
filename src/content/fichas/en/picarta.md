---
titulo: "Picarta"
descripcion: "AI tool that estimates where a photo was taken from its visual content, without metadata. Freemium; full results need an account."
actualizada: 2026-12-12
---

## What it is and what it's for

Picarta is a web service that tries to work out where a photograph was taken. It analyses the visual content of the image (architecture, landscape, vegetation, signs) and proposes likely cities and countries, with GPS coordinates and a confidence level shown on a map. It does not need the photo to keep its EXIF data or the camera's location.

In an investigation it helps you check an image. If you have a photo you doubt, for example one circulating with a location that does not add up, you can see whether what it shows fits that place. It is an estimate, not proof: treat it as one more lead and confirm it with maps and other sources.

## Installation

There is nothing to install. You use it in the browser from [picarta.ai](https://picarta.ai), on a computer or a phone. To get the full result, with coordinates, you need an account with searches left. Without an account the site shows a preview of the most likely cities and countries.

Picarta also offers an API for developers, with its own repository. This page focuses on the website.

## Practical example

Suppose you want to check where a photo of a street in your neighbourhood was taken before you publish it. Steps, following the official guide:

1. Go to picarta.ai and click *Upload a Photo*, or drag the file onto the upload box. You can also paste an image link. It accepts JPG, PNG, WEBP, HEIC, TIFF and DNG.
2. Under *Where should we look?* choose *Focus on a country* if you have an idea of the country. You can add a short description under *Additional context*, for example "a street of low houses in a coastal town".
3. Pick the country and, if you want to narrow it down, a region.
4. Click *Draw search circle*, press the centre of the area and drag to set its size. A single tap draws a 10 km circle; the maximum radius is 25 km.
5. Click *Find photo location* and review the matches on the map.
6. Compare each candidate with a real map: look at the shape of the streets, the type of buildings and the signs. If the photo has shadows, [SunCalc](https://www.suncalc.org) can show whether the time of day fits.

This page has no output: the steps are the ones in the official guide. Before uploading an image, think about what it shows. If it contains identifiable people, their homes or number plates, do not upload it to an external service without the permission of the people in it.

## Requirements and limitations

- An account is needed to see the coordinates. Searches use up credits; according to the guide, unsuccessful searches do not cost any.
- When you upload an image you accept the service's terms of use and privacy policy. The image leaves your device and is processed on the service.
- It works best with outdoor scenes: buildings, landscapes, streets. Indoor shots or very generic photos give poor results.
- It is a probabilistic estimate with a confidence level. A match on the map does not prove where the photo was taken.

## Common errors

- **No results appear** → the guide suggests drawing a larger circle in the same area, or trying a different area. You can repeat the search without losing credits.
- **You only see cities and countries, not coordinates** → you need an account with searches left to see the full result.
- **The photo does not load** → check that the format is one of the supported ones; if the photo comes from a link, try uploading the file instead.
- **Results do not match what you see** → change the search area or add context in the description. A smaller area does not always improve the result.

## Alternatives

If what you have is a video, the geotag search in [YouTube Geofind](https://mattw.io/youtube-geofind/) starts from a different clue: videos that already carry a location. To check the time of day and the sun's position in the scene, [SunCalc](https://www.suncalc.org) is a common companion. Picarta is the choice when you only have the image and need a first hypothesis about the place.
