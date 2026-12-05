import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import process from 'node:process';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import Seo from './components/Seo';
import { detailedServices } from './data/servicesData';
import { localAreas, localServicePath } from './data/localServiceAreas';
import { localServiceProfiles } from './data/localServiceProfiles';
import { publicPages } from './routes';
import { SITE_URL, toAbsoluteUrl } from './seo/site';
import { serializeStructuredData, StructuredDataContext } from './seo/structuredData';

const outputDirectory = resolve('dist');
const publicDirectory = resolve('public');
const lastModified = '2026-12-05';
const publicPaths = [
  ...publicPages.map(({ path }) => path),
  ...localAreas.map(({ slug }) => `/zones/${slug}`),
  ...detailedServices.map(({ slug }) => `/services/${slug}`),
  ...detailedServices
    .filter(({ slug }) => Object.hasOwn(localServiceProfiles, slug))
    .flatMap(({ slug }) => localAreas.map((area) => localServicePath(slug, area.slug)))
];

function sitemapPriority(path) {
  if (path === '/') return '1.0';
  if (['/ar', '/services', '/services-entreprises', '/zones'].includes(path) || path.startsWith('/zones/')) return '0.9';
  if (path.startsWith('/services/') || path.startsWith('/ar/services/')) return '0.8';
  return '0.7';
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...publicPaths.map((path) => [
    '  <url>',
    `    <loc>${toAbsoluteUrl(path).replaceAll('&', '&amp;')}</loc>`,
    `    <lastmod>${lastModified}</lastmod>`,
    `    <priority>${sitemapPriority(path)}</priority>`,
    '  </url>'
  ].join('\n')),
  '</urlset>',
  ''
].join('\n');

const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
await Promise.all([publicDirectory, outputDirectory].flatMap((directory) => [
  writeFile(resolve(directory, 'sitemap.xml'), sitemap),
  writeFile(resolve(directory, 'robots.txt'), robots)
]));

// The hash-routed mirror serves the semantic fallback with relative asset URLs.
const renderPaths = process.env.GITHUB_ACTIONS && !process.env.VERCEL
  ? []
  : [...publicPaths, '/admin', '/404'];
const template = (await readFile(resolve(outputDirectory, 'index.html'), 'utf8'))
  .replace(/<title\b[^>]*data-prerendered-head[^>]*>[^<]*<\/title>/, '')
  .replace(/<meta\b[^>]*data-prerendered-head[^>]*>/, '');
const fallbackRoot = /<div id="root">\s*<!-- app-fallback -->[\s\S]*?<!-- \/app-fallback -->\s*<\/div>/;
if (!fallbackRoot.test(template)) throw new Error('Missing app fallback in index.html');

for (const path of renderPaths) {
  const language = publicPages.find((page) => page.path === path)?.language || 'fr';
  const schemas = [];
  const markup = renderToString(
    <StructuredDataContext.Provider value={schemas}>
      {path === '/admin' && <Seo title="Connexion Admin" description="Connexion admin EMAS." noindex />}
      <div id="root" data-prerendered={path}>
        {path !== '/admin' && <App router={StaticRouter} location={path} />}
      </div>
    </StructuredDataContext.Provider>
  );
  const contentStart = markup.indexOf('<div id="root"');
  const head = markup.slice(0, contentStart).replace(/<(title|link|meta)(?=[\s>])/g, '<$1 data-prerendered-head=""');
  const jsonLd = schemas.map((item) => `<script data-seo-schema type="application/ld+json">${serializeStructuredData(item)}</script>`).join('\n');
  const content = markup.slice(contentStart);
  const pageTemplate = path === '/' ? template : template.replace(/<link\b[^>]*\bdata-home-preload\b[^>]*>/g, '');
  const html = pageTemplate
    .replace('<html lang="fr">', `<html lang="${language}">`)
    .replace('</head>', () => `${head}\n${jsonLd}\n  </head>`)
    .replace(fallbackRoot, () => content);
  const pageFile = resolve(outputDirectory, path === '/' ? 'index.html' : `${path.slice(1)}.html`);

  await mkdir(dirname(pageFile), { recursive: true });
  await writeFile(pageFile, html);
}

if (renderPaths.length) {
  console.log(`Prerendered ${renderPaths.length} pages for ${SITE_URL}.`);
}
