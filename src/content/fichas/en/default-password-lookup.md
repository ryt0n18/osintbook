---
titulo: "Default Password Lookup Utility: factory default passwords"
descripcion: "Look up factory default logins for routers and network gear to regain access to your own devices. Attackers use the same list, so change them."
actualizada: 2026-12-12
---

## What it is and what it's for

Default Password Lookup Utility is a website by Forty Pound Head with a database of factory default usernames and
passwords for network equipment, servers and software, grouped by manufacturer. The site reports roughly 1,825 entries.

It serves administrators who have lost the login of their own device and no longer have the documentation. As an audit
step, it also lets you check whether a device in your organisation still uses a factory login.

The risk is the same: attackers use this list to try to get into devices that are not theirs. Entering a device without
permission is unauthorised access and a crime in most countries. For your own equipment, the lesson is to change factory
logins as soon as you install a device.

## Installation

There is nothing to install. Find the manufacturer in the site's list or search box. The site also links to its own
password and passphrase generators.

## Practical example

Regaining access to your own router:

1. Read the label on the router to find the manufacturer and model.
2. Look up the manufacturer on the site and find the entries for your model.
3. Try those details on the router's admin page, usually at the default gateway address. The documentation example
   uses 192.0.2.1.
4. If you cannot log in, do a factory reset with the device's reset button. The reset erases your custom settings.
5. Once inside, set a new, unique, strong password and turn off remote access if you do not need it.

This page does not show any specific password. Check the site yourself and never reuse a default login on another device.

## Requirements and limitations

- Only for devices you own or have written permission to access.
- The site does not say when the list was last updated. The values for a model may not match yours.
- A password missing from the list proves nothing: the manufacturer may have changed the default.
- The site is in English.

## Common errors

- **None of the listed logins work** → try a factory reset. Many devices ask you to set your own password during the first setup.
- **The admin page does not load** → check the management address on the label or in your network settings.
- **After a reset you have to configure everything again** → that is expected. Set the Wi-Fi name and key again.
- **You changed the password and forgot it** → do a factory reset again, and store the new password in a password manager.

## Alternatives

The most reliable source is the label or manual of the device itself, plus the manufacturer's official support. To check
your own passwords against known leaks, see Have I Been Pwned.
