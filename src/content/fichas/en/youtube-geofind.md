---
titulo: "YouTube Geofind"
descripcion: "Finds geotagged YouTube videos by area, topic or channel and shows them on a map. Free, open source, nothing to install."
actualizada: 2026-12-12
---

## What it is and what it's for

YouTube Geofind is a simple website for finding YouTube videos that carry a **geotag**: a location saved by whoever uploaded the video. Many videos have none, so the tool is mainly useful for filtering the ones that do.

It has three ways to search. By **location**: a point on the map, a radius and a time period. By **topic**: keywords, to check whether those videos carry geotags. And by **channel**: it checks the uploads of one or more channels and shows the geotagged ones on the map.

In an investigation it helps you check a video that claims to have been filmed in a place, or see whether a channel has geotagged videos in a given area. The author presents it as an OSINT tool, and its code is published on GitHub under the MIT licence.

## Installation

There is nothing to install: you use it on the website at [mattw.io/youtube-geofind](https://mattw.io/youtube-geofind/). If you want to run it on your own machine, the repository includes build and run instructions in its `BUILD.md` file.

There are no terminal commands to copy. Results can be viewed on the map and exported to CSV.

## Practical example

Imagine you want to check whether a channel you own, or one you are authorised to review, has published videos from a particular area:

1. Open the channel search and paste the channel's URL or ID.
2. Run the search. The tool checks the channel's uploads for geotags.
3. Review the results on the map. From each result you can open the companion tool YouTube Metadata, which shows the video's and its author's details.
4. If you need to work with the list, export the results to CSV and keep them with your investigation notes.

For the location search the process changes: you mark a point on the map, choose the radius and the period, and the tool returns the geotagged videos inside that area.

This page has no real output: the search has not been run on any particular channel. The steps are the ones the tool and its repository describe.

## Requirements and limitations

- You do not need an account to use the website. The page does not say that an API key is needed for normal use.
- It only finds what is published with a geotag. A video not appearing does not mean it does not exist.
- The geotag is set by whoever uploads the video, so it can be wrong. Treat it as data to verify, not as proof.
- Many channels have no geotagged videos at all, and in those cases the search comes back empty.

## Common errors

- **The search returns nothing** → try a larger radius or a wider time period. It is normal for many channels to have no geotagged videos.
- **The channel is not recognised** → paste the full channel URL or its ID, not just its name.
- **The map does not show videos you know exist** → only videos with a geotag appear.
- **A video appears somewhere that does not add up** → the uploader set the geotag. Check the location against what the video shows, against maps and against other sources.

## Alternatives

If you have a **still image** rather than a video, [Picarta](https://picarta.ai) tries to estimate the place from what it shows. To check the sun's position in a scene, [SunCalc](https://www.suncalc.org) does that calculation without relying on metadata. Choose YouTube Geofind when your starting point is a channel or a topic on YouTube.
