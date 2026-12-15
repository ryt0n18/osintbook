---
titulo: "TimelineJS"
descripcion: "Build interactive timelines with dates, text and images from a spreadsheet or a JSON file. Handy for putting the facts of an investigation in order."
actualizada: 2026-12-12
---

## What it is and what it's for

TimelineJS is an open-source tool from Knight Lab (Northwestern University) for creating **interactive timelines**
you can embed in a web page. Each event is a slide with a date, headline, text and, optionally, a media item (image,
video, map, tweet…). A navigation bar at the bottom shows every event.

In an investigation it helps you **put your findings in order**: when a domain was registered, when a photo was
posted, when an account was deleted. Having to date every fact exposes gaps and contradictions. And the result is
presentable.

## Installation

There are two routes, according to the official documentation:

- **The authoring tool** at [timeline.knightlab.com](https://timeline.knightlab.com): you copy its Google
  spreadsheet template, fill in the rows and publish the sheet. The tool gives you the embed code.
- **With JavaScript**: you load the CSS and script from its CDN and create the timeline with `new TL.Timeline(...)`,
  passing a JSON object or the sheet's address. The details are in its integration documentation.

The current package version is 3.9.13, and the code is in Knight Lab's official repository.

## Practical example

Scenario: you're reconstructing the history of a fictional domain, `example.com`, for a report.

1. Copy the spreadsheet template linked from the authoring tool.
2. Each row is an event. Fill in the year (required), plus month and day if you know them, and a headline and text.
   For example: 2026, March, 1: "Domain registered"; 2026, May, 10: "First copy in a web archive".
3. Leave the first row with type `title` as the cover, carrying the case title.
4. Publish the sheet to the web (File, Share, Publish) and paste its address into step 2 of the tool.
5. Copy the embed code into your report or a page.

If you prefer JSON, this minimal structure builds the same timeline:

```js
var data = {
  title: { text: { headline: "Fictional case", text: "Example timeline" } },
  events: [
    { start_date: { year: 2026, month: 3, day: 1 }, text: { headline: "Domain created", text: "example.com registered" } },
    { start_date: { year: 2026, month: 5, day: 10 }, text: { headline: "First capture", text: "Copy stored in a web archive" } }
  ]
};
window.timeline = new TL.Timeline("t", data);
```

With that structure the page shows a title slide and one slide per event, with markers on the bottom bar.

## Requirements and limitations

- The spreadsheet route needs a Google account and a public sheet.
- Your investigation data ends up in that sheet or in your JSON: don't put anything sensitive in a public document.
- Embedded timelines load files from Knight Lab's CDN; without a connection to it they don't display.
- It's a **presentation** tool: it doesn't verify dates or sources. Put each event's source in its text.
- If you load the JSON from another server, that server must allow CORS.

## Common errors

- **The timeline is empty or throws an error** → don't change the text in the sheet's first row (the headers): the
  tool uses it to understand the columns.
- **An odd cover slide, or two** → the "Type" column should hold `title` in a single row, and nothing in the rest.
- **The JSON won't load** → usually CORS when it's on another server. Serve it from the same site as the page.
- **Events don't sort the way you expect** → check that every row has a year and that you use numbers.

## Alternatives

If you only need a chronological list for yourself, a spreadsheet sorted
by date is enough; TimelineJS pays off when you want to **show** it to other people.
