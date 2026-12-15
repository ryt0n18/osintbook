---
titulo: "InVID-WeVerify Verification Plugin"
descripcion: "Free Chrome and Firefox extension that helps verify videos and images: keyframes, reverse search, metadata, magnifier and forensics."
actualizada: 2026-12-12
---

## What it is and what it's for

The InVID-WeVerify Verification Plugin is a **browser extension** built for journalists and fact-checkers. It was
created by the European projects InVID and WeVerify, it now continues under the vera.ai project, and its code is open
source. In the extension stores it appears under the name "Fake news debunker".

It gathers in a single panel the tools used to check whether an image or video is what it claims to be:

- **Video analysis**: context for YouTube and Facebook videos, with location if detected and relevant comments.
- **Keyframes**: splits a video into images so you can search for them one by one.
- **Thumbnails**: launches a reverse search of a YouTube video's four thumbnails on several search engines.
- **Reverse image search**: on Google, Yandex, TinEye and others, with a right click on the image.
- **Magnifier**: enlarges and enhances an image so you can read signs, banners or small text.
- **Metadata**: reads the EXIF data of a JPEG photo or an mp4 video, with coordinates if it has any.
- **Video rights**: summarises a video's reuse conditions.
- **Image forensics**: filters to detect retouching.
- **Twitter search by time interval**: refines an advanced search between two moments.

## Installation

You install it from your browser's official store with the add button. There is a version for Chrome and for Firefox; the links are on this page. When it finishes, pin the icon to the browser
toolbar.

## Practical example

Case: you receive a video of a supposed flood posted on YouTube and want to know whether it is recent or an old,
recycled one. The extension runs in the browser, so no output is shown here; these are the steps.

1. Open the video's page on YouTube and copy its address.
2. Open the extension from its icon and go to **Video analysis** (or right-click the video link and choose the
   InVID analysis option). Paste the address and run the analysis. Review the publication date, the channel, the
   location if detected and the comments.
3. Go to **Thumbnails**. Tabs open with the reverse search of the thumbnails: check whether the same video was
   published before the date of the alleged event.
4. If you need more detail, use **Keyframes** with the same address. Right-click a keyframe and run the reverse
   search on several engines.
5. Enlarging visible signs, banners or number plates with the **Magnifier** helps you place the location.
6. Note what you found and where. An earlier match is a strong lead, but not conclusive.

For a photo, open the image, right-click and choose reverse search, and use **Metadata** to see whether it carries
coordinates.

## Requirements and limitations

- It works in Chrome and Firefox.
- Some services the extension uses (those behind the analysis and keyframes tabs) are external and, according to the
  official page, not open source.
- Context analysis covers specific networks, such as YouTube, Facebook and Twitter. On other platforms you'll have
  to download the video or use the keyframes.
- A reverse search with no results doesn't prove an image is new.
- Metadata can be stripped or altered.

## Common errors

- **No analysis shows up for a video** → context analysis only works for certain platforms, and can take a while if
  the video has many comments. Use the reprocess button.
  extensions now", as its official page says.
- **You can't find an option in the right-click menu** → the InVID entry only appears on images and on video links.

## Alternatives

TinEye and other image search engines do the reverse search on their own; the extension brings them together. For the
metadata of a specific file, ExifTool reads many more formats and fields. To work with the raw video, yt-dlp
downloads videos from many platforms and leaves you the file to analyse at leisure.
