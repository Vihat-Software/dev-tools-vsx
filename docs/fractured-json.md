# FracturedJson formatter

Formats JSON so it stays readable *and* compact: short arrays and objects stay on one line, similar rows are aligned like a table, and only big containers are expanded. It uses the same [FracturedJson](https://github.com/j-brooke/FracturedJson) engine as the viewer.

## Sample

Input:

```json
{"name":"demo","points":[{"x":1,"y":10.5},{"x":20,"y":3},{"x":300,"y":42.25}],"tags":["a","b","c"]}
```

Output:

```json
{
    "name"  : "demo",
    "points": [ {"x": 1, "y": 10.5}, {"x": 20, "y": 3}, {"x": 300, "y": 42.25} ],
    "tags"  : ["a", "b", "c"]
}
```

Longer lists of similar rows are aligned into columns instead of being put on one line.

## Use it

- **Format Document / Format Selection:** the formatter is opt-in and never the default. Run **Format Document With…** → **Dev Tools Viewer** once, or set `"[json]": { "editor.defaultFormatter": "vihatsoftware.dev-tools-viewer" }` to make it stick. Works for `json` and `jsonc`.
- **DevTools: Format with FracturedJson:** right-click in a JSON file, or on selected JSON text in *any* file type.
- **DevTools: Minify JSON:** collapses the document or selection to one line.

## Settings

All under `devToolsViewer.fracturedJson.*`:

| Setting | Default | What it does |
| --- | --- | --- |
| `maxTotalLineLength` | `120` | Longest line allowed for inlined or table rows |
| `maxInlineComplexity` | `2` | Deepest nesting allowed on one line |
| `maxCompactArrayComplexity` | `2` | Deepest nesting inside a multi-line compact array |
| `maxTableRowComplexity` | `2` | Deepest nesting inside an aligned table row |
| `minCompactArrayRowItems` | `3` | Minimum items per row of a compact array |
| `alwaysExpandDepth` | `-1` | Containers up to this depth are always expanded |
| `nestedBracketPadding` / `simpleBracketPadding` | `true` / `false` | Space inside brackets |
| `colonPadding` / `commaPadding` / `commentPadding` | `true` | Spaces after `:` `,` and comments |
| `preserveBlankLines` | `false` | Keep blank lines from the input |
| `allowTrailingCommas` | `false` | Accept trailing commas |
| `numberListAlignment` | `Decimal` | `Left`, `Right`, `Decimal` or `Normalize` |
| `tableCommaPlacement` | `BeforePaddingExceptNumbers` | Where commas go in tables |
| `commentPolicy` | `Preserve` | `TreatAsError`, `Remove` or `Preserve` |
| `useTabs` / `indentSize` | unset | Unset follows the editor's own indentation |
