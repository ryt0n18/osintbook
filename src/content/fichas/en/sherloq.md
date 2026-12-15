---
titulo: "Sherloq"
descripcion: "Open-source digital image forensics toolset with a Python graphical interface. Helps spot edits through error level analysis and clone detection."
actualizada: 2026-12-15
---

## What it is and what it is for

Sherloq is an open-source toolset for digital image forensics. Its graphical interface, written in Python, brings
together techniques such as error level analysis (ELA), copy-move forgery detection, noise analysis, channel
histograms and metadata dumps.

In an investigation it helps check whether an image has been manipulated, for example a photo circulating as
evidence of something. A suspicious result does not prove manipulation: it shows where to look more closely. Any
conclusion should rest on the original image and its context.

## Installation

Sherloq uses Python 3.11 and is installed with `uv`, which the project recommends because it works the same on Linux,
macOS and Windows. From the folder where you want the project:

```bash
git clone https://github.com/GuidoBartoli/sherloq.git
cd sherloq
uv venv --python 3.11
uv pip install -r gui/requirements.txt
```

Then activate the environment (`source .venv/bin/activate` on Linux and macOS) and start the application with
`python -m gui.sherloq_app`. The full instructions are in the
[official repository](https://github.com/GuidoBartoli/sherloq#installation).

## Practical example

Open a public test image in the application. Review the metadata first, then run error level analysis. Note which
areas stand out and compare them with the rest of the picture. If an area looks suspicious, look for an original
version of the same photo to check it against.

## Requirements and limitations

- Python 3.11, `uv` and a screen for the graphical interface.
- The AI-backed tools need extra dependencies that are installed separately.
- Error level analysis or histogram checks do not prove manipulation on their own. Images compressed or resized by
  social networks produce false positives.
- The project marks some functions as experimental.

## Common errors

- **`uv: command not found`.** Install `uv` following its official guide, then repeat the command.
- **The application does not start.** Check that the virtual environment is active and that you are using Python 3.11.
- **Everything looks suspicious.** The image may have been compressed by a social network. Look for the original.

## Alternatives

FotoForensics offers error level analysis in the browser with nothing to install. It is faster for a first check,
while Sherloq lets you run several techniques on the same image.
