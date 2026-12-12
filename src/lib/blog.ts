import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;

export const slugOf = (post: Post) => post.id.split('/').slice(1).join('/');

export async function postsIn(lang: Lang) {
  const posts = await getCollection('blog', (p) => p.id.startsWith(`${lang}/`) && !p.data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function formatDate(date: Date, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'ja-JP', {
    year: 'numeric', month: lang === 'en' ? 'short' : 'long', day: 'numeric', timeZone: 'Asia/Tokyo',
  }).format(date);
}
