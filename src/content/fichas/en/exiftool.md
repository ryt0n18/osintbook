---
titulo: ExifTool
descripcion: "Read, edit and strip metadata from photos, videos, PDFs and documents: date, camera, software and GPS coordinates. Free and open source."
actualizada: 2026-12-03
---

## What it is and what it's for

ExifTool is the go-to tool for **metadata**: the information a file stores about itself. In a photo that can
include the date and time it was taken, the camera or phone model, the software used to edit it and, if GPS
was on, the coordinates of the place.

In an investigation it helps you check whether an image is what it claims to be: does the date fit, did it
go through an editor, does the device match the story. It handles hundreds of formats, not just photos:
video, audio, PDFs and Office documents.

It is also a **privacy tool**: one command strips the metadata before you publish a photo of your own. It is
free software, developed by Phil Harvey since 2003 and updated almost every week.

## Installation

- **Windows**: download the 64-bit executable from the official site, unzip it and rename
  `exiftool(-k).exe` to `exiftool.exe`. You can drag a photo onto the `.exe` to see its data, or use it from
  the terminal.
- **macOS**: the easiest route is the `.pkg` from the official site. If macOS blocks it as coming from an
  "unidentified developer", right-click it and choose Open. The alternative is the full Perl distribution,
  with the commands on this page.
- **Linux**: download the `Image-ExifTool-….tar.gz` distribution from the official site and follow the
  commands (you need Perl, which almost every distro ships). Replace `13.64` with the version you downloaded.

Check the install with `exiftool -ver`. This page was tested with version 13.64 on Linux; the download
matched the SHA-256 checksum published on the official site.

## Practical example

We have `foto_ejemplo.jpg`, an image prepared with made-up metadata. Let's read the most useful fields:

```bash
exiftool -Make -Model -Software -Artist -DateTimeOriginal -GPSPosition foto_ejemplo.jpg
```

Output:

```text
Make                            : Cámara Ficticia
Camera Model Name               : Modelo X
Software                        : Editor de ejemplo 2.1
Artist                          : usuario_de_ejemplo
Date/Time Original              : 2026:05:14 18:32:07
GPS Position                    : 0 deg 0' 3.60" N, 0 deg 0' 7.20" E
```

- `Software` shows the image went through an editor, so it may not be the original.
- Add `-n` to get decimal coordinates (`0.001 0.002`), ready to paste into a map.
- `exiftool -a -G1 -s foto_ejemplo.jpg` lists everything, grouped by block (EXIF, GPS, XMP…).

To strip the metadata before sharing a photo of yours:

```bash
exiftool -all= foto_ejemplo.jpg
```

ExifTool keeps a copy of the original as `foto_ejemplo.jpg_original`. Delete it yourself once you've checked
the result.

## Requirements and limitations

- On Linux and macOS (full distribution) it needs Perl. The Windows executable and the macOS `.pkg` bundle it.
- It's terminal-only. Third-party graphical front ends exist, but they aren't from the author.
- Most social networks and messaging apps **strip metadata** on upload. A photo downloaded from them almost
  never keeps its GPS data.
- Metadata is as easy to edit as it is to read. Treat it as a lead, never as proof on its own: compare it with
  what the image shows and with other sources.

## Common errors

- **On Windows the window opens and closes straight away** → you ran the `.exe` with no arguments. Drag a
  photo onto it or use it from the terminal.
- **`exiftool: command not found` on macOS** → `/usr/local/bin` isn't on your `PATH`. Add
  `export PATH=$PATH:/usr/local/bin` to your `~/.zprofile` and open a new terminal.
- **`_original` files everywhere** → those are backups. Add `-overwrite_original` if you don't want them, but
  only when you're working on copies.
- **No GPS data at all** → the photo never had it, or a platform removed it. That's not an ExifTool bug.

## Legal and responsible use

Reading the metadata of a file you were sent, or that is public, is legal, but **using the coordinates to
locate a person** without a legitimate reason can amount to stalking or a privacy breach (the GDPR in the
EU). Editing metadata to pass one image off as another can be forgery. Use it to verify content, protect your
own files, and in investigations with consent or a clear public interest. More in our
[ethics guide](/en/ethics/).

## Alternatives

ExifTool is the most complete option, and many other tools use it under the hood. If you just want to peek
at one photo without a terminal, a web EXIF viewer is quicker; pick one that processes the file in your
browser instead of uploading it. For bulk-cleaning documents there are tools focused only on stripping
metadata.
