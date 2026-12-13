export type Lang = 'en' | 'ja';

export const languages: Record<Lang, string> = { en: 'English', ja: '日本語' };

export const ui = {
  en: {
    'nav.products': 'Products',
    'nav.company': 'Company',
    'nav.contact': 'Contact',
    'nav.blog': 'Blog',
    'blog.description': 'Notes from PITHIAS Technologies.',
    'blog.empty': 'No posts yet.',
    'footer.privacy': 'Privacy Policy',
    'footer.tokushoho': 'Commercial disclosure',
    'home.products': 'Products',
    'home.contact': 'Contact us',
    'notfound.title': 'Page not found',
    'notfound.back': 'Back to the top page',
  },
  ja: {
    'nav.products': '製品',
    'nav.company': '会社概要',
    'nav.contact': 'お問い合わせ',
    'nav.blog': 'Blog',
    'blog.description': 'PITHIAS Technologies の Blog',
    'blog.empty': 'まだ記事はありません。',
    'footer.privacy': 'プライバシーポリシー',
    'footer.tokushoho': '特定商取引法に基づく表記',
    'home.products': '製品',
    'home.contact': 'お問い合わせ',
    'notfound.title': 'ページが見つかりません',
    'notfound.back': 'トップページへ',
  },
} as const;

export function t(lang: Lang, key: keyof (typeof ui)['en']) {
  return ui[lang][key];
}

/** Path of a page in a language. slug '' is the top page. */
export function pathFor(lang: Lang, slug: string) {
  const tail = slug ? `${slug}/` : '';
  return lang === 'en' ? `/${tail}` : `/ja/${tail}`;
}
