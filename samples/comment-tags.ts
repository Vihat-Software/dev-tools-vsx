// Comment tags + TODO keywords sample. Open it in the viewer (drop it on the popup) or in VS Code
// (settings: devToolsViewer.todoHighlight.*).

// ! Alert: deprecated, do not use
// ? Question: why is this needed?
// * Highlight: important note
// TODO: orange, and also matched by the TODO keyword highlight
// // struck out: old code that is kept for reference
// note: custom tag, add { "tag": "note", "color": "#07f" } to commentTags.tags

export function demo(a: number) {
    const b = a * 2; // ! trailing comment alert
    return b; // ? is this right?
}

/*
 * ! Block comment: every line takes the first line's tag
 * (with multilineComments on)
 * still red here
 */

/**
 * * Doc comment highlight
 * ? and a question on its own line
 */
export const url = 'http://example.com'; // * only this part is a comment

// TODO: keyword highlight works in any file, even outside comments
// FIXME: and this one is pink
export const note = 'TODO: also matched inside strings';
