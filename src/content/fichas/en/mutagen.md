---
titulo: "Mutagen"
descripcion: "Python library for reading and editing metadata tags in audio and video files, such as ID3 or APEv2. Open source, with no external dependencies."
actualizada: 2026-12-15
---

## What it is and what it is for

Mutagen is an open-source Python library for reading and editing the metadata tags of audio files, such as ID3 tags in
MP3 or the tags of formats like FLAC and Ogg. It uses only Python's standard library, and its code is distributed under
GPL-2.0-or-later.

In an investigation it helps you review the information inside audio files you receive: creation date, the program
that generated them, an author or a device name, when that data is stored in the tags. It is a metadata analysis, not
proof of origin on its own.

## Installation

Mutagen needs Python 3.10 or later and is installed with pip:

```bash
pip install mutagen
```

The documentation and source code are at [github.com/quodlibet/mutagen](https://github.com/quodlibet/mutagen), and the
package page at [pypi.org/project/mutagen](https://pypi.org/project/mutagen/).

## Practical example

A short script that reads an audio file of your own or in the public domain:

```python
from mutagen import File

f = File("ejemplo.mp3")
print(f.info.length)
print(f.tags)
```

`f.info.length` shows the duration in seconds and `f.tags` the tags in the file. If the format has no tags, the result
may be empty.

## Requirements and limitations

- Python 3.10 or later, and pip.
- It reads and writes metadata only. It does not reconstruct or recover deleted audio.
- Tags can be forged or incomplete: they are not proof on their own.
- Removing metadata from a file that is not yours can alter evidence. Always work on a copy.

## Common errors

- **`ModuleNotFoundError: No module named 'mutagen'`.** It is installed in another Python environment. Use the same interpreter.
- **`f` is `None`.** The format is not supported, or the file is not audio. Check the extension and the content.
- **The tags are empty.** Many programs do not write tags, or they store them in another part of the same file.

## Alternatives

ExifTool reads metadata from images, videos and documents with a much wider scope, although it is a command-line tool
rather than a Python library.
