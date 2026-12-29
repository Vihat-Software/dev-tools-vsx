# Changelog — VS Code extension

## 1.14.16

### Fixed

- XLSX viewer: cells now show their Excel number format (e.g. 40% instead of 0.4, dates, currency).
- Log lines: logging a variable inside a multi-line destructuring (e.g. `const [
  { payload: a },
  ...
] = await Promise.all([...])`) now puts the log after the whole statement instead of right after that line.

## 1.14.15

### Changed

- DOCX, XLSX and RTF viewers: the document page and spreadsheet grid now stay white in dark themes, so colors, highlights and charts look exactly as authored.

## 1.14.14

### Changed

- Markdown preview: quotes (`>`) now show as a tinted card with an accent bar, tidy spacing, and a lighter style for nested quotes.
- Markdown preview: code blocks are now syntax-colored for more languages (shell/bash, Python, Go, Rust, Java, C/C++, C#, PHP, Ruby, Kotlin, Swift, Dart, Lua, PowerShell, Dockerfile, TOML/INI, Protobuf, SCSS, Less) and diffs show added and removed lines in color.

## 1.14.13

### Changed

- PowerPoint preview: presentation mode is removed here, because a VS Code panel can't go full screen.

### Fixed

- PowerPoint viewer: boxes, labels and tags grouped on a slide are no longer missing, and table cells without a fill no longer show a grey background or a black edge.
- PowerPoint viewer: text in Keynote-made decks now keeps its size, color, font and alignment, blank lines and "no wrap" labels lay out like in PowerPoint, so text no longer overflows, wraps or overlaps dividers.

## 1.14.12

### Added

- Word (.docx), Excel (.xlsx) and PowerPoint (.pptx) files now open in the viewer, with the same toolbar, slide rail and presentation mode as the browser extension.
- SVG viewer: a Resize button in the toolbar opens Resize Image for the file.
- Resize Image: sizes are capped at 16384 px per side and 100 megapixels, and typed or preset sizes are kept within that.
- JSON viewer: multi-line arrays show how many items they hold, and there is a Copy button for the formatted JSON.
- PowerPoint preview: hover a slide thumbnail to present from that slide.
- PowerPoint preview: the Present button now starts from the first slide; "From current slide" is in its options menu.

### Changed

- Frame Image and Resize Image use VS Code's own icons; only the viewer's Open buttons keep the Dev Tools logo.

### Fixed

- The Presentation options menu in the toolbar now opens.
- PowerPoint slides keep their own background and text colours, like the real Office.

## 1.14.11

### Changed

- The Markdown preview no longer shows a Print button, since VS Code can't open a print dialog.

### Added

- Works in untrusted (restricted mode) workspaces.
- Open the viewer on a file from a commit's revision (Git history / Timeline) from the tab menu and title bar.
- Log statements can be inserted for a selected condition such as `a && b`, `!user || user.id != id` or `value >= base && i < units.length - 1`.
- File info: the status bar and details table show the file extension and MIME type, plus pixel size and aspect ratio for images and videos.
- Resize Image: change an image's width and height (keep ratio, percent presets, PNG/JPEG/WebP) and save it as a new file.

## 1.14.10

### Added

- Scroll to top / bottom buttons in long Markdown, PDF, RTF, Word, PowerPoint and Excel previews, shown only when the page scrolls.
- PDF and Word previews: a Fit page / Fit width toggle in the toolbar. Fit width fills the screen width and scrolls freely; Fit page keeps one page in view and the mouse wheel steps page by page. Word documents now step page by page too.
- PDF preview: a Rotate button turns the pages counterclockwise, like the browser's own PDF viewer.

### Changed

- The "All icons" back button in the SVG sprite viewer now uses a proper icon.

## 1.14.9

### Added

- Pretty TS errors: hover a TypeScript error to see its long types formatted and highlighted, with copy and explain buttons. TypeScript's own message is shortened so types aren't shown twice.

## 1.14.8

### Added

- CSV, TSV and JSON Lines tables: group rows by a column, with a row count per group.

### Fixed

- Pressing Esc now closes dialogs, such as the JSON view of a JSON Lines row.
- CSV, TSV and JSON Lines tables: the row-number column is hidden when the first column already numbers the rows.
- Color highlighting no longer treats the start of a dotted number like `#192.168.2.5` as a color.

## 1.14.7

- Comment tags: a quoted glob like `'**/*.ts'` no longer starts a fake block comment, so later lines (e.g. one starting with `//`) are not struck through or recolored by mistake.

## 1.14.6

- Image Frame: right-click an image in the Explorer or its editor tab (or use the button in the image preview's title bar) → Frame Image. Put it on a gradient or solid background with padding, rounded corners and a shadow, then copy it or save it as PNG, JPEG or WebP.

## 1.14.5

- Markdown preview: inline `code` text is no longer orange, so it stays readable in light themes.

## 1.14.4

- Source Control: the Open in Viewer button moved from the Changes list to the top-right toolbar of the diff editor that opens when you select a changed file (still in the right-click menu).

## 1.14.3

- Import Cost: the minified + gzipped size of each imported package is shown after its import/require line, colored by weight. Off by default (sizes come from bundlephobia.com); turn on `devToolsViewer.importCost.enabled`.

## 1.14.2

- Gutter preview now resolves relative image paths and imports (`../assets/logo.png`) in files opened from Source Control (diffs and history), not just from disk.
- Error Lens: the most severe error, warning or info of each line is shown after its text on a tinted line, in every editor — from any language server (TypeScript, CSS, ESLint, …). Settings: `devToolsViewer.errorLens.enabled` and `.severity`. The viewer's own editors get it too (Settings → Interface).

## 1.14.1

- Source Control: the Open in Viewer button now shows on supported files in the Changes list.
- Viewer: comments are colored by their leading tag, `TODO:`/`FIXME:` are highlighted, colors are painted behind their text, and data-URI and inline `<svg>` images get a gutter thumbnail, in every viewer editor. Toggle them in Settings → Interface.
- Viewer: the gutter image preview now opens a larger, scaled-up image on hover, and remote image links now show in that hover.
- Viewer: inline `<svg>` written as JSX/TSX now gets a gutter preview in the viewer editors.
- Gutter preview no longer misses every inline `<svg>` in an HTML file whose comments mention a bare `<svg>`.

## 1.14.0

- TODO highlight now colors comments by their leading tag, like Better Comments: `// !` alert (red), `// ?` question (blue), `// *` highlight (green), `// TODO` (orange) and `// //` struck out, in colors that follow your theme. Works in line and block comments of most languages; add your own tags with `devToolsViewer.todoHighlight.commentTags.tags`.

## 1.13.3

- Word documents get an Outline panel listing their headings; click one to jump to it.

## 1.13.2

- RTF, Word, Excel and PowerPoint previews now follow the dark theme instead of staying bright white.

## 1.13.1

- Open Rich Text (.rtf) files as a formatted document (fonts, colors, highlights, shading), with a Source tab.

## 1.13.0

- Preview Word (.docx), Excel (.xlsx, .xls), PowerPoint (.pptx) and PDF files in the viewer. PowerPoint and PDF show a thumbnail panel and step through slides/pages with the mouse wheel and arrow keys, all four formats have a Print button, PowerPoint has a Presentation mode (optional auto-advance), and spreadsheets support column resizing, overflowing text and cell comments. Zoom replaces the font size for these files. Everything is rendered locally.

## 1.12.0

- New TODO highlight: `TODO:` and `FIXME:` (and your own keywords, each with its own colors) are highlighted in any file. Commands list the annotations in the current file or the whole workspace. Configure with `devToolsViewer.todoHighlight.*`.

## 1.11.8

- The editor title "Open in Viewer" button now also shows for diff tabs opened from the Git changes view, and opens the current version of the file.

## 1.11.7

- Viewer: in-page Markdown links like `[§1](#heading)` now scroll to the heading instead of navigating away.

## 1.11.6

- Viewer: sitemap.xml and sitemap index files open in a new Preview tab — a filterable list of URLs with last-modified, priority and change frequency, plus Copy, CSV and JSON export.

## 1.11.5

- Viewer: the Compare button is now hidden for files too large to hand off (over 2 MB) instead of opening an empty tool.
- Viewer: the Edit button now only appears for files with a real preview (Markdown, SVG, Lottie).

## 1.11.4

- Log Lines: the function name is now found for components declared with typed/destructured props or wrapped in `memo`/`forwardRef`.
- Log Lines: logging a variable from a multi-line `const { a, b } = useHook(…)` now inserts the line below the whole statement, not inside the call.

## 1.11.3

- Markdown preview: `.mdx` files now open in the viewer: JSX components show as labelled boxes (components that aren't imported are flagged "unresolved"), `<Kbd>` renders as a key, `{expressions}` show as chips, and import/export lines are hidden.
- Markdown preview: front matter now shows as an accent card (like the GitHub alerts) with monospace keys, and lists read as comma-separated values.

## 1.11.2

- Markdown preview: new Print button (and Ctrl/Cmd+P) prints or saves the whole preview as PDF, named after the document title, with cleaner page breaks (headings stay with their text; code blocks, tables and quotes aren't split).

## 1.11.1

- Edit mode: the left editor is now labeled "Editor" and the preview on the right no longer repeats a Source tab.
- Markdown preview: the outline panel now adapts to the window width — narrower on small windows and hidden on very narrow ones. The Outline checkbox is now remembered.
- File size: the status bar now also shows the size of non-text files such as images, PDFs and fonts, and clicking it shows their details.

## 1.11.0

- New color highlight: colors in any file get a colored background (or dot, outline, underline, text color) — hex, `rgb()`, `hsl()`, `hwb()`, `lch()`, color names such as `black` and `tomato` (not in Markdown / plain text), bare `r, g, b` / `h, s%, l%` values, and uses of `var(--x)` / `$x` / `@x` whose color is defined in the same file. Configure with `devToolsViewer.colorHighlight.*`; toggle from the command palette.
- Gutter preview shows icons faster: local images appear first and downloads follow, icons load in parallel, and icons outside the viewport stay while you scroll.

## 1.10.12

- Log lines: logging a parameter of a multi-line function, or a variable inside a hook callback like `useEffect(() => { … })`, now inserts inside that function instead of after it.
- Log lines: selecting a nested field like `b` in `A.b` now logs `A.b`.
- Smaller download: SVG minify and emoji shortcodes load only when used, and a duplicate math renderer is gone.

## 1.10.11

- Markdown preview: code blocks no longer show an extra blank line at the end.

## 1.10.10

- Markdown preview now shows relative images (e.g. a README's screenshots) from the file's folder and workspace.

## 1.10.9

- The Raw tab now has the same top and bottom padding as the editor view.

## 1.10.8

- Download can now convert XML → JSON, YAML → JSON, and JSON → YAML / XML.

## 1.10.7

- On narrower windows the viewer toolbar buttons and theme picker become compact icon buttons with tooltips, and the toolbar wraps onto a second row later than before.

## 1.10.6

- Viewer icons now use one consistent icon set.
- SVG viewer now opens more icon-sprite formats as an icon grid: sprites without an `xmlns`, with a BOM or HTML entities, icons defined as `<g>` under `<defs>`, stacks of nested `<svg>` icons, shared gradients/clip paths, `<style>` classes, and icons that `<use>` other icons.

## 1.10.5

- Gutter preview now shows icons from icon libraries — `lucide-*` (react, preact, vue, solid, svelte, angular, react-native), `@tabler/icons-react`, `@phosphor-icons/react`, `@ant-design/icons` — and your own SVG components, on each `<Icon />` and its `import` name (default, named, `A as B`, `import * as`, barrel files). One icon per line goes in the gutter; several on a line are drawn inline.
- Image imports (`import logo from './logo.png'`, `?react` SVGs) now preview where the name is used, e.g. `<img src={logo} />`.
- When a line has several image references, the gutter preview now draws each one inline before its reference instead of showing only the first.
- SVG component detection (gutter preview and Open SVG Component) is no longer thrown off by `<svg>` mentioned in a comment.

## 1.10.4

- Viewer: new Focus button hides the toolbar and the view tabs (Viewer/Raw etc.) for distraction-free reading (remembered across tabs and reloads); move the mouse to the top edge to slide the toolbar back in.
- Viewer: word wrap, minimap and font size are now remembered the next time a viewer opens.

## 1.10.3

- Gutter preview now shows the icon for an imported SVG component too, e.g. `import IconHelp from '@/assets/icons/Help'` (relative paths and tsconfig aliases).

## 1.10.2

- Epoch timestamp hints (`// ...` after 10/13-digit values) now show your local time as `hh:mm:ss dd/mm/yyyy UTC+7` instead of a UTC ISO string.

## 1.10.1

- Markdown preview now renders ```` ```mermaid ```` code blocks as diagrams, GitHub alerts (`> [!NOTE]`), footnotes and YAML front matter.

## 1.10.0

- New Diff Compare panel, the same tool as the browser extension's: run **DevTools: Open Diff Compare**, then pick or paste two files. Right-click files in the Explorer or an editor tab (**Compare with Diff**; select two to fill both sides), or a selection in the editor (**Add to Diff Compare**), to send them to it. The viewer's Compare button now works too.

## 1.9.0

- Log viewer now detects and colors Android logcat, Go/Kubernetes (glog) and `level=...` logfmt/JSON lines, plus Java `SEVERE`/`FINE`/`VERBOSE` levels and stack traces.
- Log viewer now colors timestamps, pid/tid, tags, class names, numbers, booleans, IPs, paths and strings, with a new Syntax dropdown (Auto / Android Logcat / Generic Log / Plain Text) and a Row tint option (Off / Warnings+ / All levels). Rows are now tinted only for warnings and errors by default.

## 1.8.0

- New Toggle Quotes command (`Alt+Q`, right-click menu or Command Palette): cycles the quotes around the cursor between `"`, `'` and `` ` `` in any editor, including the viewer's Edit mode. The quote list is configurable via `devToolsViewer.toggleQuotes.chars`.
- Quick log no longer breaks JS/TS shorthand arrow functions: logging a parameter or a value in `x => x * 2` now turns it into `x => { log; return x * 2; }`.
- The Log Lines view now lists every log call in the file (`console.*`, `fmt.Print*`, …), not just ours; only lines with our prefix can be deleted or cleared.
- New DevTools: Show Log Lines command focuses the Log Lines view.
- Quick log on a variable inside a `return` / `throw` statement now inserts the log above it, so it actually runs.

## 1.7.1

- The HAR viewer's JSON tree copy value, copy path and open buttons are now compact icon buttons.

## 1.7.0

- New quick log: select a variable and press Ctrl+Alt+L to insert a log line below it for JS/TS, Go, PHP, Lua, Shell and Java. Several variables in one selection (`a, b` or function parameters) get one log each; non-variable selections are skipped.
- New Log Lines view in the Explorer lists every log line in the active file: click to jump, delete one, or clear all.
- Configure the prefix, delimiter, quote, file name, line number, class / function name, semicolon and log function with `devToolsViewer.log.*` settings.

## 1.6.0

- JSON formatting is no longer FracturedJson-only: choose Standard, Compact arrays, Sorted keys or FracturedJson with the `devToolsViewer.json.formatter` setting.
- New commands: Format JSON With…, Sort JSON Keys (A→Z / Z→A), Escape as JSON String and Unescape JSON String. Minify JSON now also works on plain JSON without FracturedJson.

## 1.5.4

- CSV, TSV and JSONL files can now be exported as .csv, .tsv, .jsonl or .json, optionally only the filtered rows; JSON arrays of objects can export as .csv or .tsv.

## 1.5.3

- Fixed CSV files separated by semicolons, pipes or tabs not splitting into columns.

## 1.5.2

- Fixed the Raw view (and colorized log view) missing line numbers; they now match the editor views' gutter width and line height.
- Fixed the log view's line-number column being narrower than in other views.
- Fixed Ctrl/Cmd+F not opening find: every viewer now uses VS Code's own find widget.

## 1.5.1

- Fixed Ctrl/Cmd+F not opening find in the viewer until you clicked into the text first.

## 1.5.0

- New image preview: a thumbnail in the gutter and a hover preview (size, dimensions, reveal links) for image references in any file — relative, absolute and workspace paths (including `/logo.png` → `public/`, `@/…` aliases and tsconfig/jsconfig `paths`), markdown links, `url(...)`, `http(s)` URLs and `data:image` URIs. Inline `<svg>` elements and SVG React components get a preview too. Configure with `devToolsViewer.gutterPreview.*` settings.
- New line commands: sort (ascending, descending, case-insensitive, natural, by length), reverse, shuffle, unique and remove duplicate lines — run from the Command Palette on the selection or the whole file.
- README lists the core features, each with its own guide (samples, settings) under `docs/`.

## 1.4.0

- New status-bar file size for the active file (or the selection), with an optional gzip size. Click it for a table of size details (bytes, gzip, brotli, lines…) in the Output panel. Configure with `devToolsViewer.fileSize.*` settings.

## 1.3.1

- Markdown edit mode keeps the editor and preview scrolled to the same section — scrolling either side moves the other.

## 1.3.0

- Panels opened from "Open SVG Component" and "Open Selection As…" can now be edited: an Edit button shows the editor next to a live preview (e.g. to tweak an SVG's colors). Changes stay in the panel — use Copy or Download to take them out; files opened from disk are unchanged.
- "Open SVG Component" now keeps `<style>` (including CSS held in a `const` or `dangerouslySetInnerHTML`) and constant attribute values, and its editor starts wrapped and beautified.

## 1.2.0

- SVG files can be downloaded as PNG, JPG or WebP from the viewer's Download dropdown, at a width and height you set (up to 8192px, with an aspect-ratio lock and a reset button).
- New "DevTools: Open SVG Component" (right-click in a JS/JSX/TS/TSX editor, or a `.jsx`/`.tsx`/`.js` file in the Explorer or its tab): extracts the `<svg>` from a React / React Native component — the one under the cursor, in the selection, or one you pick — and opens it in the SVG viewer.

## 1.1.1

- Markdown preview now renders math: `$…$` inline and `$$…$$` display.
- "DevTools: Format with FracturedJson" and "DevTools: Minify JSON" now also work on selected JSON text in any file type, not just `.json`/`.jsonc`.
- All commands now share a "DevTools:" prefix in the Command Palette and context menus (e.g. "DevTools: Open in Viewer", "DevTools: Minify JSON").

## 1.1.0

- Added FracturedJson formatting for `.json`/`.jsonc`: Format Document / Format Selection (pick it via "Format Document With…"), "Format with FracturedJson" and "Minify JSON" commands, and `devToolsViewer.fracturedJson.*` settings.

## 1.0.2

- Added `.json` files: formatted, foldable view with search, nested JSON-in-string expansion, epoch-timestamp hints, and Sort Keys / Smart Format options.

## 1.0.1

- Added links to the browser extension and desktop app in the README.

## 1.0.0

- Opens the formats VS Code can't show well: log, HAR, JSON Lines, CSV/TSV, Markdown, SVG, GraphQL and Lottie (`.lottie` and `.lottie.json`).
- Right-click a file, use the tab bar, or "Open With" to open it. "Open As…" views any file as a chosen type; "Open Selection As…" does the same for selected text.
