# Log lines

Insert a log statement for the selected variable, then list, jump to and remove every log line in the file. Our take on *Turbo Console Log*.

## Insert

Select a variable or argument (or just put the cursor on it) and press **Ctrl+Alt+L** — or run **DevTools: Insert Log for Selection**. The log goes on the line below the statement; for a function parameter or an `if`/`for` condition it goes at the top of the body. In a shorthand arrow function (`x => x * 2`) the body is expanded to `{ … return x * 2; }` so the log fits. A variable inside a `return` / `throw` statement is logged on the line above it, since a line below would never run. Multiple selections log each one, and so does a list inside one selection (`var a, b = 1, 3`, `func f(c, d int)`, `(int n, String s)`): one log per variable.

Anything that isn't a plain variable (`a`, `this.a.b`, `a?.b`, `$a->b`, `a[0]`) — a function call, a keyword, a block — is skipped.

| Language | Statement |
| --- | --- |
| JS / TS / JSX / TSX / Vue / Svelte | `console.log("🚀 ~ x:", x);` |
| Go | `fmt.Println("🚀 ~ x:", x)` (adds `import "fmt"` if missing) |
| PHP | `echo "🚀 ~ $x: ", $x, PHP_EOL;` |
| Lua | `print("🚀 ~ x:", x)` |
| Shell | `echo "🚀 ~ x: $x"` |
| Java | `System.out.println("🚀 ~ x: " + x);` |

The message can also carry the enclosing class and function (`🚀 ~ UserService ~ save ~ user:`), taken from the language's symbol provider.

## Log Lines view

**Explorer → Log Lines** lists every log call of the active file (`console.*`, `fmt.Print*`, `print`, …). Run **DevTools: Show Log Lines** to focus it. Lines without our prefix are marked *other* and are never deleted.

- Click a row to jump to that line.
- The trash button on one of our rows deletes that log line.
- The toolbar button (or **DevTools: Clear All Log Lines**) deletes all of ours. Undo restores them.

## Settings

| Setting | Default | |
| --- | --- | --- |
| `devToolsViewer.log.prefix` | `🚀` | Start of every message; also how log lines are recognised. Changing it hides lines inserted with the old one. |
| `devToolsViewer.log.delimiter` | `~` | Separator between the message parts. |
| `devToolsViewer.log.quote` | `"` | `"`, `'` or `` ` `` (JS/TS); `"` or `'` (Lua, PHP). Go, Java and shell always use `"`. |
| `devToolsViewer.log.includeFileName` | off | Adds the file name. |
| `devToolsViewer.log.includeLineNumber` | off | Adds the line number of the log line. |
| `devToolsViewer.log.includeClassName` | on | Adds the enclosing class / struct. |
| `devToolsViewer.log.includeFunctionName` | on | Adds the enclosing function / method. |
| `devToolsViewer.log.semicolon` | on | Ends JS/TS statements with `;`. |
| `devToolsViewer.log.logFunction` | `console.log` | JS/TS only, e.g. `console.debug`. |
| `devToolsViewer.log.verboseObjects` | off | Go prints with `Printf("%+v\n")`, PHP with `var_dump`. |
