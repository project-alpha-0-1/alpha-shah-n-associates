// Runs after `npm run build`. Lists every prerendered page in sitemap.xml and links it in robots.txt.
import { readFile, writeFile } from 'node:fs/promises';
import { SITE_URL } from '../src/app/core/config/site-url.ts';

const HIDDEN_ROUTES = ['/not-found'];
const dist = new URL('../dist/advocate-website/', import.meta.url);

if (!SITE_URL) {
  console.warn('Sitemap skipped: set SITE_URL in src/app/core/config/site-url.ts first.');
} else {
  if (!/^https:\/\/[^/]+$/.test(SITE_URL)) {
    throw new Error(`SITE_URL must look like https://www.example.com, but is "${SITE_URL}".`);
  }

  const { routes } = JSON.parse(await readFile(new URL('prerendered-routes.json', dist), 'utf8'));
  const urls = Object.keys(routes)
    .filter((route) => !HIDDEN_ROUTES.includes(route))
    .sort()
    .map((route) => `  <url><loc>${SITE_URL}${route}</loc></url>`);

  await writeFile(
    new URL('browser/sitemap.xml', dist),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
  );

  // Starts from the source file, so running the script twice never adds the line twice.
  const robots = await readFile(new URL('../public/robots.txt', import.meta.url), 'utf8');
  await writeFile(
    new URL('browser/robots.txt', dist),
    `${robots.trimEnd()}\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  );
  console.log(`Sitemap written with ${urls.length} pages.`);
}
