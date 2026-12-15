---
titulo: "SingleFile"
descripcion: "Browser extension that saves a full web page, with its styles, images and fonts, into one HTML file you can read offline."
actualizada: 2026-12-15
---

## What it is and what it is for

SingleFile is an open-source extension that saves the page you are looking at into a single HTML file. It
includes the page's styles, images, fonts and frames, so the file looks the same offline.

In an investigation it keeps what is on screen at a given moment: a post, a public profile or a press release.
Because the file is stored on your computer, you can cite it or keep it with its capture date. The project also
offers a command-line version for automation.

## Installation

SingleFile is installed from each browser's official store. The project links all of them from its official
website, [getsinglefile.com](https://www.getsinglefile.com):

- Chrome, Brave and other Chromium-based browsers: Chrome Web Store.
- Firefox, and Firefox for Android: addons.mozilla.org.
- Microsoft Edge: Microsoft Edge Add-ons.
- Safari, on macOS and iOS: the "SingleFile for Safari" app in the App Store.

Check that the developer is **Gildas Lormeau** before installing. To save, click the SingleFile button in the
toolbar. Clicking it again while it is processing cancels the action.

## Practical example

Open a test page, for example `https://example.com`, a domain reserved for documentation. When it finishes
loading, click the SingleFile button. An `.html` file named after the page is downloaded. Open it from your
file manager: you will see the page as it was, even with your computer offline.

## Requirements and limitations

- A supported browser and its extension store.
- To save a file that is already on your computer, enable access to local files in the extension's settings.
- It cannot save pages from the extension stores (Chrome Web Store, addons.mozilla.org) for security reasons.
- Very large pages with many videos can produce files of many megabytes.
- Content that only appears after clicking, scrolling or logging in is saved only if it was already loaded on
  screen.

## Common errors

- **The button does nothing on a local page.** Enable access to local files in the extension's settings.
- **The extension cannot run on a store page.** That is a browser security restriction, not a bug.
- **The file is incomplete.** Wait for the page to finish loading before clicking. If it persists, save the
  page in a private window or reset the extension's settings.

## Alternatives

If you prefer the terminal or need to automate captures, a command-line full-page saver such as Monolith covers
the same goal without a browser. The extension is more convenient for a one-off capture.
