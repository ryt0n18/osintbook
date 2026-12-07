---
titulo: "yt-dlp"
descripcion: "Download videos and their metadata from thousands of sites from the command line, and keep a copy before they disappear. Free and open source."
actualizada: 2026-12-05
---

## What it is and what it's for

yt-dlp is a **command-line** program that downloads video and audio from thousands of websites: video platforms,
social networks, news outlets and more. It started as a continuation of youtube-dl and is now the reference
project, with new releases every few weeks.

For investigators, its main value is **preservation**. Videos get deleted, edited or made private, and a local copy
with its data is often the only way to prove later what was published. Besides the video itself, yt-dlp can save:

- the **metadata**: title, channel, upload date, duration, description, tags, view count and so on;
- the **thumbnail**, **subtitles** and, on some sites, **comments**;
- just a **section** of the video, if you don't need all of it.

It's free software under the Unlicense, which places it in the public domain.

## Installation

Pick one route (the commands for each system are listed on this page):

- **With pip**, Python's installer (Python 3.11 or later): installs yt-dlp with its recommended extras. To update,
  run the same command again.
- **With a package manager**: Homebrew on macOS or winget on Windows.
- **With the standalone executable** from the repository's releases page: `yt-dlp.exe` on Windows and
  `yt-dlp_macos` on macOS, no Python needed. Update it with `yt-dlp -U`.

The documentation strongly recommends two extra pieces:

- **ffmpeg**, to merge video and audio when the site serves them separately (which is almost always the case for
  high quality).
- **A JavaScript runtime** such as Deno (recommended) or Node.js, required for full YouTube support.

## Practical example

Let's preserve a public video: *Big Buck Bunny*, the open short film published by the Blender Foundation. Tested
with yt-dlp 2026.11.23 on Linux.

First, check its details without downloading anything:

```bash
yt-dlp --skip-download --print "%(title)s | %(uploader)s | %(upload_date)s | %(duration_string)s" "https://www.youtube.com/watch?v=aqz-KE-bpKQ"
```

```text
Big Buck Bunny 60fps 4K - Official Blender Foundation Short Film | Blender | 20141110 | 10:35
```

Next, save the full metadata and the thumbnail, with file names that start with the upload date:

```bash
yt-dlp --skip-download --write-info-json --write-thumbnail -o "%(upload_date)s_%(id)s.%(ext)s" "https://www.youtube.com/watch?v=aqz-KE-bpKQ"
```

You get two files: `20141110_aqz-KE-bpKQ.info.json`, with 64 fields (including the 61 available formats), and the
thumbnail `20141110_aqz-KE-bpKQ.webp`.

Finally, download only the first 15 seconds at 480p or lower:

```bash
yt-dlp -f "bv*[height<=480]+ba/b[height<=480]" --download-sections "*0:00-0:15" -o "%(upload_date)s_%(id)s.%(ext)s" "https://www.youtube.com/watch?v=aqz-KE-bpKQ"
```

Result: a 15-second, 854×480 `.mp4` of 1.2 MB. Run `yt-dlp -F <url>` to list the formats before choosing. If the
copy may be used as evidence, write down when you downloaded it and record the file's hash with `sha256sum`.

## Requirements and limitations

- Runs on Linux, macOS and Windows. The pip route needs Python 3.11 or later.
- Without **ffmpeg** it can't merge separate video and audio streams or convert formats.
- Sites change all the time and break downloads: **keep yt-dlp up to date**. If a site fails, try the `nightly`
  build first, which the project recommends for regular users.
- Private or age-restricted content only downloads if you pass the cookies from your own session
  (`--cookies-from-browser`).
- Downloading a video gives you no rights over it: respect copyright and each site's terms.

## Common errors

- **`WARNING: [youtube] No supported JavaScript runtime could be found`** → install Deno or, if you already have
  Node.js, add `--js-runtimes node` to the command.
- **Video with no sound, or video and audio in two files** → ffmpeg is missing or not on your `PATH` (the list of
  folders where the system looks for programs). Install it and download again.
- **`HTTP Error 403: Forbidden`, or a site that used to work stops working** → update: `yt-dlp -U` for the
  executable, or rerun the pip command. If it still fails, switch to `nightly`.
- **You updated with `yt-dlp -U` and it still fails** → `-U` only works for the standalone executable. If you
  installed with pip, Homebrew or winget, update with that same tool.
- **"Sign in to confirm you're not a bot"** → the site wants a logged-in session. Use
  `--cookies-from-browser firefox` (or your browser) with your own account.

## Alternatives

yt-dlp is the most complete and best-maintained way to download video from the command line: if a site is
supported, it's almost certainly the best option. If you'd rather avoid the terminal, there are desktop programs
that run yt-dlp under the hood. To save the whole page (text, visible comments, context) as well as the video,
pair it with a web archive such as the Wayback Machine.
