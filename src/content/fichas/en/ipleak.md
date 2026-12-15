---
titulo: "ipleak.net"
descripcion: "Shows your public IP, the DNS servers your browser uses, and any WebRTC or DNS leaks while you use a VPN. Checks your own connection."
actualizada: 2026-12-12
---

## What it is and what it's for

ipleak.net is a page that shows what your connection reveals to websites: your public IP, the DNS servers your queries
use, details about your browser and an approximate location based on your IP. It also runs WebRTC tests. WebRTC can expose
your real IP even when you use a VPN or a proxy.

In an investigation it lets you check your own connection before you browse, and see what a website can learn about you.
That tells you whether your VPN or proxy does what it should.

## Installation

There is nothing to install. Open ipleak.net in your browser. The page runs some of its tests on load, and a few need
JavaScript enabled.

## Practical example

We want to check that a VPN hides our IP and that DNS queries do not leave through our ISP:

1. With the VPN disconnected, open ipleak.net and note the public IP and the DNS servers shown.
2. Connect the VPN and open ipleak.net again, in a new tab.
3. The IP should now be the VPN server's, not your ISP's. Check that the DNS servers have changed too.
4. If the WebRTC section shows your ISP's IP while the VPN is connected, there is a leak.

The location shown is approximate. The page itself states an accuracy radius that can be hundreds of kilometres.

## Requirements and limitations

- You need a browser with JavaScript enabled to see all the tests.
- Location by IP is approximate. It cannot tell you where a person is.
- A tab opened before the VPN connected may show old data. That is why a new tab is recommended.
- It is not a security audit: it shows what is visible from that connection at that moment.
- Do not use it to check other people's connections.

## Common errors

- **Your ISP's IP shows up with the VPN on** → there is a leak or the VPN is not active. Check the VPN and turn off WebRTC in your browser if needed.
- **A local IP or a name ending in `.local` appears** → normal in some browsers. It is not a public leak by itself.
- **The DNS test says it is pending** → wait a few seconds and reload the page.

## Alternatives

BrowserLeaks offers more browser-level tests: canvas, WebGL and fonts. If you only need IP, DNS and WebRTC, ipleak.net is
more direct. Tor Browser avoids many of these leaks, though you have to use it as your main browser.
