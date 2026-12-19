# Gutter preview

A thumbnail in the gutter, and the full image on hover, for every image reference in the text — in any file type. Our take on the *Image Preview* (gutter-preview) extension, with inline SVG, tsconfig aliases and a theme-aware `currentColor`.

Try `samples/gutter-preview.html` (data URIs and inline `<svg>`, also works in the browser viewer) and `samples/gutter-preview/demo.tsx` (relative paths and imports, VS Code only).

## What it recognizes

| Reference | Example |
| --- | --- |
| Relative / absolute path | `./img/logo.png`, `/Users/me/pic.jpg`, `C:\pics\a.gif`, `~/pic.png` |
| Site-root path | `src="/logo.png"` → found under `public/`, `static/` or `src/` |
| Alias | `import logo from '@/assets/logo.png'` (tsconfig / jsconfig `paths`, or the `paths` setting) |
| Markdown | `![logo](assets/logo.png "title")`, including paths with spaces |
| CSS | `background: url(images/bg.webp)` |
| URL | `https://example.com/a.png`, `//cdn.example.com/b.svg`, `example.com/c.png` |
| Extension-less URL | matched by `urlDetectionPatterns` |
| Data URI | `data:image/png;base64,…`, `url("data:image/svg+xml;utf8,<svg …>")`, percent-encoded SVG |
| Inline SVG | `<svg>` elements and SVG React components ([details](svg-component.md)) |
| Imported SVG component | `import IconHelp from '@/assets/icons/Help'` — the `<svg>` the imported `.tsx` / `.jsx` / `.ts` / `.js` file (or its `index`) returns, shown in the gutter of each `<IconHelp />` and of the import name. Handles default, named, `{ A as B }` (matched by the local name `B`), `import * as Icons` and `export { default as A } from './A'` barrels. A component only counts when it returns the `<svg>` itself, so a spinner inside a `Button` is ignored |
| Icon library | `<Camera />` after `import { Camera } from 'lucide-react'` — gutter icon on each usage and on the import name, hover on the names. Works for any package whose types carry a preview image: lucide (react, preact, vue, solid, svelte, angular, react-native), Tabler, Phosphor, Ant Design icons. Named, aliased, default and `import * as` forms |
| Imported image | `import logo from './logo.png'` (also `?react`, `?url`) — the file on the import path, and again where `logo` is used (`<img src={logo} />`) |
| AsciiDoc | `image::a.png[]` relative to `:imagesdir:` |

Formats: svg, png, jpg / jpeg / jfif, gif, bmp, ico, webp, avif.

## Where it looks

For a relative path, the first existing file among: the file's own folder (plus `:imagesdir:`), the workspace root, each `sourceFolders` entry (default `src`, `static`, `public`), the `paths` aliases, and the `paths` from `tsconfig.json` / `tsconfig.app.json` / `jsconfig.json` (comments and trailing commas allowed). `@/…` and `/…` also try the source folders.

## On hover

The image (sized by `maxHeight` / `maxWidth`), its pixel dimensions and file size, and **Reveal in Side Bar** / **Open Containing Folder** links for local files.

## Good to know

- The gutter fits one icon per line. When a line has several references (including imported icons and components), each is drawn inline, right before the reference, instead.
- Only the lines you can see are scanned, so big files stay fast.
- Remote images are downloaded once (8 s timeout, up to 5 MB) into the extension's storage; data URIs and recolored SVGs are cached there too. Entries unused for 14 days are removed.
- SVGs that use `currentColor` are shown in white on dark themes and black on light ones. Set `currentColorForSVG` to pin a color.

## Settings

All under `devToolsViewer.gutterPreview.*`:

| Setting | Default | What it does |
| --- | --- | --- |
| `enabled` | `true` | Master switch |
| `showGutter` | `true` | Thumbnail in the gutter |
| `showHover` | `true` | Image on hover |
| `showUnderline` | `true` | Underline recognized references |
| `maxHeight` | `100` | Hover image height in px |
| `maxWidth` | `-1` | Hover image width in px; above 0 it replaces the height |
| `sourceFolders` | `["src", "static", "public"]` | Extra folders searched (absolute, or relative to the workspace folder) |
| `paths` | `{}` | Aliases from the workspace root, e.g. `{ "@/": "src/", "": ["assets"] }` |
| `currentColorForSVG` | `""` | Color for `currentColor`; empty follows the theme |
| `urlDetectionPatterns` | `[]` | Regexes (`"/^https:\\/\\/example\\.com\\/pic/i"`) for URLs without an extension |
| `svgComponents` | `true` | Also preview inline `<svg>` and SVG components |
