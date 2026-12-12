---
titulo: "searchcode"
descripcion: "Service that analyses and searches code in any public git repository: languages, complexity, text search and credential detection, via web or API."
actualizada: 2026-12-12
---

## What it is and what it's for

searchcode is a service for **understanding a public code repository without downloading it**. You give it a repository address and it returns an analysis: which languages it uses, how many lines and files it has, its complexity, the technologies it relies on, and code-quality and security findings. It can also search text inside that repository and read individual files.

Today the service works **one repository at a time**: it is not a global code search engine. You use it from its website, a REST API or an MCP server, a connection designed for AI assistants to query it. Its home page says it is free during the beta, with no sign-up or key.

It helps you to:

- Get a quick feel for an open-source project before adopting it.
- Check your own repository for forgotten keys and tokens (its analysis includes a credential summary with file, line and confidence).
- Find where a function or a string is used inside a repository.

## Installation

Nothing to install: go to https://searchcode.com/ and paste a repository address. To use it from a terminal, call its API; for an AI assistant, add its MCP server at `https://api.searchcode.com/v1/mcp` (with Claude Code: `claude mcp add --transport http searchcode https://api.searchcode.com/v1/mcp`).

## Practical example

Scenario: you want to get to know an open-source project before adopting it. Tested with the REST API on `boyter/scc` (its own author's repository).

1. Ask for the repository analysis:

   ```bash
   curl -s -X POST -H 'Content-Type: application/json' \
     "https://api.searchcode.com/api/v1/code_analyze?client=my-test" \
     -d '{"repository":"https://github.com/boyter/scc","detail_level":"summary"}'
   ```

2. The answer is JSON. Summary: 217 files and about 91,000 lines, nearly 80 % of it Go (185 files); the rest is mostly JSON, Markdown, HTML and scripts.
3. Search for a term inside the repository:

   ```bash
   curl -s -X POST -H 'Content-Type: application/json' \
     "https://api.searchcode.com/api/v1/code_search?client=my-test" \
     -d '{"repository":"https://github.com/boyter/scc","query":"ignore","max_matches_per_file":1}'
   ```

   It returned 1,123 matches, showing the first 20 with file, line and context.
4. For quality or security findings use `code_get_findings`; for a file's content, `code_get_file`. The full list of functions is in the site's `openapi.json` file.

## Requirements and limitations

- **Public** repositories only. The address you type is sent to the service.
- Free during the beta, according to its home page; there is an enterprise offering.
- It is not a search engine over all of GitHub: it analyses the repository you point it at.
- A credential finding can be a false positive: review it by hand.

## Common errors

- **`404 page not found` on an old address such as `/api/codesearch_I/`** → that API no longer exists. Use `https://api.searchcode.com/api/v1/<function>`.
- **The search returns `has_more: true`** → there are more results than shown; refine the query or use the `code_filter` and `max_matches_per_file` options.

## Alternatives

To check **your own repository locally**, including its commit history, Gitleaks is more thorough and sends nothing out. To search the code of **web pages** rather than repositories, PublicWWW.
