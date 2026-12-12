---
titulo: "EXIFEditor: view and remove photo metadata in the browser"
descripcion: "EXIF viewer and editor that runs in the browser and, according to its site, does not upload photos. Useful to strip GPS location before publishing."
actualizada: 2026-12-12
---

## What it is and what it's for

EXIFEditor is a website for viewing, changing or removing the EXIF metadata of a photo: camera model, date and time,
editing software and, when present, the GPS location. According to the site, processing happens in your browser and the
photos are not uploaded to a server.

It serves two purposes. First, seeing what an image reveals before you publish it. Second, removing location and other
private data from your photos. In investigations it also lets you read the metadata of an image you own or one in the
public domain.

The same process that removes data can also change it. Altering the date or place of a photo to make it pass for
another can be deception or tampering with evidence. Use the tool to protect your photos, not to fake them.

## Installation

There is nothing to install. Open exifeditor.io and choose a photo from your device. To check that the file stays on
your device, watch the browser's network tab after loading the photo.

## Practical example

Removing the location from one of your photos before posting it on a social network:

1. Open exifeditor.io and load one of your own photos. Do not use photos of other people.
2. Check the GPS section. If coordinates appear, the photo reveals where it was taken.
3. Delete the GPS fields and save a new copy. Keep the original.
4. Open the copy again and confirm that no coordinates remain.
5. Publish only the copy.

ExifTool, from the command line, can also remove only the GPS fields and gives you finer control over the result.

## Requirements and limitations

- It works with the metadata the file contains. If a file is recompressed or converted, some data may disappear.
- Always check the copy you are going to publish, not the original.
- The interface is in English.

## Common errors

- **GPS data still appears** → check the saved file, not the one still open. If it persists, delete the location fields
  again and save a new copy.
- **You are not sure the photo is not uploaded** → do not load sensitive photos until you have checked the browser's
  network activity.
- **You need to read a different file type** → the tool works with common image formats. For other files, check the
  document properties or use a tool built for that format.

## Alternatives

ExifTool is the reference command-line alternative, with finer control over each field. For a general explanation of
the problem, see the privacy guides linked from this page.
