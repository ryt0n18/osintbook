---
titulo: "ScrapedIn"
descripcion: "Script that pulls the visible employee list of a company from LinkedIn. Use it to measure how much of your organisation's staff information is exposed."
actualizada: 2026-12-12
---

## What it is and what it's for

ScrapedIn is a Python script that, given a company name, searches LinkedIn for its visible employees and saves, for each
one, the name, job title, location, industry and links to the profile and photo. The output is an XLSX file with two
sheets: `dataset`, with the raw data, and `report`, a view that includes the photos.

Its README presents it as a reconnaissance tool for *red team* and social-engineering engagements, that is, for
simulated attacks. Here it only makes sense in a defensive way: check what an attacker could see about your
organisation (how many employees appear, which job titles are sensitive, which profiles reveal too much) in order to
reduce that exposure.

It is a high-risk tool. It collects personal data about many people at once, and its own README acknowledges that it
breaks LinkedIn's terms of use. Whoever runs it accepts the risk of their account being blocked.

## Installation

The README gives these commands for Linux (Debian or Ubuntu):

```bash
sudo apt-get install python3-pip -y
sudo pip install -r requirements.txt
```

Then export your LinkedIn credentials as environment variables and run the script:

```bash
export LI_USERNAME=username
export LI_PASSWORD=password
python3 ScrapedIn.py
```

Use a test account rather than your personal one. Note: on Python 3.14 the installation fails. The `requirements.txt`
pins versions meant for Python 2 (for example `futures==3.2.0`), and pip cannot find them. If that happens, try an
older Python 3 release inside a virtual environment.

## Practical example

Scenario: an exposure audit for the company `ejemplo.test`, a fictional domain. You want to know what an attacker
could learn from the employees visible on LinkedIn.

1. Look up the company on LinkedIn. The tool needs its numeric identifier, which it derives from the company name.
2. Run the script with the test account and wait for the search to finish.
3. Open the XLSX. The `dataset` sheet has name, surname, occupation, location, industry and links; the `report` sheet
   shows each person's photo and profile link.
4. Count how many profiles hold sensitive roles (system administration, finance, reception) and check what each one reveals.
5. From that, propose measures: review profile visibility, train staff against phishing, and do not publish full org charts.

There is no sample output: the steps describe the procedure, and the tool was not run against LinkedIn.

## Requirements and limitations

- It needs a LinkedIn account. The README states that use is at the risk of whoever runs it.
- It searches by company only. It is not meant to locate one specific person.
- It requires Python 3 and pip. The dependencies are old versions (see installation).
- The repository declares no licence. The code is public, but that does not give permission to reuse it.
- The last repository change dates from April 2024. If LinkedIn has changed its pages, the script may stop working.

## Common errors

- **`Could not find a version that satisfies the requirement futures==3.2.0`**: the requirements target Python 2. Use a
  virtual environment with an older Python 3 release, or install only the libraries the script needs.
- **The account is restricted or asked to verify**: LinkedIn has detected automated activity. Stop using that account.
- **The script returns no results**: check that `LI_USERNAME` and `LI_PASSWORD` are set in the same terminal you run it from.

## Alternatives

If you only need to see which emails or subdomains of your domain are visible, theHarvester collects that from public
sources and is less intrusive. If you start from a specific username, Maigret checks which websites it appears on.
ScrapedIn is the most direct way to measure staff exposure, but also the most intrusive: start with the alternatives.
