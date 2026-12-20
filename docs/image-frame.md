# Image Frame

Put an image on a gradient, solid or transparent background with padding, rounded corners and a shadow, then copy it or save it. Handy for README and release-note screenshots.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../screenshots/vscode/light/image-frame.png">
  <img alt="Image Frame with the background, padding, radius and shadow options" src="../screenshots/vscode/dark/image-frame.png">
</picture>

## Open it

- Right-click an image in the **Explorer** → **DevTools: Frame Image**.
- With an image open in VS Code's image preview, use the title-bar button, or right-click its tab.
- **DevTools: Frame Image** in the Command Palette frames the image in the active tab, or asks you to pick one.
- **DevTools: Open Image Frame** opens the empty tool; paste an image or use **Choose image**.

Supported: PNG, JPEG, GIF, WebP, BMP, AVIF, ICO and SVG (up to 40 MB).

## Options

| Option           | Does                                                                                                                                                      |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Background**   | Nine gradient presets, your own colors or multi-stop gradients (the "+" swatch opens the picker; each saved one gets an "x" to remove it), or transparent |
| **Padding**      | Space around the image, as a percentage of its longer edge                                                                                                |
| **Image radius** | Rounds the image's corners                                                                                                                                |
| **Frame radius** | Rounds the corners of the whole framed picture (transparent outside, white in JPEG)                                                                       |
| **Shadow**       | Soft drop shadow, 0 to 100                                                                                                                                |
| **Aspect ratio** | Auto, 1:1, 4:3, 3:2, 16:9 or 9:16 (the canvas grows to fit)                                                                                               |
| **Format**       | PNG, JPEG or WebP                                                                                                                                         |

**Copy** puts a PNG on the clipboard. **Save…** asks where to write the file. Nothing is uploaded; options are remembered.
