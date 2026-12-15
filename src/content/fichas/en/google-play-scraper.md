---
titulo: "google-play-scraper"
descripcion: "Node.js library that reads the public information of Google Play apps: name, developer, ratings and downloads. Useful for reviewing mobile apps."
actualizada: 2026-12-15
---

## What it is and what it is for

google-play-scraper is an open-source Node.js library that reads the public information of Google Play apps. It lets
you look up an app by its identifier, search apps by term, list apps in a category or see a developer's apps.

In an investigation it helps you review a mobile app: who publishes it, in which countries it is available, how it is
rated and since when. This is public store data, but it does not replace verifying the app itself.

## Installation

The library is installed with npm, with Node.js installed:

```bash
npm install google-play-scraper
```

The official repository, with the full list of functions, is at
[github.com/facundoolano/google-play-scraper](https://github.com/facundoolano/google-play-scraper).

## Practical example

A short script that reads the public listing of an app known by its identifier:

```javascript
const gplay = require('google-play-scraper');

gplay.app({ appId: 'com.google.android.apps.translate' })
  .then(app => console.log(app.title, app.developer, app.score));
```

The result is an object with the listing's public data. Replace the identifier with the one of the app you want to review.

## Requirements and limitations

- Node.js and npm installed.
- It is not an official Google API. If Google Play changes its pages, the library may stop working until it is updated.
- Many requests in a row can trigger temporary blocks. Wait between requests.
- It only reads public data: it does not access account data or purchases.

## Common errors

- **`Cannot find module`.** The library is not installed in the project folder. Run `npm install` there.
- **The app is not found.** Check the identifier in the Google Play listing's URL.
- **Empty or incomplete data.** It may come from a change in the store. Check the repository's issues.

## Alternatives

For a one-off check, the app's own listing on Google Play is enough. The library is useful when you need to review
many apps with the same script.
