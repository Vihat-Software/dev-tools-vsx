# SVG components

Pull the `<svg>` out of a React / React Native component (SVGR style) and open it in the SVG viewer, or just see it in the gutter while you read the code.

## Open in the viewer

Right-click in a JS / JSX / TS / TSX editor, or a `.jsx` / `.tsx` / `.js` file in the Explorer or its tab → **DevTools: Open SVG Component**.

- The `<svg>` under the cursor, or inside the selection, wins. With several and no cursor on one, you pick from a list.
- JSX is converted back to plain SVG: `className` → `class`, `strokeWidth` → `stroke-width`, `xlinkHref` → `xlink:href`, `style={{ fill: 'red' }}` → `style="fill:red"`, and so on.
- Static values are kept, including `<style>` text (even from a `const css = \`…\`` or `dangerouslySetInnerHTML`) and constant attribute values. Props, spreads and calls have no static value and are dropped.
- The panel is editable (**Edit** button) so you can tweak colors; use Copy or Download to take the result out. The original file is never changed.
- SVG files can be downloaded as PNG / JPG / WebP at a size you set (up to 8192 px, aspect ratio lock).

## Sample

```tsx
export const Check = ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" strokeWidth={2} stroke="currentColor">
        <path d="M5 12l5 5L20 7" strokeLinecap="round" />
    </svg>
);
```

opens as

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke="currentColor">
    <path d="M5 12l5 5L20 7" stroke-linecap="round" />
</svg>
```

## Gutter preview

Every inline `<svg>` — in JS / TS / JSX / TSX, and also HTML, Vue, Svelte and Astro — gets a thumbnail in the gutter and a hover preview on the `<svg` tag. Import lines that point at a component file (`import Icon from '@/assets/icons/Help'`) show that component's first `<svg>` too. Turn it off with `devToolsViewer.gutterPreview.svgComponents`. See [Gutter preview](gutter-preview.md).
