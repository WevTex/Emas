const { readFile } = require('node:fs/promises');
const path = require('node:path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env'), quiet: true });

const { normalizeBlogPost, escapeHtml, slugifyTitle } = require('../blogCms');
const { getSupabaseAdmin, listSupabasePosts, postToRow } = require('../supabaseStorage');

const categories = {
  'checklist-nettoyage-fin-de-chantier-avant-reception': 'Fin de chantier',
  'prix-cristallisation-poncage-marbre-casablanca': 'Cristallisation & Sols',
  'nettoyage-canape-vapeur-vs-injection-extraction': 'Canapés & Textiles',
  'cahier-des-charges-nettoyage-copropriete-syndic': 'Copropriété & Syndic',
  'nettoyage-panneaux-solaires-frequence-maroc': 'Panneaux Solaires'
};

function buildGuideContent(guide, { formatStartingPrice, indicativeQuoteNote, quoteRates }) {
  const { heading, headers, rows } = guide.comparison;
  const links = (entries) => entries.length
    ? '<ul class="silo-link-grid">' + entries.map(([label, href]) =>
      `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join('') + '</ul>'
    : '';
  const tableRows = rows.map(([label, ...cells]) =>
    `<tr><th scope="row">${escapeHtml(label)}</th>` + cells.map((cell) => {
      if (typeof cell === 'string') return `<td>${escapeHtml(cell)}</td>`;
      const { rate, minimum } = quoteRates[cell.slug];
      return `<td class="fw-semibold text-nowrap">${escapeHtml(formatStartingPrice(cell.perSquareMetre ? rate : minimum, cell.perSquareMetre))}</td>`;
    }).join('') + '</tr>').join('');

  return [
    `<h2 id="guide-comparison">${escapeHtml(heading)}</h2>`,
    `<p id="guide-price-note">${escapeHtml(indicativeQuoteNote)}</p>`,
    '<div class="table-responsive" role="region" aria-labelledby="guide-comparison" tabindex="0">',
    `<table class="table table-bordered align-middle" aria-describedby="guide-price-note"><caption class="visually-hidden">${escapeHtml(heading)}</caption>`,
    `<thead class="table-light"><tr>${headers.map((label) => `<th scope="col">${escapeHtml(label)}</th>`).join('')}</tr></thead>`,
    `<tbody>${tableRows}</tbody></table></div>`,
    '<p class="small text-secondary">Repères pour des prestations distinctes, à comparer sur un même périmètre. L’accès, les surfaces et les tâches convenues déterminent le devis.</p>',
    ...(guide.checklist ? [
      '<h2 id="guide-checklist">Les six contrôles avant la réception</h2>',
      `<ol data-blog-how-to="">${guide.checklist.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>`
    ] : []),
    ...guide.sections.flatMap((section) => [
      `<h2 id="${slugifyTitle(section.title)}">${escapeHtml(section.title)}</h2>`,
      ...section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`),
      links(section.links || [])
    ]),
    '<h2 id="guide-sources">Sources et ressources associées</h2>',
    links(guide.references)
  ].filter(Boolean).join('\n');
}

async function migrate() {
  const client = getSupabaseAdmin();
  if (!client) throw new Error('Configurez Supabase dans server/.env ou dans l’environnement.');

  const [existing, legacyJson, { cleaningGuides }, { guideDate }, rates] = await Promise.all([
    listSupabasePosts(),
    readFile(path.resolve(__dirname, '../data/blog-posts.json'), 'utf8'),
    import('./cleaning-guide-seed.mjs'),
    import('../../client/src/data/guideCatalog.js'),
    import('../../client/src/data/quoteEstimates.js')
  ]);
  const publishedAt = new Date(guideDate).toISOString();
  const guides = cleaningGuides.map((guide) => ({
    ...normalizeBlogPost({
      slug: guide.slug,
      title: guide.title,
      metaTitle: guide.title,
      metaDescription: guide.description,
      excerpt: guide.intro,
      content: buildGuideContent(guide, rates),
      image: guide.image,
      imageAlt: guide.title,
      author: 'EMAS Nettoyage',
      category: categories[guide.slug] || 'Conseils & Prix',
      focusKeyword: guide.title,
      relatedServices: [guide.service],
      relatedZones: ['casablanca', 'maarif', 'anfa', 'bouskoura', 'dar-bouazza', 'mohammedia'],
      published: true
    }),
    createdAt: publishedAt,
    updatedAt: publishedAt,
    publishedAt
  }));
  const seeds = [...JSON.parse(legacyJson.replace(/^\uFEFF/, '')), ...guides];
  const existingSlugs = new Set(existing.map((post) => post.slug));
  const missing = seeds.filter((post) => !existingSlugs.has(post.slug));
  for (const post of missing) {
    if (!post.slug || !post.title || !post.content) throw new Error('Article incomplet dans les données de migration.');
  }

  if (process.argv.includes('--dry-run') || !missing.length) {
    console.log(`${existing.length} en base, ${missing.length} article(s) à importer.`);
    for (const { slug } of missing) console.log(`/blog/${slug}`);
    return;
  }

  const { data, error } = await client.from('blog_posts')
    .upsert(missing.map(postToRow), { onConflict: 'slug', ignoreDuplicates: true })
    .select('slug');
  if (error) throw new Error(error.message);

  const verified = new Set((await listSupabasePosts()).map((post) => post.slug));
  if (seeds.some(({ slug }) => !verified.has(slug))) throw new Error('La vérification Supabase est incomplète.');
  console.log(`${data.length} article(s) importé(s), ${verified.size} article(s) vérifié(s) dans Supabase.`);
  for (const { slug } of data) console.log(`/blog/${slug}`);
}

migrate().catch((error) => {
  console.error('Migration blog:', error.message);
  process.exitCode = 1;
});
