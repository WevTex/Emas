import { CAR_WASH_LAST_MODIFIED, carWashZonePath } from './data/carWashService';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import process from 'node:process';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import Seo from './components/Seo';
import { detailedServices } from './data/servicesData';
import { documentLocale } from './data/pageLocales';
import { localAreas, localServicePath } from './data/localServiceAreas';
import { isIndexableLocalCombo, localServiceProfiles } from './data/localServiceProfiles';
import { loadInitialPage, publicPages, specializedPages } from './routes';
import { SITE_URL, toAbsoluteUrl } from './seo/site';
import { serializeStructuredData, StructuredDataContext } from './seo/structuredData';

const outputDirectory = resolve('dist');
const publicDirectory = resolve('public');
const lastModified = '2026-12-05';
const specializedPaths = new Set(specializedPages.map(({ path }) => path));
const routeDates = new Map(publicPages.map(({ path, lastModified }) => [path, lastModified]));
const carWashZones = localAreas.map(({ slug }) => carWashZonePath(slug));
for (const path of carWashZones) routeDates.set(path, CAR_WASH_LAST_MODIFIED);
const basePublicPaths = [
  ...carWashZones,
  ...publicPages.map(({ path }) => path),
  ...localAreas.map(({ slug }) => `/zones/${slug}`),
  ...detailedServices.map(({ slug }) => `/services/${slug}`),
  ...specializedPaths
];
const localComboEntries = detailedServices
  .filter(({ slug }) => Object.hasOwn(localServiceProfiles, slug))
  .flatMap(({ slug }) => localAreas.map((area) => ({
    path: localServicePath(slug, area.slug),
    indexable: isIndexableLocalCombo(slug, area)
  })));
const sitemapPaths = [
  ...basePublicPaths,
  ...localComboEntries.filter(({ indexable }) => indexable).map(({ path }) => path)
];
const publicPaths = [
  ...basePublicPaths,
  ...localComboEntries.map(({ path }) => path)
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
  ...sitemapPaths.map((path) => [
    '  <url>',
    `    <loc>${toAbsoluteUrl(path).replaceAll('&', '&amp;')}</loc>`,
    `    <lastmod>${routeDates.get(path) ?? (specializedPaths.has(path) ? '2026-12-06' : lastModified)}</lastmod>`,
    `    <priority>${sitemapPriority(path)}</priority>`,
    '  </url>'
  ].join('\n')),
  '</urlset>',
  ''
].join('\n');

const robots = `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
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
await mkdir(resolve(outputDirectory, '.vite'), { recursive: true });
await writeFile(resolve(outputDirectory, '.vite/blog-shell.html'), template);
const fallbackRoot = /<div id="root">\s*<!-- app-fallback -->[\s\S]*?<!-- \/app-fallback -->\s*<\/div>/;
if (!fallbackRoot.test(template)) throw new Error('Missing app fallback in index.html');

const manifest = renderPaths.length ? JSON.parse(await readFile(resolve(outputDirectory, '.vite/manifest.json'), 'utf8')) : {};
const eagerAssets = new Set([...template.matchAll(/(?:href|src)="\/(assets\/[^"]+)"/g)].map(([, file]) => file));

function routePreloadLinks(module) {
  if (!module) return '';
  const remaining = [module];
  const visited = new Set();
  const files = new Set();
  for (const key of remaining) {
    if (visited.has(key)) continue;
    visited.add(key);
    const chunk = manifest[key];
    if (!chunk) throw new Error(`Missing client build chunk for ${key}`);
    if (!eagerAssets.has(chunk.file)) files.add(chunk.file);
    remaining.push(...(chunk.imports ?? []));
  }
  return [...files].map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`).join('\n');
}

async function prerender() {
  for (const path of renderPaths) {
    const { lang, dir } = documentLocale(path);
    const initialPage = await loadInitialPage(path);
    const schemas = [];
    const markup = renderToString(
      <StructuredDataContext.Provider value={schemas}>
        {path === '/admin' && <Seo title="Connexion Admin" description="Connexion admin EMAS." noindex />}
        <div id="root" data-prerendered={path}>
          {path !== '/admin' && <App router={StaticRouter} location={path} initialPage={initialPage} />}
        </div>
      </StructuredDataContext.Provider>
    );
    const contentStart = markup.indexOf('<div id="root"');
    const head = markup.slice(0, contentStart).replace(/<(title|link|meta)(?=[\s>])/g, '<$1 data-prerendered-head=""');
    const jsonLd = schemas.map((item) => `<script data-seo-schema type="application/ld+json">${serializeStructuredData(item)}</script>`).join('\n');
    const content = markup.slice(contentStart);
    const pageTemplate = path === '/' ? template : template.replace(/<link\b[^>]*\bdata-home-preload\b[^>]*>/g, '');
    const html = pageTemplate
      .replace('<html lang="fr">', `<html lang="${lang}" dir="${dir}">`)
      .replace('</head>', () => `${head}\n${jsonLd}\n${routePreloadLinks(initialPage?.route.module)}\n  </head>`)
      .replace(fallbackRoot, () => content);
    const pageFile = resolve(outputDirectory, path === '/' ? 'index.html' : `${path.slice(1)}.html`);

    await mkdir(dirname(pageFile), { recursive: true });
    await writeFile(pageFile, html);
  }

  if (renderPaths.length) {
    console.log(`Prerendered ${renderPaths.length} pages for ${SITE_URL}.`);
  }
}

prerender().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
