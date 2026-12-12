---
titulo: "cloud_enum"
descripcion: "Command-line tool that looks for public cloud resources with a given name across AWS, Azure and Google Cloud, such as storage buckets and web apps."
actualizada: 2026-12-12
---

## What it is and what it is for

cloud_enum looks for **public cloud resources** that match a keyword: AWS S3 storage buckets, Azure containers, Firebase databases, Google App Engine apps and Google Cloud functions, among others. It generates variations of the name you give it (for example adding `-dev` or `-backup`) and checks which ones exist and respond.

In an investigation it shows which **public storage** an organization uses, which sometimes gets exposed by mistake. It only checks whether those resources exist and are reachable; the output is an inventory of possible exposure points, not access to the data.

It is an open-source project under the MIT license, written in Python.

## Installation

To install it with uv (the Python package manager), use the command from its documentation:

```bash
uv tool install git+https://github.com/initstring/cloud_enum
```

Without uv, you can clone the repository and create a virtual environment with `pip`. That is how we tested it for this article, in a separate environment, with the project's dependencies (requests, dnspython and requests-futures).

## Practical example

We want to check whether public storage exists under a test name. We use an invented keyword and a quick scan, which turns off the automatic variations:

```bash
cloud_enum -k osintbook-demo -qs -l results.txt
```

Result of our test (version 0.9, Linux, December 12, 2026): the tool ran its checks for AWS, Azure and Google Cloud and found no resource with that name. The `results.txt` file contains only its header.

For a real organization, the workflow is: keywords from the name (the brand, the domain without its extension, product names), the run, and then manual review of each finding before drawing conclusions.

## Requirements and limitations

- It only finds names you can guess. A resource with a very different name will not appear.
- It sends requests to the cloud providers' services. Many variations or many threads may get you rate limited by those providers.
- An existing resource is not necessarily accessible: checking permissions is a separate task that this tool does not do. Testing permissions without authorization is not a valid investigation.
- Use it only on organizations and resources you are authorized to assess, or on your own.

## Common errors

- **`cloud_enum: command not found`** → the folder where uv installs tools is not in your `PATH`.
- **The scan is slow or providers rate limit you** → reduce the number of threads with `-t`. Providers can restrict mass requests.
- **Nothing shows up and you expected results** → try more keywords: a resource's name rarely matches the brand exactly.

## Alternatives

Amass and Subfinder discover subdomains; if a subdomain points to a cloud resource, it may be worth checking it with cloud_enum. To see which services answer on a specific IP, Shodan and Censys are the passive search options.
