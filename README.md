# Dev Tools Viewer

A developer toolkit for VS Code: a rich viewer for the files the editor doesn't show well, plus a handful of everyday editor tools. Each feature is our own take — rebuilt, merged and extended from older single-purpose extensions — and has its own guide with samples.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="screenshots/vscode/light/viewer-json.gif">
  <img alt="JSON viewer" src="screenshots/vscode/dark/viewer-json.gif">
</picture>

## Core features

| Feature                     | What it does                                                                                                                             | Guide                                              |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| **Viewer**                  | Log, HAR, JSON, JSON Lines, CSV/TSV, Markdown, SVG, GraphQL and Lottie in purpose-built, read-only viewers                               | [docs/viewer.md](docs/viewer.md)                   |
| **FracturedJson formatter** | Compact, table-aligned JSON formatting, plus Minify JSON                                                                                 | [docs/fractured-json.md](docs/fractured-json.md)   |
| **JSON formatters**         | Standard, compact, sorted-keys and FracturedJson formatting; minify, sort keys, escape / unescape                                        | [docs/json-tools.md](docs/json-tools.md)           |
| **SVG components**          | Open the `<svg>` of a React / React Native component in the SVG viewer                                                                   | [docs/svg-component.md](docs/svg-component.md)     |
| **Gutter preview**          | Image thumbnails in the gutter and on hover for paths, URLs, data URIs and inline SVG                                                    | [docs/gutter-preview.md](docs/gutter-preview.md)   |
| **Error Lens**              | Shows each line's most severe error, warning or info after its text, on a tinted line                                                    | [docs/error-lens.md](docs/error-lens.md)           |
| **Pretty TS errors**        | Hover a TypeScript error to see its long types formatted and highlighted                                                                 | [docs/pretty-ts-errors.md](docs/pretty-ts-errors.md)|
| **Import Cost**             | Shows the minified + gzipped size of each imported package after its import/require line (opt-in)                                        | [docs/import-cost.md](docs/import-cost.md)         |
| **Color highlight**         | Highlights hex, rgb, hsl, hwb, lch, named colors and color variables right in the text                                                   | [docs/color-highlight.md](docs/color-highlight.md) |
| **TODO highlight**          | Highlights `TODO:` / `FIXME:` and your own keywords, colors comments by tag (`!` `?` `*` `//`), and lists them for the file or workspace | [docs/todo-highlight.md](docs/todo-highlight.md)   |
| **Toggle quotes**           | Cycle the quotes around the cursor between `"`, `'` and `` ` `` (`Alt+Q`); the quote list is configurable                                | [docs/toggle-quotes.md](docs/toggle-quotes.md)     |
| **Sort lines**              | Sort, reverse, shuffle and de-duplicate lines                                                                                            | [docs/sort-lines.md](docs/sort-lines.md)           |
| **Log lines**               | Insert a log for the selected variable (JS/TS, Go, PHP, Lua, Shell, Java); list, jump to and clear them                                  | [docs/log-lines.md](docs/log-lines.md)             |
| **File size**               | Status-bar size of the file, with a gzip / brotli breakdown                                                                             | [docs/file-size.md](docs/file-size.md)             |
| **Image Frame**             | Right-click an image → put it on a gradient or solid background with padding, rounded corners and a shadow, then copy or save it         | [docs/image-frame.md](docs/image-frame.md)         |

Everything runs locally. Your files are never uploaded.

## Also from Dev Tools

The same toolkit, everywhere you work:

- **Browser extension:** [Chrome](https://chromewebstore.google.com/detail/dev-tools/gcecmidinacmilemedojgacnkomjcgmo) · [Firefox](https://addons.mozilla.org/en-US/firefox/addon/vhs-dev-tools/) · [Edge](https://microsoftedge.microsoft.com/addons/detail/gccbghfhaoeddbjahfabifhplcmhiaeg). The viewer on any raw file you open in the browser, plus a popup that detects pasted JWTs, dates, cURL, cron, colors and more, and standalone tools like Diff Compare and Network+.
- **Desktop app (macOS):** the popup tools in a menu-bar app. Get it at [github.com/Vihat-Software/dev-tools-desktop](https://github.com/Vihat-Software/dev-tools-desktop).

## Feedback

Questions or ideas: https://vihatsoftware.com

## License

Copyright © Vihat Software. All rights reserved. Free to install and use; see the LICENSE.txt file in this package for the full terms.
