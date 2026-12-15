---
titulo: "YouTube Transcript API"
descripcion: "Python library that fetches subtitles and transcripts of public YouTube videos, including automatic ones. Respect copyright when you use them."
actualizada: 2026-12-15
---

## What it is and what it is for

YouTube Transcript API is an open-source Python library that fetches the subtitles of a public YouTube video, including
automatically generated ones, and lets you request a language or translate them. It does not need a headless browser.
It is not an official YouTube service.

In an investigation it turns the spoken content of a public video into text that you can search, quote or compare with
other sources. The result is third-party text: its use must respect copyright and YouTube's terms.

## Installation

The library is installed with pip and needs Python 3.8 or later:

```bash
pip install youtube-transcript-api
```

The official repository, with the full documentation, is at
[github.com/jdepoix/youtube-transcript-api](https://github.com/jdepoix/youtube-transcript-api).

## Practical example

A short script that requests the subtitles of a public video in Spanish or English. Replace `VIDEO_ID` with the
identifier of your own video or a public-domain one:

```python
from youtube_transcript_api import YouTubeTranscriptApi

ytt_api = YouTubeTranscriptApi()
transcript = ytt_api.fetch("VIDEO_ID", languages=["es", "en"])
```

The identifier is the part of the video URL that comes after `v=`.

## Requirements and limitations

- Python 3.8 or later, and pip.
- It only works with videos that have subtitles or transcripts available in the language you request.
- YouTube may limit or block requests from some IP addresses.
- It is not an official service: YouTube can change how it works and break the library.
- Do not redistribute full transcripts of other people's videos. Quote the necessary fragments and link to the video.

## Common errors

- **The video has no subtitles in that language.** Request another language or check whether the video has subtitles.
- **Connection error or block.** Wait a while or change network. If it persists, check the repository's issues.
- **The library stops working after a YouTube change.** Upgrade the package with
  `pip install --upgrade youtube-transcript-api`.

## Alternatives

yt-dlp downloads videos and can also download their subtitles from the command line. It is broader, but it does not
return the text directly inside a Python program.
