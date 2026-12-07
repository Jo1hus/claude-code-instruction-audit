# Claude Code Instruction Audit

Review CLAUDE.md for oversized sections, duplicate headings and unchecked instructions.

## Quick start

Open the GitHub Pages demo from the repository link, or serve the folder locally:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in a modern browser. Paste input or open a UTF-8 file of up to 5 MiB. Select **Audit instructions** to get a downloadable result. **Try example** loads a sample.

## Input and behavior

Paste a CLAUDE.md file to see duplicate ATX headings, unfinished checklist items, and sections over 80 lines. The line threshold is an editorial heuristic for review.

All processing runs in your browser. The tool does not send input data to an API.

## Development

Run `node --test` from the project folder with Node.js 22 or later. See `tool.mjs` for the processing logic and `browser.mjs` for the browser interface.

[Claude Code documentation](https://code.claude.com/docs/en/how-claude-code-works)

## License

MIT. See [LICENSE](LICENSE).
