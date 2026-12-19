// Gutter preview showcase. Open this file in VS Code with the Dev Tools Viewer extension.
// One reference on a line → icon in the left gutter.  Several on a line → each drawn inline.
//
// Icon libraries need to be installed to resolve (lucide-preact is in this repo's node_modules;
// the other ones below work the same way once added):
//   @tabler/icons-react · @phosphor-icons/react · @ant-design/icons · lucide-react / -vue-next / -solid / @lucide/svelte
import { Camera, Heart as Love, Home, Settings } from 'lucide-preact'; // named, `A as B`; several → inline
import * as Lucide from 'lucide-preact'; // namespace: <Lucide.Bell />
// import { IconCamera } from '@tabler/icons-react';
// import { Camera as PhCamera } from '@phosphor-icons/react';
// import { ClockCircleOutlined } from '@ant-design/icons';

import Help from './icons/Help'; // default import of a local SVG component
import { Help as Question, Star, Square, Triangle, Button } from './icons'; // barrel + alias + several in one file
import * as Shapes from './icons/Shapes'; // namespace of local components
import logo from './assets/logo.svg'; // image imports: previewed on the path and where `logo` is used
import gradient from './assets/gradient.png';

// ── 1. Image references in text ──────────────────────────────────────────────
const paths = {
    relative: './assets/gradient.png', // relative path
    svg: 'assets/logo.svg', // workspace-relative / next to this file
    remote: 'https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/camera.svg', // downloaded once, cached
    dataUri:
        'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="orange"/></svg>',
    two: ['./assets/gradient.png', './assets/logo.svg'], // two on one line → both inline
};

// Markdown and CSS style references work in any file type:
// ![alt](./assets/gradient.png "title")
const css = `.hero { background: url(./assets/gradient.png) center / cover; }`;

// ── 2. Inline <svg> and SVG components defined in this file ──────────────────
export const Inline = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M20 6 9 17l-5-5" />
    </svg>
);

// ── 3. Usages of imported icons ──────────────────────────────────────────────
export function Demo({ playing }: { playing: boolean }) {
    return (
        <div>
            <Camera size={16} /> {/* a single icon on the line → gutter */}
            <Love /> {/* `Heart as Love`: matched by the local name, previewed as Heart */}
            <Lucide.Bell /> {/* namespace import */}
            <Help size={16} /> {/* local default component */}
            <Question /> {/* local component imported under an alias */}
            <Square /> {/* one of several components in Shapes.tsx */}
            <Shapes.Triangle /> {/* namespace of a local file */}
            <img src={logo} /> {/* image import used as a value */}
            <img src={gradient} />
            {playing ? <Camera size={16} /> : <Home size={16} />} {/* two on a line → both inline */}
            <Star /> <Triangle /> <Settings /> {/* three on a line → inline */}
            <button title={playing ? 'Camera' : 'Home'}>Camera Home</button> {/* names in strings/text: ignored */}
            <Button /> {/* a Button whose <svg> is just a spinner: ignored */}
        </div>
    );
}
