---
titulo: "TinEye"
descripcion: "Reverse image search: upload a photo to find where else it appears online, which copy is the oldest and whether it has been edited."
actualizada: 2026-12-05
---

## What it is and what it's for

TinEye is a **reverse image search engine**. Instead of typing keywords, you give it a picture and it lists the
websites where it has found that same image. It was the first service of its kind, and its home page claims an
index of more than 87 billion images.

It ignores file names and metadata. It builds a compact **fingerprint** of what the image shows and compares it
with everything in its index, which is why it still finds copies that have been cropped, resized, recoloured or
slightly rotated.

In an investigation it is mainly used to:

- **Check whether a "new" photo is actually old**, a classic move in disinformation, where pictures from past
  events are recycled.
- Find the **highest-resolution copy** or the **earliest known appearance**.
- Spot **stock photos**, for example a fake account using a model's picture as its profile photo.
- Compare **edited versions** of the same image.

What it does **not** do: it doesn't recognise faces or objects, so it won't find *other* photos of the same person
or place. It only finds copies of the same image.

## Installation

Nothing to install: go to [tineye.com](https://tineye.com) and drag the image in, paste it from the clipboard,
upload it with the button or type the image's web address (URL).

If you search often, get the official extension for your browser from the download links on this page (Chrome,
Firefox, Edge or Opera). Then right-click any image on a website and choose the TinEye search option.

There is no mobile app, but the website works fine on a phone. You don't need an account for normal use.

## Practical example

Say a picture of Earth seen from space is going around with the caption "taken this week". We want to know if
that's true. We'll use a public-domain NASA image, the Apollo 17 "Blue Marble".

1. Save the image to your computer and drop it onto the TinEye search box.
2. TinEye shows how many matches it found and lists the pages where they appear.
3. Change the sort order:
   - **Oldest** first: copies from years ago mean the photo wasn't taken this week.
   - **Biggest Image**: the largest copy is usually closest to the original.
   - **Most Changed**: the most heavily edited versions, handy for spotting composites.
4. Type a domain in the filter box (for example `nasa.gov`) to see results from that site only, or restrict the
   list to **collections** (Wikimedia, Flickr…) or **stock** photo sites.
5. Click **Compare Match** on a result: TinEye flips between your image and the match, aligned, so you can see
   what changed.

Look at the **date TinEye first saw each copy**. It tells you when its crawler found it, not when the photo was
taken, but that is enough to debunk "taken this week".

## Requirements and limitations

- Free for **non-commercial use**. Commercial use goes through its paid API, sold in search bundles.
- Only **JPEG, PNG, GIF, BMP, TIFF and WebP** images are accepted.
- The index is big, but it isn't the whole internet: no results doesn't prove an image is original, only that
  TinEye hasn't seen it yet.
- Coverage of closed social networks and messaging apps, where a lot of disinformation spreads, is thin.
- According to its help pages, TinEye doesn't keep the images you upload or add them to its index.
- Results from sites that are gone are hidden by default. Tick **Include n results not available** to show them:
  sometimes the oldest copy is among them.

## Common errors

- **"TinEye could not read that image url"** → the site hosting the image won't let TinEye fetch it (Wikimedia
  Commons is one example) or the format isn't supported. Download the image and upload it yourself.
- **No results for a screenshot** → crop out borders, toolbars and added captions, then search with just the photo.
- **You search for a person and get no other photos of them** → TinEye doesn't do facial recognition. It only
  finds copies of the same image.
- **A result link is dead** → the page has changed or disappeared. Look the address up in the Wayback Machine.

## Alternatives

TinEye shines at finding exact or edited copies and sorting them by date, and it doesn't keep your searches. If you
need **similar** photos (the same building from another angle, say), general search engines with image search
return more, with less control. The usual approach is to run the same image through several engines and compare.
Before searching, check the file's metadata with ExifTool.
