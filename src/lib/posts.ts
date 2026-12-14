import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'wpisy'>;

/** Wszystkie opublikowane wpisy, od najnowszego. */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('wpisy', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
