---
titulo: "Forensically"
descripcion: "Free set of image forensics tools that run in the browser: error level analysis, noise analysis, clone detection and metadata reading."
actualizada: 2026-12-12
---

## What it is and what it's for

Forensically is a set of image forensics tools that run in the browser. Jonas Wagner created it, and he presents it as a magnifying glass: it brings out details you cannot see at a glance, but it does not decide by itself whether an image is authentic.

It gathers several techniques on one page. **Error level analysis (ELA)** compares the image with a recompressed copy and flags areas that behave differently. **Noise analysis** looks for areas whose background noise differs from the rest of the picture. **Clone detection** looks for parts of the image that repeat. There is also reading of **metadata** and **geotags**, a check of the **C2PA** content authenticity chain, and text extraction.

In an investigation it helps you review an image you suspect has been edited, read its metadata (camera, date, editing software) or see whether it contains coordinates.

## Installation

There is nothing to install. Open the page at [29a.ch/photo-forensics](https://29a.ch/photo-forensics/) and use it in your browser. According to the site's FAQ, the image is not uploaded to any server: it stays on your computer. It also works offline in modern browsers.

## Practical example

Imagine you have a photo of your own street that you want to check before publishing, to see what information it carries:

1. Load the image on the page.
2. Open the **metadata** reading. Check the camera model, the capture date and whether any editing software appears. If there are coordinates, they show up in the geotag section.
3. With **ELA**, set the JPEG quality to match the original image (the author recommends matching it). Look for areas that light up very differently from the rest.
4. With **clone detection**, check for repeated areas, for example in a sky or on a wall. Plain backgrounds produce false matches, so ignore those that make no sense in the scene.
5. With **noise analysis**, compare areas: a part that has been added or retouched often has different noise.
6. Note what you see in each tab and what makes you suspicious, with screenshots if you need them.

This page has no output: the steps describe the tabs the site offers, without a real image analysed.

## Requirements and limitations

- A modern browser. No account needed.
- The page itself describes the tool as a magnifying glass, not a judge: it cannot tell you whether an image is authentic or not.
- An ELA result alone does not show that an image was edited: earlier recompression can produce the same pattern.
- Metadata can be missing or altered. Many platforms strip it when a picture is published.
- The website does not link the tool's source code, so you cannot review how it computes its results.

## Common errors

- **The whole image looks very high-contrast in ELA** → the image has probably been recompressed several times, or the JPEG quality setting does not match the original. Adjust the quality and compare.
- **Clone detection flags areas in a sky or a plain wall** → uniform backgrounds produce matches without any copy. Ignore them if they make no sense in the scene.
- **No coordinates appear** → the image may not have them. Many social networks remove metadata when a picture is posted.

## Alternatives

To read metadata from the command line in more detail, [ExifTool](https://exiftool.org) is the usual reference. To verify images and videos circulating online, [InVID-WeVerify](https://www.invid-project.eu/tools-and-services/invid-verification-plugin/) gathers verification tools and context. Forensically is more useful when you want to inspect the image itself visually.
