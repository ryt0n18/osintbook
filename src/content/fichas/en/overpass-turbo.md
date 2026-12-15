---
titulo: "Overpass Turbo"
descripcion: "Web editor for querying OpenStreetMap data and seeing the results on a map. Free, with a wizard to start without writing code."
actualizada: 2026-12-12
---

## What it is and what it's for

Overpass Turbo is a web tool for searching elements in OpenStreetMap, the open, community-edited map. You send a
query to the Overpass API, which returns points, roads, buildings and other elements with their tags, and the site
draws them on the map.

In an investigation it helps you to:

- Find every element of one type in an area, for example all museums in a municipality.
- Check the tags of an element and compare them with what you see in another source.
- Confirm whether a feature, such as a power line or a road, is on the map or missing.

## Installation

Nothing to install: open overpass-turbo.eu in a browser. Its source code is on GitHub under the MIT license, if you
want to host your own copy.

## Practical example

You want to see the museums within 5 km of Puerta del Sol, in Madrid.

1. Open overpass-turbo.eu and click **Wizard** in the top toolbar.
2. Type `tourism=museum` and, in the same wizard, set the area to "Madrid".
3. Click **Run**. The museums found appear as points on the map.

The same search in Overpass QL, the full query language, would be:

```
[out:json][timeout:25];
node["tourism"="museum"](around:5000,40.4168,-3.7038);
out;
```

The query looks for nodes tagged `tourism=museum` within 5000 metres (`around:5000`) of the given point.

No output is shown: the public Overpass API server was at capacity when this page was prepared, so the example
describes the steps only.

## Requirements and limitations

- It needs an internet connection and a modern browser.
- The data comes from OpenStreetMap, which the community edits. It may be incomplete, outdated or wrongly tagged.
- The Overpass API server is shared and has time limits. Queries over very large areas often fail.
- The wizard uses its own simplified syntax. More complex queries need Overpass QL.

## Common errors

- **"Timeout" or "runtime error" appears** → reduce the area or raise the `timeout` value. Very large areas run out of time.
- **Nothing shows up in the area** → the element may be tagged differently. Check the tags on openstreetmap.org.
- **The wizard does not understand your search** → write the query directly in Overpass QL, as in the example.
- **A result does not match reality** → the data is collaborative. Cross-check with another source before relying on it.

## Alternatives

To view OpenStreetMap without queries, use OpenStreetMap directly. OpenInfraMap uses the same data to show only the
power, telecom, gas and oil networks.
