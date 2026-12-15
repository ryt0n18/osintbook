---
titulo: "BrowserLeaks"
descripcion: "Test pages that show what data any website can read from your browser: IP, WebRTC, canvas, WebGL or font fingerprints. For checking your own privacy."
actualizada: 2026-12-12
---

## What it is and what it's for

BrowserLeaks is a set of test pages. Each one shows a piece of data that a website can read from your browser without
asking: your IP address, your browser type, your screen resolution or the list of installed fonts. It also includes
fingerprinting tests, which combine those data points to recognise a particular browser even when no cookies are present.

In an investigation it helps you understand what a site can see of your own machine, and check whether a tool, a VPN or
a browser hides what it claims to hide. It is a good starting point before you browse with extra privacy.

## Installation

There is nothing to install. Open browserleaks.com and pick the test you need from the menu: IP, WebRTC, canvas, WebGL,
fonts or browser features.

## Practical example

We want to see whether our VPN lets our real IP leak through WebRTC:

1. With the VPN disconnected, open the **WebRTC Leak Test** in a new tab and note the public IP shown.
2. Connect the VPN, close the earlier tabs and open the test again in a new tab.
3. Compare the two addresses. If the second one still belongs to your ISP and not to the VPN server, there is a leak.

Always use a new tab: a tab opened before the VPN connected can keep the earlier connection.

## Requirements and limitations

- The tests only show what your browser and connection expose at that moment. They are not a full security audit.
- Several tests depend on JavaScript and browser permissions. If you block them, you will see less data.
- Fingerprint results change with hardware, drivers and extensions.
- It is not a service for checking other people. Use it on your own device.

## Common errors

- **A local IP or a name ending in `.local` appears** → this is normal in some Chromium browsers. It is not a public leak by itself.
- **Your real IP appears even with a VPN** → make sure the VPN was connected before you opened the test in a new tab. If it
  still appears, turn off WebRTC in your browser or check the VPN.
- **The page shows nothing** → enable JavaScript for that site.

## Alternatives

ipleak.net focuses on IP, DNS and WebRTC, and is more direct if you only want to check connection leaks. For stronger
browsing protection, Tor Browser covers much of what these tests reveal.
