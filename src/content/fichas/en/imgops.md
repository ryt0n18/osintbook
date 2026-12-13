---
titulo: "ImgOps"
descripcion: "Brings reverse image searches, metadata reading and error-level analysis together on one page. A shortcut for testing a photo across several services."
actualizada: 2026-12-12
---

## What it is and what it's for

ImgOps is a website that gathers several image tools in one place. It does not analyse the photo itself: you choose an
operation and, in most cases, the image is sent to an external service to run it. The options include reverse image
search on Google, Bing, Yandex, TinEye and Baidu, viewing EXIF metadata, showing the HTTP headers of the file, and
error-level analysis.

In an investigation it helps you trace where an image comes from: find where it appeared first, read or strip its
metadata, and try the same picture across several search engines without opening each one separately.

## Installation

There is nothing to install. There are two ways to use it:

- Paste or drag the image onto the home page of imgops.com.
- Put `https://imgops.com/` in front of an image's address (URL). The site then loads that picture directly.

The site also offers a bookmarklet for your browser's bookmarks bar, which opens ImgOps from any page that has an image.

## Practical example

We want to find the origin of a fictional image on a test site: `https://ejemplo.test/foto.jpg`.

1. Open `https://imgops.com/https://ejemplo.test/foto.jpg`.
2. Choose the reverse search on **Yandex**. The results open in another tab.
3. Go back to ImgOps and choose the **EXIF** view. Note the camera, date and software, if present.
4. Compare the dates of the oldest matches with the date shown in the metadata.

Keep in mind that when you pick an operation, the image or its link reaches the external service that runs it.

## Requirements and limitations

- It depends on third-party services. If one changes or stops working, that option will stop giving results. The site
  itself notes that some anonymous uploads, such as those to Imgur, are no longer available.
- Reverse searches only find images that have been indexed. A new or private picture may not show up.
- External services may log your searches. Do not send them photos of people who have not agreed to be analysed.
- Some websites block other sites from loading their images. In that case, download the image first and upload it directly.

## Common errors

- **An operation returns nothing** → the external service may be down or may not have indexed that image. Try another one.
- **The image does not load** → the source site blocks external links to its images. Save the file and upload it directly.
- **Metadata is empty** → typical of photos from social networks and messaging apps, which strip EXIF data when uploaded.

## Alternatives

TinEye is a specialised image search that is very good at showing which websites use a picture. For particular styles,
such as anime, SauceNAO is built for that. For more detailed metadata and error-level analysis, Forensically and
FotoForensics are good complements.
