---
titulo: "WhatWeb"
descripcion: "Identifies the technologies behind a website (server, content manager, JavaScript libraries) from its HTTP responses. Command-line tool written in Ruby."
actualizada: 2026-12-12
---

## What it is and what it's for

WhatWeb is a command-line website scanner written in Ruby. It answers a simple question: what is behind a site? It detects the web server, the content manager (such as WordPress), frameworks, JavaScript libraries, analytics tools and, where it can, their versions. It does this with more than a thousand plugins, each looking for a different clue: a header, a `meta` tag, a default file.

In an investigation it tells you what a site is built with before you study it, or what version your own site is publishing. One important detail: by default (aggression level 1) it makes **a single HTTP request** per target. Levels 3 and 4 send many more, so use them only on sites you manage or are allowed to test.

## Installation

WhatWeb needs Ruby. On Debian or Ubuntu, the project wiki suggests `sudo apt install ruby ruby-dev libopenssl-ruby`. Then download the repository and install its dependencies:

```bash
git clone https://github.com/urbanadventurer/WhatWeb.git
cd WhatWeb
gem install bundler
bundle install
./whatweb --version
```

The wiki also describes `make install`, which installs WhatWeb system-wide and needs administrator rights. With `bundle install` you don't need to touch the system.

## Practical example

We'll identify the reserved domain `example.com` and save the result as JSON, using the default aggression level:

```bash
./whatweb --log-json=example-whatweb.json example.com
```

On screen you get one line per target. Each line starts with the address and the HTTP response code (for example `200 OK`), followed by the components detected in square brackets: the server, cookies, the page title, scripts and, when it can tell, the version. The JSON file holds the same information as data, ready to process with `jq`.

No sample output is shown here; these are the steps. To scan several sites, put their addresses in a file and pass it with `-i list.txt`.

## Requirements and limitations

- Ruby. The wiki states that WhatWeb works in Ruby 2.x environments.
- It only sees what the site shows any visitor. Anything behind a login stays hidden.
- Detections are clues, not certainties. A site that hides its headers or code can give incomplete results.
- The plugin list changes with each release. The latest GitHub release is 0.6.4, from April 2026.
- It is free software under the GPLv2 licence.

## Common errors

- **`ruby: command not found`** → Ruby isn't installed. Install it with your package manager before continuing.
- **`bundle: command not found`** → run `gem install bundler` first.
- **Error compiling the `json` gem on an old macOS** → the wiki notes that on macOS Catalina the system Ruby can't build some gems. Install a newer Ruby.
- **Few results on a site that clearly uses common technologies** → try `-a 3`, which makes more requests. Use it only on authorised sites.

## Alternatives

urlscan.io shows the technologies and resources of a page in its report, without you sending requests from your own machine. Shodan identifies services from its own index. WhatWeb is the direct choice when you want a single, controlled lookup from your terminal.
