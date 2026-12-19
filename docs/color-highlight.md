# Color highlight

Marks the web colors it finds in your text. Our take on _Color Highlight_.

It works in every language. Documents up to 200 KB are highlighted whole; bigger ones only around what is on screen (±60 lines), so huge files stay fast.

Try it on `samples/color-highlight.css`.

## What it finds

- Hex: `#rgb`, `#rgba`, `#rrggbb`, `#rrggbbaa` (or `#aarrggbb` with `useARGB`)
- `rgb()` / `rgba()`, `hsl()` / `hsla()`, `hwb()`, `lch()` — comma or space syntax, `/` alpha, `%`, `deg` and `turn`
- CSS color names (`black`, `white`, `tomato`) — on by default, except in Markdown / plain text / LaTeX (`matchWords`, `matchWordsLanguages`)
- Bare values like `255, 128, 0` or `210, 100%, 50%` — opt in with `matchRgbWithNoFunction` / `matchHslWithNoFunction`
- Variables: `var(--brand)`, `$brand` (Sass), `@brand` (Less) and Stylus names, when the file defines them as a color (aliases of other variables work too)

## Commands

- **DevTools: Toggle Color Highlight** — turn it on or off everywhere
- **DevTools: Highlight Colors in Current File** — turn it back on and redraw

## Settings

| Setting                                                                               | Does                                                                                                                                    |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `devToolsViewer.colorHighlight.enable`                                                | Master switch. Default: on                                                                                                              |
| `devToolsViewer.colorHighlight.languages`                                             | Language ids to highlight; `"*"` = all, `"!markdown"` excludes                                                                          |
| `devToolsViewer.colorHighlight.markerType`                                            | `background` (default), `foreground`, `outline`, `underline`, `dot-before`, `dot-after` |
| `devToolsViewer.colorHighlight.markRuler`                                             | Mark colors on the scroll bar. Default: on                                                                                              |
| `devToolsViewer.colorHighlight.matchWords` / `matchWordsLanguages`                    | Highlight color names, and where                                                                                                        |
| `devToolsViewer.colorHighlight.useARGB`                                               | Read 8-digit hex as `#AARRGGBB`                                                                                                         |
| `devToolsViewer.colorHighlight.matchRgbWithNoFunction` / `rgbWithNoFunctionLanguages` | Bare RGB triples, and where                                                                                                             |
| `devToolsViewer.colorHighlight.matchHslWithNoFunction` / `hslWithNoFunctionLanguages` | Bare HSL triples, and where                                                                                                             |
