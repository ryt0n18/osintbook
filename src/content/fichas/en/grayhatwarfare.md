---
titulo: "GrayhatWarfare (Public Buckets)"
descripcion: "Search engine for files in cloud storage buckets set to public. Use it to check whether your own buckets are exposed, without opening anyone else's data."
actualizada: 2026-12-12
---

## What it is and what it's for

GrayhatWarfare, known as Public Buckets, is a **search engine for cloud storage buckets** that are configured as public.
It indexes buckets on Amazon S3, Azure Blob Storage, Google Cloud Storage, DigitalOcean Spaces and Alibaba Cloud. You
search by keyword, file name, extension or path, and it returns the file names and the buckets where they sit.

The legitimate use is **auditing your own organisation**: search for your name, your domain or your project names to
see whether any of your files are visible to anyone. It is the same search a malicious person would run, so you learn
what the world can see.

The risk falls on the people and companies whose data shows up. A public bucket can hold backups, databases, keys or
internal documents that its owner never meant to publish. That is why this page focuses on your own buckets. If you
find another organisation's data, do not open or download it. Report it to the owner and, if needed, to their security
team.

## Installation

Nothing to install. Open the website and use the search box. The site offers account sign-up and paid add-ons, but this
page only describes the public search.

## Practical example

You run systems for `empresa-ejemplo.test`, a fictional company. You want to know whether any of your buckets is exposed:

1. List your buckets from your provider's console (AWS, Azure or Google Cloud).
2. For each one, check that public access is blocked. On AWS, use the bucket's *Block Public Access* setting; on
   Azure, turn off anonymous access.
3. From outside, with no credentials and only against your own buckets, check whether anonymous requests get a
   response. With the AWS CLI: `aws s3 ls s3://YOUR-BUCKET-NAME --no-sign-request`. If it returns a listing, the bucket
   is public.
4. On GrayhatWarfare, search for your organisation's name, `empresa-ejemplo`, to see whether any bucket with that name
   appears.
5. If a public bucket appears that should not be public, remove public access, review what it contained, and decide
   whether keys need rotating or someone must be told. Do not download anything that is not yours.

This page shows no real results: other people's bucket and file names are not reproduced here.

## Requirements and limitations

- Nothing to install, but the basic use has limits and the site offers paid features.
- The index does not cover every public bucket. A bucket missing from the results does not prove it is protected, so
  always check with the provider.
- The site shows when the index was last updated. Data that is weeks old may not reflect the current state.
- Searching for other people's data is a sensitive activity. Keep it to your own organisation or to work you have been
  authorised to do in writing.

## Common errors

- **Your public bucket does not show up** → the index is partial. Check the configuration directly with the provider.
- **A bucket of yours shows up that should be private** → block public access and review the bucket's policies and
  ACLs. Removing access is what actually fixes the problem; the search engine only reflects what is published.
- **The site asks for an account or payment for a feature** → you do not need it for auditing your own buckets. The
  cloud provider gives you the information you need.

## Alternatives

cloud_enum guesses likely bucket names and checks them from the command line, instead of querying a ready-made index.
It works well as a complement when you review the names your own organisation uses.
