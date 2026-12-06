# File size

The size of the active file — or of your selection — in the status bar. Our take on *File Size*.

## Use it

- It shows up bottom-left (or right) as `12.4 KB`; with a selection it reads `Selection: 340 B`.
- **Click it** (or run **DevTools: Show File Size Details**) to print a table to the **File Size** Output channel:

```text
+----------------+---------------------------+
| Name           | /work/app/data.json       |
| Scope          | Whole document            |
| Language       | json                      |
| Lines          | 1,204                     |
| Characters     | 38,415                    |
| Size (bytes)   | 38,415 B                  |
| Size (decimal) | 38.4 KB                   |
| Size (binary)  | 37.5 KiB                  |
| Gzip           | 6.12 KB                   |
| Brotli         | 4.98 KB                   |
| Modified       | 12/6/2026, 10:12:03 AM    |
+----------------+---------------------------+
```

- Saved files show the size on disk; edited or unsaved text shows the size of the text as UTF-8, and the table notes any difference from disk.
- Gzip and Brotli are skipped over 5 MB.

## Settings

| Setting | Default | What it does |
| --- | --- | --- |
| `devToolsViewer.fileSize.enabled` | `true` | Show the status-bar item |
| `devToolsViewer.fileSize.showGzip` | `false` | Add the gzipped size to the status bar |
| `devToolsViewer.fileSize.unit` | `decimal` | `decimal` (KB = 1000) or `binary` (KiB = 1024) |
| `devToolsViewer.fileSize.alignment` | `left` | `left` or `right` side of the status bar |
