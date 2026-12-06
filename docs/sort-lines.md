# Sort lines

Sort, reverse, shuffle and de-duplicate lines from the Command Palette. Our take on *Sort lines*.

## Commands

| Command | Does |
| --- | --- |
| **DevTools: Sort Lines Ascending** | Plain ascending order |
| **DevTools: Sort Lines Descending** | Plain descending order |
| **DevTools: Sort Lines (Case Insensitive)** | Ignores case |
| **DevTools: Sort Lines (Case Insensitive, Unique)** | Ignores case and drops duplicates |
| **DevTools: Sort Lines (Natural)** | Numbers sort by value: `item2` before `item10` |
| **DevTools: Sort Lines by Length** | Shortest first |
| **DevTools: Sort Lines by Length (Descending)** | Longest first |
| **DevTools: Sort Lines (Unique)** | Sorts and drops duplicates |
| **DevTools: Reverse Lines** | Flips the order |
| **DevTools: Shuffle Lines** | Random order |
| **DevTools: Remove Duplicate Lines** | Drops repeats, keeps the original order |

## Sample

```text
banana            apple
Apple      →      banana       (Sort Lines (Case Insensitive, Unique))
cherry            cherry
apple
```

## Scope

- **Selections:** each selection is sorted on its own, so you can sort several blocks at once with multiple cursors. A selection that ends at column 0 doesn't include that last line.
- **No selection** (or a selection inside one line): the whole document.
- A final newline at the end of the file stays at the end.

## Settings

| Setting | Default | What it does |
| --- | --- | --- |
| `devToolsViewer.sortLines.filterBlankLines` | `false` | Drop blank lines while sorting |
