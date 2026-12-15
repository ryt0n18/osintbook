---
titulo: "MaxMind GeoIP"
descripcion: "IP address geolocation service: estimate the country, city and network operator of an IP with a free web demo, databases and a Python library."
actualizada: 2026-12-12
---

## What it is and what it's for

MaxMind sells **IP geolocation** databases. Given an IP address, they return an estimate of the country, region,
city, approximate coordinates, network operator (ISP) and connection type. The data does not say where a person
is. It says which area an address block is registered to, and that changes over time and between operators.

In an investigation it helps to:

- Get a **first estimate** of where an IP in a log, an email or a report may be located.
- Check whether several IPs belong to the same operator or the same area.
- Add geographic data to a list of addresses in a spreadsheet or a script.

MaxMind offers a **web demo** for one-off lookups, a free **GeoLite** database (requires an account) and paid
products that are more precise. The official Python library reads the databases.

## Installation

The demo needs nothing installed: open MaxMind's website, go to the GeoIP demo and enter up to 25 IP addresses,
separated by spaces or commas.

To use the databases from code, install the official Python library:

```bash
pip install geoip2
```

To read local data you also need a database file (`.mmdb`). The free versions are downloaded from your MaxMind
account, which requires creating an account and generating a **license key**.

## Practical example

Say an access log shows the IP `81.2.69.142` and you want to know the area it seems to belong to. With the
library and a database, the code looks like this:

```python
import geoip2.database

with geoip2.database.Reader("GeoLite2-City.mmdb") as reader:
    response = reader.city("81.2.69.142")
    print(response.country.iso_code, response.country.name, response.city.name)
```

For this example we ran the same query against the **test** database that MaxMind publishes in its official
repository, not a production one. Output:

```
81.2.69.142 GB United Kingdom London 51.5142 -0.0931
2001:218:: JP Japan None 35.68536 139.75309
```

The second address is IPv6 and the test database has no city for it, so it shows `None`. With a real database
you get more fields, such as the accuracy radius of the coordinates.

## Requirements and limitations

- The web demo is free. GeoLite databases require an account and a license key; MaxMind's own pages state that
  free accounts have daily limits on downloads and lookups.
- A geolocation result is an **estimate**. An IP can appear in another city or country if the operator routes
  traffic through distant servers. Anycast addresses, which answer from many places at once, get no geolocation.
- GeoLite data is less accurate than the paid products.
- The library needs Python installed.

## Common errors

- **The program cannot find the database** → check the path to the `.mmdb` file. Use an absolute path if you run
  the script from another folder.
- **An IP returns nothing** → the database has no data for that address. This is normal for private addresses
  (such as `192.168.x.x`) and for rarely assigned blocks; try another source.
- **The result does not match what you expected** → remember it is an estimate of the operator's location, not a
  street address. Cross-check with other sources before drawing conclusions.
- **`pip install geoip2` fails because of your Python setup** → use a virtual environment (`python3 -m venv`)
  instead of installing into the system Python.

## Alternatives

For one or two addresses, MaxMind's demo or DB-IP's free lookup is enough. For large volumes or for building
geolocation into a system, use a local database and compare two sources, since each one is more accurate in
different areas.
