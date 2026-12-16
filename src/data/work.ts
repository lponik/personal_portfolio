import { getCollection, type CollectionEntry } from 'astro:content';
export type Project = CollectionEntry<'work'>;
export async function getPublishedWork() {
  const entries = await getCollection('work', ({ data }) => data.published);
  const published = entries.filter((entry) => entry.body?.trim());
  const slugs = new Set<string>();
  for (const entry of published) {
    if (slugs.has(entry.data.slug)) throw new Error(`Duplicate work slug: ${entry.data.slug}`);
    slugs.add(entry.data.slug);
  }
  return published.sort((a, b) => (a.data.selectionOrder ?? Infinity) - (b.data.selectionOrder ?? Infinity) || a.data.title.localeCompare(b.data.title));
}
export function selectHomeWork(entries: Project[]) {
  const selected = entries.filter(({ data }) => data.selectionOrder !== undefined);
  return {
    cases: selected.filter(({ data }) => data.kind === 'case study').slice(0, 3),
    experiments: selected.filter(({ data }) => data.kind === 'experiment').slice(0, 2),
  };
}
export const workUrl = (project: Project) => `/work/${project.data.slug}/`;
