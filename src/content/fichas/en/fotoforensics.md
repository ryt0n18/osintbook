---
titulo: "FotoForensics"
descripcion: "Analyses photos with Error Level Analysis and metadata to look for signs of editing. It is a public service: upload only images you are happy to publish."
actualizada: 2026-12-12
---

## What it is and what it's for

FotoForensics is a website for analysing images. Its main tools are **Error Level Analysis** (ELA), which shows areas of
a JPEG photo that have a different compression level, and reading **metadata** (EXIF), which can reveal the camera, the
editing software or the creation date.

In an investigation it helps you check photos circulating on social media or in the news. An ELA result where some areas
stand out may suggest that part of the image was pasted or edited, but it does not prove it: ordinary re-compression can
produce the same effect. Treat each result as a lead to verify against other sources.

## Installation

There is nothing to install. Open fotoforensics.com in a current browser and upload an image through the form on the
home page. The site's tutorials explain how to read each result.

## Practical example

We want to check a fictional image, "Sample photo", which someone claims is original. To avoid uploading third-party
data, use an image you created yourself or one in the public domain.

1. Upload the image and open the **ELA** result.
2. Look for an area whose compression level is very different from the rest. A uniform area, such as a clear sky,
   normally looks darker for natural reasons.
3. Open the **metadata** and note the camera, software and date, if present.
4. Compare what you find with other sources: other versions of the photo, the publication date or a reverse image search.

## Requirements and limitations

- **It is a public service.** The site's own FAQ says there is no privacy: uploaded pictures may be seen by administrators
  and research partners. Do not upload photos of people who have not agreed to it, or personal documents such as IDs or bills.
- If you need privacy, the FAQ mentions a separate private service with different terms.
- Metadata is often removed when a photo is posted to social media or sent by messaging apps. Missing metadata proves nothing.
- ELA looks different depending on how the image was compressed or resized. A screenshot also changes the result.

## Common errors

- **The ELA image is almost all dark or has bright edges** → usually the image has been re-saved, resized or cropped. That is not proof of manipulation.
- **There is no metadata** → common in social media images. Look for the original file.
- **You are worried about what stays online** → the service is public, so do not upload anything you would not want seen.

## Alternatives

Forensically runs similar analysis in the browser, without sending the image to a third-party server. ExifTool reads
metadata on your own computer, in more detail and without uploading anything. ImgOps brings reverse image searches and
metadata checks together on one page.
