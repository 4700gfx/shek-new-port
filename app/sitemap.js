import { site } from '@/content/site';
import { projects } from '@/content/projects';
export default function sitemap() {
  const pages = ['', '/work', '/about', '/experience', '/skills', '/approach', '/resume', '/contact', ...projects.map((p) => `/work/${p.slug}`)];
  return pages.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date('2026-12-29'), changeFrequency: 'monthly', priority: p === '' ? 1 : 0.7 }));
}
