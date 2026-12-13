---
titulo: "Default passwords list"
descripcion: "A vendor-by-vendor list of default passwords, with a search box. Use it to audit your own devices and change factory credentials."
actualizada: 2026-12-12
---

## What it is and what it's for

Default passwords list (default-password.info) is a **default password** database organised by manufacturer. The home
page lists the manufacturers alphabetically, A to Z, and has a search box to find one directly. Each manufacturer has
its products with the credentials they ship with. The site also invites visitors to add a new device. The footer
credits Analogic s.r.o.

The legitimate use is checking **your own devices**:

- Find out whether a router, modem or printer you have just set up still has its factory credential.
- Review which devices in a company still use the credentials they came with.
- See which default credentials are common for each vendor, so you know which devices to fix first.

Knowing these credentials gives you no right to enter someone else's equipment. The risk to third parties is real: a
device still on its factory password is an easy way in for anyone who knows it. That is why the example focuses on
what you do with your own device.

## Installation

Nothing to install. Open the site, pick the manufacturer from the list or use the search box. No account is needed.

## Practical example

You have an IP camera in the office at `ejemplo.test` and want to make sure it no longer uses its factory password:

1. Find the manufacturer printed on the camera's label in the list.
2. Locate your model or product family.
3. If a default credential is listed for that model, try to log in to **your own camera** with it. If it works, change
   the password immediately.
4. If nothing matches, the camera already has its own password. Confirm this on its administration page.

This page does not show any specific credential. The steps are the ones you would follow with your own camera.

## Requirements and limitations

- No account needed.
- The list may be incomplete or out of date. The home page does not show a date of last update.
- The search box finds manufacturers. To find out whether a specific model has a credential, you need to open that
  manufacturer's entry.

## Common errors

- **The manufacturer appears under another name** → search by the brand name as well as by the company that makes the
  device.
- **The credential does not match your model** → the vendor may use different passwords in different versions. Check
  the device's documentation.
- **The device locks you out after several failed attempts** → if that happens, stop trying and read the manual. Some
  devices do this on purpose to protect themselves.

## Alternatives

CIRT Default Password Database and Default Router Passwords are other credential databases. Open Sez Me is a fourth
option, though its last update is older. Always check a credential against the vendor's documentation before you
trust it.
