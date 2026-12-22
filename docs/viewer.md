# Viewer

Rich, read-only viewers for the files VS Code doesn't show well. It is the same viewer as the Dev Tools browser extension, running inside your editor.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../screenshots/vscode/light/viewer-log.gif">
  <img alt="Log viewer with level highlighting" src="../screenshots/vscode/dark/viewer-log.gif">
</picture>

## Formats

| Format     | Files                    | What you get                                                                                               |
| ---------- | ------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Log        | `.log`                   | Level highlighting (error / warn / info / debug), ANSI colors, search, live follow while the file grows    |
| HAR        | `.har`                   | Network request table with filters, headers, payloads, timings and response bodies                         |
| JSON       | `.json`                  | Formatted view that expands nested JSON inside strings, shows epoch timestamps as dates, and can sort keys |
| JSON Lines | `.jsonl` `.ndjson`       | Table view with auto-detected columns, level / text / column filters and group-by                          |
| CSV / TSV  | `.csv` `.tsv`            | Table view with column filters and group-by                                                                |
| Markdown   | `.md` `.markdown`        | Rendered preview (with math), outline and source                                                           |
| SVG        | `.svg`                   | Rendered preview and source; download as PNG / JPG / WebP at a size you set                                |
| GraphQL    | `.graphql` `.gql`        | Syntax-highlighted view                                                                                    |
| Lottie     | `.lottie` `.lottie.json` | Animated preview with playback controls, plus the source JSON                                              |

## Previews

### JSON

Nested JSON inside strings is expanded, epoch timestamps get a date hint, and keys can be sorted. Each option toggles from the toolbar.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../screenshots/vscode/light/viewer-json.gif">
  <img alt="JSON viewer toggling Expand Nested, Sort Keys and Epoch Hints" src="../screenshots/vscode/dark/viewer-json.gif">
</picture>

### JSON Lines and CSV / TSV

Columns are detected automatically. Search and filter by level or field; **Group by** folds rows under one header per value with a count (Shift+click a header folds or unfolds all). The tab shows how many rows match.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../screenshots/vscode/light/viewer-jsonl.gif">
  <img alt="JSON Lines table filtered by a search term" src="../screenshots/vscode/dark/viewer-jsonl.gif">
</picture>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../screenshots/vscode/light/viewer-csv.png">
  <img alt="CSV table view" src="../screenshots/vscode/dark/viewer-csv.png">
</picture>

### SVG

Switch between the rendered preview and the source, zoom, and download as PNG, JPG or WebP.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../screenshots/vscode/light/viewer-svg.gif">
  <img alt="SVG preview and source tabs with zoom" src="../screenshots/vscode/dark/viewer-svg.gif">
</picture>

### Markdown

Rendered preview with math, tables, code blocks and an outline.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../screenshots/vscode/light/viewer-markdown.png">
  <img alt="Markdown preview with outline" src="../screenshots/vscode/dark/viewer-markdown.png">
</picture>

### HAR

Network request table with All / Fetch/XHR / WS filters, plus headers, payloads, timings and response bodies per request.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../screenshots/vscode/light/viewer-har.png">
  <img alt="HAR request table" src="../screenshots/vscode/dark/viewer-har.png">
</picture>

### GraphQL

Syntax-highlighted `.graphql` / `.gql` files.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../screenshots/vscode/light/viewer-graphql.png">
  <img alt="GraphQL viewer" src="../screenshots/vscode/dark/viewer-graphql.png">
</picture>

### Lottie

Animated preview with playback controls, plus the source JSON.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../screenshots/vscode/light/viewer-lottie.png">
  <img alt="Lottie preview with playback controls" src="../screenshots/vscode/dark/viewer-lottie.png">
</picture>

### Themes

The first open follows your VS Code light or dark theme. Pick another palette from the theme menu and it is remembered.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../screenshots/vscode/light/viewer-themes.gif">
  <img alt="Switching the viewer theme" src="../screenshots/vscode/dark/viewer-themes.gif">
</picture>

## Editor extras

The viewer's editors share the editor features of this extension: comments colored by tag (`!` `?` `*` `//` `todo`), `TODO:` / `FIXME:` highlight, color highlight (hex, rgb, hsl, names, `var(--x)` / `$x` / `@x`) and gutter thumbnails for data-URI and inline `<svg>` images. Toggle them in the viewer settings (Settings → Interface).

## Open a file

- **Explorer:** right-click a supported file → **DevTools: Open in Viewer**.
- **Editor tab bar:** click the Dev Tools button, or use the `…` menu.
- **Open With…:** right-click → **Open With…** → **Dev Tools Viewer**, or **Reopen Editor With…** for the file you're in.
- **Open in Viewer As…:** pick the format yourself when the extension doesn't match the content (a `.txt` that is really JSON Lines, say).
- **Selection:** select text in any editor → right-click → **DevTools: Open Selection in Viewer As…** to view it as JSON, log, Markdown and more in a side panel. These side panels have an **Edit** button that shows an editor next to a live preview. Changes stay in the panel — use Copy or Download to take them out. The editor there also supports [Toggle Quotes](toggle-quotes.md).

The viewer never replaces your default editor.

## Good to know

- Files opened from disk are read-only. The viewer follows the file as it changes (250 ms debounce), so you can tail a growing log; edit in VS Code's own editor.
- The first open follows your VS Code light or dark theme. Pick any other palette from the viewer's theme menu and it is remembered.
- Everything runs locally; your files are never uploaded.
