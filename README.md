# omprakash-l.dev

My portfolio and blog. Built with [Astro](https://astro.build).

## Run it

```bash
npm install
npm run dev      # http://localhost:4321, drafts visible
npm run build    # production build in dist/, drafts left out
npm run preview  # serve the production build
```

## Write a blog post

1. Add a Markdown file to `src/content/blog/`. The file name becomes the URL, so
   `src/content/blog/my-first-post.md` is published at `/blog/my-first-post/`.
2. Start it with this front matter:

   ```md
   ---
   title: My first post
   description: One line that shows in the post list and in link previews.
   tag: Go            # used for the topic filters on /blog
   date: 2026-12-20
   draft: true        # visible in `npm run dev` only
   ---

   Write here. Code blocks, images, links and headings all work.
   ```

3. When it's ready, set `draft: false`, commit and push. Vercel rebuilds the site.

Images for a post can sit next to it (for example `src/content/blog/my-first-post/diagram.png`)
and be linked as `![Diagram](./my-first-post/diagram.png)`.

New tags get their own filter button on `/blog` automatically.

**Writing in Obsidian:** open `src/content/blog` as a vault (or add it to your existing vault)
and write there. Obsidian's front matter editor handles the fields above.

## Edit the rest of the site

| What | Where |
| --- | --- |
| Name, email, links, "Open to opportunities" | `src/data/site.ts` |
| Tech stack, projects, experience | `src/data/site.ts` |
| 3D pieces (thumbnail, solid view, render) | `src/assets/three/<name>/` + `src/data/three.ts` |
| Project screenshots | `src/assets/projects/` |
| Résumé | `public/resume.pdf` |
| Colors, fonts, the green mat | `src/styles/global.css` |

To add a 3D piece: make a folder in `src/assets/three/` with `thumbnail.webp`, `solid.webp`
and `render.webp`, then add a line to `src/data/three.ts`. The viewer shows the solid view
and the render side by side with a slider.
