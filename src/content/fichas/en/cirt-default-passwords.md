---
titulo: "CIRT Default Password Database"
descripcion: "Factory default credentials by vendor and product. Use it to change defaults on your own devices, never to get into someone else's."
actualizada: 2026-12-12
---

## What it is and what it's for

CIRT.net is a security community site that maintains a **default password database**: the factory credentials
(username and administrator password) that many devices and programs ship with. According to the site, the database
covers 531 vendors and 2109 passwords. You search by vendor or term and see the product, username and password listed
against it.

The legitimate use is checking **your own equipment**:

- After installing or resetting a router, camera or appliance, find out whether it still uses its factory credential.
- Run an internal review to see which devices in your organisation still have default credentials.
- Work out which credentials to change before a device joins the network.

The risk is plain: anyone who knows a factory credential can try it on a device that belongs to someone else. That is
why this page focuses on your own equipment. Getting into other people's or companies' devices without permission is
not a legitimate use.

## Installation

There is nothing to install. Open the site, decline any non-essential cookies and use the search box or the vendor
list. No account is needed.

## Practical example

You have just reset a switch in the office of `ejemplo.test`, and you want it locked down before it goes live:

1. Read the vendor and model from the label on the device.
2. Look up the vendor in the database and find the matching product.
3. If the default credential listed works on your switch, log in to its admin interface and change it at once to a
   long, unique password.
4. Note in your inventory that the device no longer uses a default credential.

This page does not reproduce any specific credential. The steps are the ones you would follow on your own equipment.

## Requirements and limitations

- No account needed. The site shows advertising.
- The database may not include your model, or may list credentials the vendor has since changed. Treat a match as a
  lead, not a guarantee.
- Knowing a credential does not give you permission to use it. Only use it on equipment you manage.

## Common errors

- **Your vendor or model is missing** → check the device's manual or the label on its back.
- **The credential does not work** → the firmware may have changed, or the device was already configured. Reset it
  following the vendor's manual, and then change the password.
- **You mix up the Wi-Fi password with the admin password** → they are different. The Wi-Fi password joins a device to
  the network; the admin password changes the device's configuration.

## Alternatives

Default Router Passwords focuses on routers and shows which document each credential comes from. Default passwords
list and Open Sez Me are other general databases. Always compare sources, and be wary of any value whose origin you
cannot trace.
