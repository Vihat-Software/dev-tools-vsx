# Toggle quotes

Cycle the quotes around the cursor from the keyboard. Our take on *Toggle Quotes*.

Put the cursor (or a selection) between a pair of quotes on a line and press `Alt+Q`, or right-click → **DevTools: Toggle Quotes**. The pair switches to the next one in the list: `"` → `'` → `` ` `` → `"`.

- Works on every cursor when you have several.
- Escaped quotes (`\"`) are ignored.
- If the line has no matching pair around the cursor, nothing changes.

## Sample

```text
const a = "hello";   →   const a = 'hello';   →   const a = `hello`;
```

## Settings

| Setting | Does |
| --- | --- |
| `devToolsViewer.toggleQuotes.chars` | Quote characters to cycle through. Each item is a string (`"'"`), a pair (`["<", ">"]`) or `{ "begin": "<", "end": ">" }`. Default: `"`, `'`, `` ` `` |
