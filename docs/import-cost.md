# Import Cost

The size of each imported package is printed after its `import` / `require` line, colored by how heavy it is: `react  6.46KB (gzip: 2.55KB)`. Our take on *Import Cost*.

Works in JavaScript, TypeScript (and React flavors), Vue and Svelte files: `import a from 'x'`, `import {a} from 'x'`, `import * as a from 'x'`, `import 'x'`, `export * from 'x'`, `require('x')` and `import('x')`. Type-only imports, relative paths, Node built-ins and path aliases are skipped.

**Off by default**, because sizes come from [bundlephobia.com](https://bundlephobia.com): the package name and version are sent, never your code. The version is the one installed in `node_modules`, else the one in `package.json`, else the latest. Results are cached for a day.

Limits: the size is the whole package, minified and gzipped, so a named import from a tree-shakable package reads larger than what ends up in your bundle; subpath imports (`lodash/debounce`) show nothing; two packages sharing a dependency each count it.

Only the first 400 lines of a file are scanned, and files over 2 MB are skipped, so it stays cheap in big files.

Try `samples/import-cost.ts`.

## Settings

| Setting | Default | What it does |
| --- | --- | --- |
| `devToolsViewer.importCost.enabled` | `false` | Master switch |
| `devToolsViewer.importCost.showGzip` | `true` | Also show the gzipped size |
| `devToolsViewer.importCost.showCalculatingMessage` | `true` | Show "calculating…" while a size loads |
| `devToolsViewer.importCost.smallSize` / `mediumSize` | `50` / `100` | KB limits between the small, medium and large colors |
| `devToolsViewer.importCost.smallColor` / `mediumColor` / `largeColor` | green / yellow / red | Colors by size |
