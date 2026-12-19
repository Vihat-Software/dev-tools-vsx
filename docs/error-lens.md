# Error Lens

The most severe diagnostic of each line (error, warning or info) is printed after the line's text, on a tinted line — no hovering over squiggles. Our take on *Error Lens*. It reads VS Code's own diagnostics, so whatever feeds the Problems panel (TypeScript, CSS, ESLint, …) shows up.

Try `samples/error-lens.css`: unknown properties, an empty rule and a duplicate declaration are warnings; a missing value and a missing brace are errors.

The viewer's own editors show it too (Settings → Interface → Inline diagnostics), for the languages Monaco validates there (JSON).

## Settings

| Setting | Default | What it does |
| --- | --- | --- |
| `devToolsViewer.errorLens.enabled` | `true` | Master switch |
| `devToolsViewer.errorLens.severity` | `["error", "warning", "info"]` | Levels shown inline (`hint` is also available) |
