# Pretty TS errors

Hover a TypeScript problem to get its message with long types broken across lines and highlighted, each nested reason behind an indent arrow, and buttons to copy it or read an explanation of the error code.

So that the same long type isn't shown twice, TypeScript's own message is shortened: a type over 40 characters becomes `{ … }` or is cut off with `…`. This applies wherever that message appears (hover, Problems panel, Error Lens). The full types are in the hover, and its copy button gives the full message.

It works on whatever TypeScript reports in the editor (`.ts`, `.tsx`, checked JavaScript, …) with a TypeScript version that supports server plugins. Elsewhere the messages stay as TypeScript wrote them.

Try `samples/pretty-ts-errors.ts`.

## Settings

| Setting                                 | Default | What it does  |
| --------------------------------------- | ------- | ------------- |
| `devToolsViewer.prettyTsErrors.enabled` | `true`  | Master switch |
| `devToolsViewer.prettyTsErrors.trimMessage` | `true` | Shorten long types in TypeScript's own messages |
