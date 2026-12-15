---
titulo: "pyWhat"
descripcion: "Command-line tool that identifies what kind of data a text or file contains, such as an identifier, a known format or an encoding."
actualizada: 2026-12-15
---

## What it is and what it is for

pyWhat is an open-source tool that tries to identify what a text or file is. It recognises known formats and
patterns, such as certain identifiers, encodings and data types, and can search inside a file. Its logic is based on
rules maintained by the project, which anyone can review in the repository.

In an investigation it helps classify loose strings found in a document or a record: is it an identifier, base64, a
hash? The answer is indicative: it shows which pattern matches, but it does not prove where the data came from.

## Installation

pyWhat is installed with pip3 and adds the `what` and `pywhat` commands:

```bash
pip3 install pywhat
```

The official repository, with alternative installation methods, is at
[github.com/bee-san/pyWhat](https://github.com/bee-san/pyWhat).

## Practical example

Any test text, for example a string with no meaning of its own:

```bash
what "Hola mundo"
```

The output shows which patterns match, if any. If none match, the tool did not find a known type, which is also a
result. Then try a plain text test file to see how it searches inside files.

## Requirements and limitations

- Python 3 and pip.
- Identifications are probabilistic: a pattern can match without the data being what it looks like.
- The version published on PyPI is the one to use as a reference; repository features may be ahead of it.
- It does not decrypt or recover hidden information.

## Common errors

- **`command not found: what`.** The pip scripts folder is not on your PATH. Check the installation with
  `pip3 show pywhat`.
- **Too many results.** Use the full text rather than short fragments, which match more patterns.
- **A result looks wrong.** Check the type it reports against the documentation of that format before relying on it.

## Alternatives

To identify specific hashes, dedicated hash tools give more detail. pyWhat is useful for a first general
classification of texts and files.
