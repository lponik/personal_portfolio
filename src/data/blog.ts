import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export async function getPublishedPosts() {
  const posts = (await getCollection('blog', ({ data }) => data.published))
    .filter((post) => post.body?.trim());
  const slugs = new Set<string>();
  for (const post of posts) {
    if (slugs.has(post.data.slug)) throw new Error(`Duplicate blog slug: ${post.data.slug}`);
    slugs.add(post.data.slug);
  }
  return posts.sort((a, b) => a.data.title.localeCompare(b.data.title));
}

export const blogUrl = (post: Post) => `/blog/${post.data.slug}/`;
