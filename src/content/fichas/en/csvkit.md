---
titulo: "csvkit"
descripcion: "Command-line toolkit to read, cut, summarise and query CSV files. Useful for organising lists exported from an investigation."
actualizada: 2026-12-15
---

## What it is and what it is for

csvkit is a set of open-source utilities for working with CSV files from the terminal. It lets you select columns,
view data as a readable table, compute statistics and run SQL queries on a file, without opening a spreadsheet.

In an investigation it helps clean and combine lists exported from other tools: search results, domain inventories
or public registers. Because it runs in the terminal, you can chain the commands in scripts and repeat the same
process on new data.

## Installation

csvkit is installed with pip. It needs Python:

```bash
pip install csvkit
```

The official documentation, with the full list of commands, is at
[csvkit.readthedocs.io](https://csvkit.readthedocs.io/en/latest/).

## Practical example

A sample file with fictitious data, `ejemplo.csv`:

```csv
nombre,dominio
Ana,example.com
Luis,example.org
```

Three commands on that file:

```bash
csvlook ejemplo.csv
csvcut -c dominio ejemplo.csv
csvstat ejemplo.csv
```

`csvlook` prints a readable table, `csvcut` extracts only the column you name and `csvstat` summarises each column.

## Requirements and limitations

- Python and pip.
- Very large files can take a long time to process.
- A malformed CSV (unclosed quotes, mixed separators) produces errors or incomplete results.
- It does not replace a database when the data changes constantly.

## Common errors

- **`UnicodeDecodeError`.** The file is not UTF-8. Set the encoding with the command's `-e` option.
- **Shifted columns.** The separator is not a comma. Use `-d` to set the right delimiter.
- **`command not found`.** The commands are not on your PATH. Check the scripts folder of your Python installation.

## Alternatives

For a one-off query, a spreadsheet is enough. csvkit pays off when the file is large, when the process repeats or
when you want to keep it in a script.
