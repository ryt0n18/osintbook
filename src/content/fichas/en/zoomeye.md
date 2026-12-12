---
titulo: "ZoomEye"
descripcion: "Search engine for devices and services exposed online, with web, API and command-line access. Free plan with quota; the API needs an account and key."
actualizada: 2026-12-12
---

## What it is and what it's for

ZoomEye is an Internet asset search engine from Knownsec. It indexes devices, services and ports that respond on the Internet, and lets you search them by fields such as product, port, country or service type. Its documentation describes it as a tool for bulk searches of network devices and services, and for feeding that data into attack-surface management systems.

It works like Shodan: you query an index that already exists, so nothing is sent to the machine under investigation. In an investigation it shows which services an organisation or a network you manage has published, or whether your own infrastructure appears in the index and with which version.

Keep the use defensive and limited: search your own assets or those of organisations you are authorised to study. Seeing a device in the index doesn't give you permission to access it.

## Installation

First you need an account at [zoomeye.ai](https://www.zoomeye.ai). Your API key is on your profile page (`https://www.zoomeye.ai/profile`). Then install the official client and store the key:

```bash
pip3 install zoomeyeai
zoomeyeai init -apikey "YOUR_KEY"
zoomeyeai info
```

`info` shows your account and remaining quota. The client, which is free software under the GPLv2 licence, lives in the project's official repository. The latest version published on PyPI is 3.0.1, from February 2025.

## Practical example

A useful detail for understanding the API: if you call an endpoint without a key, it returns an authentication error. We checked this with the account-information endpoint, without a key:

```bash
curl -X POST https://api.zoomeye.ai/v2/userinfo -w '\nHTTP %{http_code}\n'
```

The response was:

```text
{"code": 50000, "error": "login_required", "message": "Missing API key. Send the header \"API-KEY: <your key>\". Create or view your key at https://www.zoomeye.ai/profile"}
HTTP 401
```

With your key installed, a search from the terminal looks like this. Queries go in quotes, and the available fields are in the official documentation (`https://www.zoomeye.ai/doc`):

```bash
zoomeyeai search 'app:"nginx"' -pagesize 5
```

No search output is shown here: it depends on your key and changes over time.

## Requirements and limitations

- An account and an API key. Without a key the API returns a 401 error, as in the example.
- A free plan with a monthly quota of points. Limits and prices change, so check the pricing page at [zoomeye.ai](https://www.zoomeye.ai/pricing) and run `zoomeyeai info` for your account.
- It only sees what the search engine has indexed. The data can be out of date, and a service that has just changed may still show older information.
- The service is proprietary. Only the command-line client and the Python library are free software.

## Common errors

- **`login_required` error or HTTP 401** → the `API-KEY` header is missing or the key is not valid. Copy it again from your profile.
- **`zoomeyeai: command not found`** → pip installed the package into a different Python. Activate the environment where you installed it, or use `python3 -m pip install zoomeyeai`.
- **The search returns nothing** → check the query syntax in the documentation. A misspelled field or wrong quotes change the result.
- **You run out of quota** → check your remaining points with `zoomeyeai info` before running large searches.

## Alternatives

Shodan and Censys do similar work: they search services and devices on the Internet from their own indexes. It's worth trying several, because each one indexes a different set of addresses and ports. If your target is a specific domain, compare the results from all three before drawing conclusions.
