import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

// Cloudflare Pages sets CF_PAGES_BRANCH during its builds. On the production
// branch every post must carry a date, so an undated post fails the deploy
// (the live site stays as it was) instead of going out without one.
const PRODUCTION_BRANCH = 'master';

// Read through globalThis so the site needs no Node type definitions.
const buildEnv =
  (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', (post) => !post.data.draft);

  if (buildEnv.CF_PAGES_BRANCH === PRODUCTION_BRANCH) {
    const undated = posts.filter((post) => !post.data.date).map((post) => post.id);
    if (undated.length > 0) {
      throw new Error(
        `Undated blog post(s) on ${PRODUCTION_BRANCH}: ${undated.join(', ')}. ` +
          'Add "date: YYYY-MM-DD" to the frontmatter.',
      );
    }
  }

  // Newest first; undated posts (branch previews only) sort to the top.
  const key = (post: Post) => post.data.date?.getTime() ?? Number.MAX_SAFE_INTEGER;
  return posts.sort((a, b) => key(b) - key(a));
}

export function formatDate(date: Date | undefined): string {
  if (!date) return 'Unpublished';
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
