---
titulo: "OFAC Sanctions List Search"
descripcion: "Official OFAC (US Treasury) search across its sanctions lists, with approximate matching. Free to use, no account needed."
actualizada: 2026-12-12
---

## What it is and what it is for

OFAC Sanctions List Search is the official tool of the US Department of the Treasury for searching names in its
sanctions lists. The main list is the Specially Designated Nationals and Blocked Persons list (SDN), and the tool also
searches other lists published by the same agency.

In an investigation it helps to:

- Check whether a person, company, vessel or aircraft appears on a US sanctions list.
- Find matches even when a name is misspelled, because the search is approximate.
- Download the full lists if you need to work with them in your own system.

OFAC itself warns that the tool is an aid and does not replace the due diligence of the person using it.

## Installation

Nothing to install. Open [sanctionssearch.ofac.treas.gov](https://sanctionssearch.ofac.treas.gov/) in your browser.
To work with the lists in a program, download them from OFAC's own website.

## Practical example

A supplier is called `Ejemplo Import Trading` and you want to know whether it appears on any list:

1. In the **Name** field, type `Ejemplo Import Trading`.
2. In **List**, keep "All" to search every list.
3. Adjust the **minimum name score**: the lower it is, the more results you get, with more noise. Start high and lower
   it gradually if nothing appears.
4. If there are matches, open each one and compare the country, address, date of birth or identifier with your
   supplier's details.
5. Record the date of the search and the matches you reviewed, as evidence that you checked.

This example shows no output because the name is invented.

## Requirements and limitations

- No account is needed and there is no charge for using it.
- It only searches OFAC's US lists. Other countries and bodies publish their own lists.
- The tool keeps no history: it reflects the lists at the moment of the search. Removed names do not appear.
- The match threshold is chosen by the user. OFAC does not recommend a specific one.

## Common errors

- **No result for a name you know is listed** → lower the minimum score or try the name without accents and in a
  different order.
- **Too many irrelevant results** → raise the score and filter by type (person, company, vessel).
- **A name in a non-Latin alphabet does not show up** → also search for its transliteration into the Latin alphabet.
- **You want to automate the check** → download the official lists on a schedule, instead of querying the website
  one name at a time.

## Alternatives

OpenSanctions brings together sanctions lists from many countries and adds politically exposed persons, with an API to
screen names in bulk. The European Union and UK lists are published on their own official websites.
