---
titulo: "Geo Search Tool"
descripcion: "YouTube's web app that finds geotagged videos near a point. It needs your own YouTube Data API key. Open source, no longer maintained."
actualizada: 2026-12-12
---

## What it is and what it's for

Geo Search Tool is an open-source web app that uses the YouTube Data API v3 search to find videos tagged with geographic
coordinates. Put simply, it looks for videos their authors geolocated when uploading them, within an area you choose.

The official repository is on GitHub, under YouTube's organisation, and it states that the tool is not an official
Google product. It is now **archived**: it has had no changes since May 2021.

In an investigation it helps you to:

- Find videos published from a specific area, as long as the author enabled geolocation.
- See what was filmed at a place around a given date, cross-checking with other sources.

## Installation

There is nothing to install: you can open the app from its [web page](https://youtube.github.io/geo-search-tool/search.html),
which the repository links as a live demo.

To search you need **your own YouTube Data API v3 key**. You generate it yourself in the Google console and enter it in the
app. Do not share it or publish it: anyone with the key can use up your quota.

Because the app depends on that key, no output is shown here; these are the steps.

## Practical example

You want to see which geotagged videos exist around a reference point, in this case a square in a fictional city, using
sample coordinates (latitude 40.4168, longitude -3.7038).

1. Open the app and paste your YouTube API key.
2. Enter the coordinates of the point and a search radius, for example 2 km.
3. Run the search and review the list of videos: title, channel and publication date.
4. Open the videos most closely related to the area and check that the place matches what is shown.
5. Note the addresses and dates of the videos you need. A geotagged video does not prove the author was at that point.

## Requirements and limitations

- It is open-source software under the Apache-2.0 licence.
- It needs a YouTube API key. The API has daily quotas; once they run out, the search stops working until the next day.
- It only finds videos that carry geolocation data, and many videos do not.
- The repository is archived. If Google changes the API, the app may stop working without notice.
- It searches public content only. Do not use it to follow specific people.

## Common errors

- **Key or permission error** → check that the YouTube Data API v3 is enabled in your project and that the key is correct.
- **Quota used up** → wait until the next day, or use another key from your own project.
- **No results** → the area has no geotagged videos. Try a larger radius or a nearby point.

## Alternatives

No tool is an exact replacement. To search YouTube without an API key, the platform's own search lets you filter by
location, and to download the videos you find, yt-dlp, which is also in this website, can help.
