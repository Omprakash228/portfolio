import type { ImageMetadata } from 'astro';

// Each piece lives in src/assets/three/<folder>/ with three images:
//   thumbnail.webp  the square tile in the grid
//   solid.webp      the solid/clay view
//   render.webp     the final render
// The viewer shows solid and render side by side with a slider.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/three/*/*.webp', { eager: true });
const get = (folder: string, kind: 'thumbnail' | 'solid' | 'render') => {
  const f = files[`../assets/three/${folder}/${kind}.webp`];
  if (!f) throw new Error(`Missing src/assets/three/${folder}/${kind}.webp`);
  return f.default;
};

export type ThreePiece = {
  title: string;
  thumbnail: ImageMetadata;
  solid: ImageMetadata;
  render: ImageMetadata;
  // Blog post about this piece (folder path under src/content/blog).
  // Its caption shows "Breakdown" once the post is published.
  post?: string;
};

const piece = (title: string, folder: string, post?: string): ThreePiece => ({
  title,
  post,
  thumbnail: get(folder, 'thumbnail'),
  solid: get(folder, 'solid'),
  render: get(folder, 'render'),
});

// Same order as the 3D section on omprakash-l.dev.
export const pieces: ThreePiece[] = [
  piece('Japanese Tree', 'japantree', '3d/instagram-tree'),
  piece('Floating Houses', 'floatinghouses'),
  piece('Bug', 'bug'),
  piece('Captain America', 'ca'),
  piece('Rolex', 'rolex'),
  piece('Clock', 'clock'),
  piece('Newton Cradle', 'newtoncradle'),
  piece('Halloween', 'halloween'),
  piece('Kinetic Toy', 'kinetictoy'),
  piece('Guitar', 'guitar'),
  piece('Mjolnir', 'mjolnir'),
  piece('Bells', 'bells'),
  piece('Snooker', 'snooker'),
  piece('Paper Boat', 'paperboat'),
  piece('Pencil Ballet', 'pencilballet'),
  piece('Wall-E', 'walle'),
  piece('Robin', 'robin'),
  piece('Windmill', 'windmill'),
  piece('Radio', 'radio'),
  piece('Chess', 'chess'),
];

// Shown in the 3D panel on the home page (first one is the big tile).
export const featured = ['Floating Houses', 'Guitar', 'Paper Boat'].map(
  (t) => pieces.find((p) => p.title === t)!,
);
