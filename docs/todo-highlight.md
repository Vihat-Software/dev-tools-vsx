# TODO highlight

Highlights annotation keywords such as `TODO:` and `FIXME:` in your text, and lists them. Our take on _TODO Highlight_.

It works in every language. Files over 1 MB are skipped.

## What it finds

- `TODO:` (amber) and `FIXME:` (pink) by default, each marked on the scroll bar too
- Your own keywords, each with its own style: `{ "text": "NOTE:", "color": "#fff", "backgroundColor": "#07f" }`
- Case-sensitive by default; turn it off with `isCaseSensitive`
- A custom regex to restrict where keywords count, e.g. only in comments: `(//|#)\s*{word}.*` (`{word}` stands for the keyword list)

## Commands

- **DevTools: Toggle TODO Highlight** — turn it on or off everywhere
- **DevTools: List TODO Annotations in File** — pick one to jump to its line
- **DevTools: List TODO Annotations in Workspace** — scans the workspace (skipping `exclude` globs), also writes the results to the "DevTools TODO" output channel

## Settings

| Setting                                        | Does                                                                                               |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `devToolsViewer.todoHighlight.enable`          | Master switch. Default: on                                                                         |
| `devToolsViewer.todoHighlight.keywords`        | Strings or style objects (`color`, `backgroundColor`, `fontWeight`, `border`, …). Empty = defaults |
| `devToolsViewer.todoHighlight.defaultStyle`    | Style for keywords given as plain strings                                                          |
| `devToolsViewer.todoHighlight.isCaseSensitive` | Match case exactly. Default: on                                                                    |
| `devToolsViewer.todoHighlight.customRegex`     | Regex template with `{word}`                                                                       |
| `devToolsViewer.todoHighlight.languages`       | Language ids to highlight; `"*"` = all, `"!markdown"` excludes                                     |
| `devToolsViewer.todoHighlight.exclude`         | Globs skipped by the workspace list                                                                |
