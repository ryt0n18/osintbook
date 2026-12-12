---
titulo: "Metadata2Go"
descripcion: "Free web viewer for file metadata (EXIF) in photos, PDFs, Word files and video: see the hidden data in a file without installing anything."
actualizada: 2026-12-12
---

## What it is and what it's for

Metadata2Go is a **metadata** viewer that runs in your browser. Digital files carry data you do not see when you open
them: the camera that took a photo, the creation date, the software that saved a document, the author or, in some
photos, GPS coordinates. Photos usually store this in a block called **EXIF**.

In an investigation it helps you check what hidden data a file you already have contains: whether an image was
edited, which device produced it, or when a document was created. It is a good first check before you publish your
own photos or documents.

The site needs no installation and no account to read metadata. It accepts almost any file type (photos, PDF, Word,
Excel, video, audio) and shows each field with its name.

## Installation

There is nothing to install. Go to [metadata2go.com](https://www.metadata2go.com), choose the metadata viewer and
upload the file from your computer. The result appears in a table that you can save as PDF.

Keep in mind that the file is sent to their servers. If it is sensitive, use a local tool such as ExifTool.

## Practical example

You want to check what data a photo keeps before posting it. Use one of your own photos, taken with your phone:

1. Open the metadata viewer page.
2. Upload the file `my_photo.jpg`.
3. Review the table: the device maker and model, the capture date and, if present, the GPS coordinates.
4. If GPS appears, remove it before publishing (ExifTool can do it with `exiftool -gps:all= my_photo.jpg`).

No real output is shown here: the example photo is your own and is not included. The point is the procedure: whatever
appears in the table is also readable by anyone who downloads the image.

## Requirements and limitations

- You need a browser and a connection. No account is needed to read metadata.
- The free use accepts files up to 1 GB. Paid plans raise that limit and add features.
- Files are uploaded to a third party's servers. Do not use it with confidential documents or with images of real
  people without permission.
- The output depends on what the file still contains. Many social networks and messaging apps strip GPS data when
  you send a photo, so it does not always appear.

## Common errors

- **The file does not upload or reports a size error** → the free use is capped at 1 GB. Compress the file or split it.
- **No GPS coordinates appear** → the file already went through a social network or messenger that removed them, or
  the camera did not store them. It is not a fault of the site.
- **Fields show technical names** → this is normal for EXIF. Look up the field name in the ExifTool documentation to
  understand its meaning.

## Alternatives

If you need to work without uploading files to the internet, **ExifTool** reads and edits metadata from many formats
in a terminal, on your own computer. For a quick check of one photo, Metadata2Go is enough; for sensitive material,
use a local tool.
