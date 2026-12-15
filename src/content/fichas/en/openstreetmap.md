---
titulo: "OpenStreetMap"
descripcion: "Free, community-built open map: place search, advanced queries with Overpass turbo and location research without an account."
actualizada: 2026-12-12
---

## What it is and what it's for

OpenStreetMap (OSM) is a map of the world **built by volunteers** and published under a free license. Its data
(roads, buildings, shops, transport and services) can be queried for free, and many investigation tools rely on it.

In an investigation it helps to:

- **Search places** by name or address with the Nominatim geocoder, to locate a business or a street.
- Run **advanced queries**, for example "all pharmacies within 500 metres of this point", with Overpass turbo. This is
  very useful for finding candidate locations when you are trying to geolocate a photo.
- Check the **edit history** of an object: who added or changed it, and when.

The data is published under the ODbL license: you can use it if you credit OpenStreetMap and share improvements under
the same terms.

## Installation

Nothing to install. The map runs in the browser at `openstreetmap.org`, and Overpass turbo at `overpass-turbo.eu`. If
you want to run queries from code, the Overpass API accepts direct HTTP requests.

## Practical example

A photo shows the facade of a museum in Madrid and you want its official name and coordinates. We searched for the
Museo del Prado with Nominatim's search API:

```bash
curl -s "https://nominatim.openstreetmap.org/search?q=Museo+del+Prado+Madrid&format=json&limit=1" \
  -H "User-Agent: osintbook-ficha/1.0"
```

Summarised output from our test:

```json
{
  "class": "tourism",
  "type": "museum",
  "lat": "40.4137925",
  "lon": "-3.6920407",
  "display_name": "Museo del Prado, Paseo del Prado, Jerónimos, Retiro, Madrid, Comunidad..."
}
```

With those coordinates you can open the map, or run a query in Overpass turbo for nearby buildings and compare them
with the photo. The search service asks you to identify your client with your own `User-Agent`, as in the example.

## Requirements and limitations

- Free, and reading needs no account. Editing the map requires an account.
- The public Nominatim service has **usage rules**: at most one request per second, a valid identifying User-Agent,
  caching of results on your side, and no heavy use. For large volumes, run your own copy.
- Overpass turbo has a learning curve: its query language (Overpass QL) takes practice.
- The data is collaborative: some areas may be incomplete or out of date.

## Common errors

- **The search returns nothing** → try fewer words or the local name of the place. Nominatim handles addresses better
  than commercial names.
- **The API responds with a block error** → usually a missing `User-Agent` or too many requests in a row. Add your
  identifier and wait before retrying.
- **Overpass turbo is slow or times out** → broad queries load the public server heavily. Narrow the area and filter
  by more specific tags.
- **A place appears in the wrong location** → collaborative editing can contain mistakes. Check satellite imagery
  before trusting it.

## Alternatives

Google Maps has wider coverage of street-level photos and business data, but its data is not open. For satellite and
historical imagery, Google Earth is the most common choice. Overpass turbo is the tool that makes the most of OSM for
complex searches.
