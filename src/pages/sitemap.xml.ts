import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_URL, withBase } from '../lib/site';

export const GET: APIRoute = async () => {
  const articles = await getCollection('articles', ({ data }) => !data.draft);
  const routes = ['/', '/game/', '/about/', '/articles/', '/contact/'];
  const articleRoutes = articles.map((article) => `/articles/${article.id}/`);
  const urls = [...routes, ...articleRoutes]
    .map((route) => `<url><loc>${SITE_URL}${withBase(route)}</loc></url>`)
    .join('');
  const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
