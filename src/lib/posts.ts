import { getCollection } from 'astro:content';

/** Published posts, newest first. Drafts are included only in `npm run dev`. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/**
 * Returns a function that turns a post id (its folder path, e.g. '3d/instagram-tree')
 * into its URL, or undefined if no published post has that id. Lets project cards
 * and 3D pieces name a post before it's written: the link appears once it's live.
 */
export async function postLinker() {
  const ids = new Set((await getPosts()).map((p) => p.id));
  return (id?: string) => (id && ids.has(id) ? `/blog/${id}/` : undefined);
}
