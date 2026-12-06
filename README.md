# Dev Tools Viewer

A developer toolkit for VS Code: a rich viewer for the files the editor doesn't show well, plus a handful of everyday editor tools. Each feature is our own take — rebuilt, merged and extended from older single-purpose extensions — and has its own guide with samples.

## Core features

| Feature                     | What it does                                                                                               | Guide                                            |
| --------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| **Viewer**                  | Log, HAR, JSON, JSON Lines, CSV/TSV, Markdown, SVG, GraphQL and Lottie in purpose-built, read-only viewers | [docs/viewer.md](docs/viewer.md)                 |
| **FracturedJson formatter** | Compact, table-aligned JSON formatting, plus Minify JSON                                                   | [docs/fractured-json.md](docs/fractured-json.md) |
| **SVG components**          | Open the `<svg>` of a React / React Native component in the SVG viewer                                     | [docs/svg-component.md](docs/svg-component.md)   |
| **Gutter preview**          | Image thumbnails in the gutter and on hover for paths, URLs, data URIs and inline SVG                      | [docs/gutter-preview.md](docs/gutter-preview.md) |
| **Sort lines**              | Sort, reverse, shuffle and de-duplicate lines                                                              | [docs/sort-lines.md](docs/sort-lines.md)         |
| **File size**               | Status-bar size of the file or selection, with a gzip / brotli breakdown                                   | [docs/file-size.md](docs/file-size.md)           |

Everything runs locally. Your files are never uploaded.

## Viewer formats

| Format     | Files                    |
| ---------- | ------------------------ |
| Log        | `.log`                   |
| HAR        | `.har`                   |
| JSON       | `.json`                  |
| JSON Lines | `.jsonl` `.ndjson`       |
| CSV / TSV  | `.csv` `.tsv`            |
| Markdown   | `.md` `.markdown`        |
| SVG        | `.svg`                   |
| GraphQL    | `.graphql` `.gql`        |
| Lottie     | `.lottie` `.lottie.json` |

What each one shows is in the [viewer guide](docs/viewer.md).

## Getting started

Right-click a supported file → **DevTools: Open in Viewer**, or run any **DevTools:** command from the Command Palette. The viewer never replaces your default editor. Every option is in the guides above.

## Also from Dev Tools

The same toolkit, everywhere you work:

- **Browser extension:** [Chrome](https://chromewebstore.google.com/detail/dev-tools/gcecmidinacmilemedojgacnkomjcgmo) · [Firefox](https://addons.mozilla.org/en-US/firefox/addon/vhs-dev-tools/) · [Edge](https://microsoftedge.microsoft.com/addons/detail/gccbghfhaoeddbjahfabifhplcmhiaeg). The viewer on any raw file you open in the browser, plus a popup that detects pasted JWTs, dates, cURL, cron, colors and more, and standalone tools like Diff Compare and Network+.
- **Desktop app (macOS):** the popup tools in a menu-bar app. Get it at [github.com/Vihat-Software/dev-tools-desktop](https://github.com/Vihat-Software/dev-tools-desktop).

## Feedback

Questions or ideas: https://vihatsoftware.com

## License

Copyright © Vihat Software. All rights reserved. Free to install and use; see the LICENSE.txt file in this package for the full terms.
