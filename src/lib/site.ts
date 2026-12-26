export const SITE_URL = (import.meta.env.SITE || 'https://eitago.jp').replace(/\/+$/, '');
export const SITE_BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
export const SITE_NAME = 'EITA GO';
export const SITE_TITLE = 'EITA GO | 郷 瑛太';
export const SITE_DESCRIPTION =
  'EITA GO（郷 瑛太）の個人サイト。制作中のゲーム「RE:PLAN NIPPON - HOKKAIDO」の紹介と、開発の記録を掲載しています。';

export const GAME_NAME = 'RE:PLAN NIPPON - HOKKAIDO';
export const GAME_PATH = '/game';
export const CONTACT_MAIL = 'main@eitago.jp';

export const socialLinks: { label: string; href: string }[] = [];

export const navItems = [
  { label: 'ゲーム', href: GAME_PATH },
  { label: 'ブログ', href: '/articles' },
  { label: '自己紹介', href: '/about' },
  { label: 'お問い合わせ', href: '/contact' },
];

/**
 * ルート絶対パスに対して SITE_BASE（GitHub Pages のサブパス仮 URL 等）を付与する。
 * SITE_BASE が '/' のときは入力パスをそのまま返す。
 */
export function withBase(path: string): string {
  if (!path) return SITE_BASE || '/';
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!SITE_BASE || SITE_BASE === '/') return normalized;
  return `${SITE_BASE}${normalized}`;
}

/** 記事の分類は、データ上の値（content.config.ts）と画面に出す名前を分ける */
export function categoryLabel(category: string) {
  return category === 'AI' ? '道具・環境' : '開発記録';
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
