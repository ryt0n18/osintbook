---
titulo: "Default Router Passwords"
descripcion: "Factory credentials for routers, cameras, switches and NAS devices, each with its source. Handy for auditing your own gear after a factory reset."
actualizada: 2026-12-12
---

## What it is and what it's for

Default Router Passwords (routerpasswords.com) is a directory of **default credentials** for network equipment.
According to the site, it lists 1872 credentials from 526 manufacturers, grouped by device class: routers and gateways,
modems, IP cameras, printers, NAS boxes, access points, firewalls and server management cards. For each credential it
names the document it comes from, which many similar databases do not.

The legitimate use is auditing **your own devices**:

- Regain access to a router you have reset to factory settings by finding the credential it shipped with.
- Check whether your cameras, printers or NAS boxes still use the vendor password.
- Help a technician understand why a device does not accept the credential they expected.

The risk is the same as with any database of this kind. Using these credentials on someone else's equipment means
getting in where you have no right to be. The site states that its credentials are published for administrators of
their own equipment, and what you do with them is your responsibility.

## Installation

Nothing to install. Open the website. You can search by manufacturer, by country for internet provider logins, or by
device class. No account is needed.

## Practical example

The router in your home network, `ejemplo.test`, has lost its password after a power cut and a factory reset:

1. Check the label on the router for the manufacturer and model.
2. On the site, search for the manufacturer. The list shows the models and the device types.
3. Find your model. The default credential appears next to the source that documents it.
4. Log in to the router's admin page (often a local address such as `192.168.1.1`) with that credential.
5. Change the admin password to a long, unique one and, if the router allows it, the Wi-Fi key too.

This page does not reproduce any credential. The example only describes the steps you would take on your own router.

## Requirements and limitations

- No account needed. The site has advertising and a form to submit credentials.
- It does not cover every model or firmware version. If your device is missing, the label or the manual is more
  reliable.
- Credentials can be out of date, because the vendor may have changed them in a later firmware release.

## Common errors

- **You cannot find your model** → search for the exact model number on the label. If it is still missing, check the
  vendor's manual.
- **The credential does not work on your device** → it may belong to a different firmware version. Update the
  firmware, or reset the device and try again following the official documentation.
- **The local address does not open anything** → that address depends on the device. Look on the label, or check the
  default gateway in your connection settings.

## Alternatives

CIRT Default Password Database also covers software products, not only devices. Default passwords list and Open Sez Me are
general vendor databases. Whenever you rely on a credential, confirm it against the vendor's official documentation.
