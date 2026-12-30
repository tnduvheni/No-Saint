# NO/SAINT — Approved Hero

## Launch
Extract this ZIP and open `index.html` in Chrome, Safari, Edge or Firefox. Keep
`styles.css`, `script.js` and the `assets` directory beside it. No build step,
npm install, external font CDN or internet access is required.

## What is implemented
- The actual approved campaign image is included at its original resolution, encoded as high-quality WebP in
  `assets/campaign-reference.webp`.
- The original artwork is layered with SVG masks in `index.html` so the
  headline is real, editable vector text and the original model stays in front.
- The exact navigation positions, caption, button and signature are recreated
  as HTML. The navbar is frosted glass with backdrop blur.
- Scroll down: the hero is pinned while NO/ moves left and SAINT moves right.
  Return to the top and the typography returns to its original position.
- Menu, bag empty state and the Collection 001 drawer work locally. The drawer
  shows the five existing look photographs. No new landing-page sections have
  been added.
- The desktop composition is adapted to a centered crop on mobile.
- Reduced-motion preferences disable scroll movement.

## Files
- `index.html`: markup, text, artwork layer definitions.
- `styles.css`: layout, typography and glass navigation.
- `script.js`: scroll-linked motion and dialog controls.
- `assets/`: approved render, existing collection images and local fonts.
- `build-type.py`: optional source for the custom campaign display font.

## Important limitation
The reference is a flattened image; there are no original clean wall, statue or
model layers. The hidden areas behind moving letters are restored from adjacent
pixels in that same reference using SVG compositing, not substituted imagery.
They are approximate, and fine seams may be visible during motion. A standalone
clean photographic plate would be needed for a completely seamless result.
The full live browser could not be launched in the build environment; the
artwork was checked at rest, during motion and in a mobile crop using an SVG
renderer. JavaScript syntax and all project references were validated.

This is a hero prototype, not a functional checkout or garment customizer.
