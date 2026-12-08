# JSON formatters and tools

Several ways to format and transform JSON. Nothing here runs unless you pick it: the extension never becomes your default formatter.

## Formatters

Pick one with the `devToolsViewer.json.formatter` setting; it is used by **Format Document With… → Dev Tools Viewer** and **Format Selection**. Or run **DevTools: Format JSON With…** to choose per run.

| Formatter | Result | Comments |
| --- | --- | --- |
| `standard` | Plain `JSON.stringify`, one value per line | not supported |
| `compact` | Objects expanded, arrays of primitives on one line | not supported |
| `sorted` | Standard layout with keys sorted A→Z at every level | not supported |
| `fractured` (default) | Table-aligned, see [FracturedJson](fractured-json.md) | kept |

Indentation follows the editor.

## Commands

All work on the selection, or the whole file when nothing is selected.

- **Format JSON With…**: choose a formatter.
- **Minify JSON**: one line (handles comments).
- **Sort JSON Keys (A→Z / Z→A)**: sorts every object, deeply.
- **Escape as JSON String** / **Unescape JSON String**: turns text into a quoted, escaped string and back (the quotes are optional when unescaping).

## Limits

- Files or selections over 5 MB are skipped.
- `standard`, `compact`, `sorted` and the sort commands go through `JSON.parse`: numbers beyond double precision lose digits, and integer-like keys are emitted first in ascending order. Use `fractured` if that matters.
