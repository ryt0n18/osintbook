---
titulo: "Sublist3r"
descripcion: "Finds subdomains of a domain by querying search engines and public sources, with optional brute force. Python command-line tool for subdomain enumeration."
actualizada: 2026-12-12
---

## What it is and what it's for

Sublist3r is a command-line tool written in Python that lists the **subdomains** of a domain. A subdomain is the part in front of the main domain: `dev.example.com` is a subdomain of `example.com`. Many of them, such as test or internal sites, never appear on an organisation's homepage, so listing them shows what is published.

According to its documentation, it queries search engines (Google, Yahoo, Bing, Baidu, Ask) and public services such as Netcraft, VirusTotal, ThreatCrowd, DNSdumpster and SSL certificate records. It can also add a brute-force pass using a list of common names.

In an investigation it gives you a first map of an organisation's subdomains, or lets you review your own domain to see what you have exposed by accident. By default it only asks those third-party sources. Brute force does send DNS queries directly to the domain, and the port option (`-p`) contacts the servers it finds.

## Installation

You need Python 3 and `pip`. Download the official repository and install its dependencies (`requests` and `dnspython`):

```bash
git clone https://github.com/aboul3la/Sublist3r.git
cd Sublist3r
pip install -r requirements.txt
```

The README shows `sudo pip install`. With a virtual environment (`python3 -m venv`) you don't need `sudo`. Running it on Python 3 prints `SyntaxWarning` messages about the source code; they don't stop it from working. To see every option, run `python sublist3r.py -h`.

## Practical example

We want the subdomains of `example.com`, a domain reserved for examples. We use only the SSL certificate source, turn off colours and save the result to a file:

```bash
python sublist3r.py -n -d example.com -e ssl -o example-subdomains.txt
```

- `-d` sets the domain to enumerate.
- `-e ssl` limits the search to certificate records. Without `-e` it queries every source and takes longer.
- `-n` turns off colours, which helps when you save the output.
- `-o` writes the list to a file, one subdomain per line.

The public sources the tool queries don't always respond, so no sample output is shown here; these are the steps. Once you have the list, remove duplicates with `sort -u example-subdomains.txt`. To check which ports answer on those names, add `-p 80,443`, but keep in mind that this option does contact the servers.

## Requirements and limitations

- Python 3 and `pip`. The dependencies are `requests` and `dnspython`, listed in `requirements.txt`.
- It relies on third-party services. If a search engine blocks queries or changes its site, that source stops returning results.
- The last change to the repository dates from August 2024, so the code may not keep up with the sources it queries.
- It only finds names that appear publicly somewhere. It doesn't give you a complete list of a domain, and it can include subdomains that no longer exist.
- Brute force (`-b`) makes many queries and is slow. Use it only on domains you manage or are authorised to test.

## Common errors

- **`ModuleNotFoundError: No module named 'requests'`** → the dependencies aren't installed for the Python you're using. Activate your virtual environment and run `pip install -r requirements.txt` inside the project folder.
- **No results at all** → public sources often go down. Try other sources with `-e`, or run the search again later.
- **Lots of `SyntaxWarning` messages on start-up** → they come from the code running on newer Python versions. They are not an error.
- **Very slow** → usually brute force (`-b`) or a slow source. Remove `-b` and limit the sources with `-e`.

## Alternatives

To list subdomains from certificates, crt.sh queries the Certificate Transparency logs directly and is more stable. If you prefer a web search, DNSdumpster offers something similar. SpiderFoot combines many sources into one analysis. Sublist3r is simple if you already work in a terminal, but if you need consistent results, choose a source with active maintenance.
