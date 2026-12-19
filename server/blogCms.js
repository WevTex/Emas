const fs = require('fs');
const path = require('path');
const { randomUUID } = require('crypto');
const sharp = require('sharp');

const SITE_URL = (process.env.SITE_URL || 'https://emas.ma').replace(/\/+$/, '');
const SITE_NAME = 'EMAS Nettoyage';

function slugifyTitle(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[œŒ]/g, 'oe')
    .replace(/[æÆ]/g, 'ae')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
}

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function stripHtml(html = '') {
  return String(html)
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizePlainOrHtmlContent(raw = '') {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  if (/<(?:h2|h3|p|ul|ol|table|blockquote|figure|div|section)\b/i.test(trimmed)) {
    return trimmed;
  }
  return trimmed
    .split(/\r?\n\s*\r?\n+/)
    .map((block) => `<p>${block.trim().replace(/\r?\n/g, '<br />')}</p>`)
    .join('\n');
}

function sanitizeRichHtml(raw = '') {
  const html = normalizePlainOrHtmlContent(raw);
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"');
}

function extractHeadingsAndAddIds(rawHtml = '') {
  const cleanHtml = sanitizeRichHtml(rawHtml);
  const usedIds = new Set();
  const headings = [];

  const htmlWithIds = cleanHtml.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi, (full, tag, attrs, inner) => {
    const level = Number(tag.slice(1));
    const text = stripHtml(inner);
    if (!text) return full;

    const existingIdMatch = attrs.match(/\bid\s*=\s*["']([^"']+)["']/i);
    let id = existingIdMatch ? slugifyTitle(existingIdMatch[1]) : slugifyTitle(text) || `section-${headings.length + 1}`;
    while (usedIds.has(id)) {
      id = `${id}-${headings.length + 1}`;
    }
    usedIds.add(id);
    headings.push({ level, text, id });

    const cleanAttrs = attrs.replace(/\s*\bid\s*=\s*["'][^"']*["']/gi, '');
    return `<${tag}${cleanAttrs} id="${id}">${inner}</${tag}>`;
  });

  return { htmlWithIds, headings };
}

function splitHtmlForMidArticleCta(htmlWithIds = '') {
  const h2Matches = [...htmlWithIds.matchAll(/<h2\b[^>]*>/gi)];
  if (h2Matches.length < 2) {
    return { beforeCtaHtml: htmlWithIds, afterCtaHtml: '' };
  }
  if (h2Matches.length >= 3) {
    const splitIndex = h2Matches[2].index;
    return {
      beforeCtaHtml: htmlWithIds.slice(0, splitIndex),
      afterCtaHtml: htmlWithIds.slice(splitIndex)
    };
  }
  const secondH2End = htmlWithIds.indexOf('</h2>', h2Matches[1].index);
  if (secondH2End === -1) {
    return { beforeCtaHtml: htmlWithIds, afterCtaHtml: '' };
  }
  const nextBlockClose = htmlWithIds.slice(secondH2End + 5).search(/<\/(?:p|ul|ol|table|blockquote|figure|div|section)>/i);
  if (nextBlockClose === -1) {
    return { beforeCtaHtml: htmlWithIds, afterCtaHtml: '' };
  }
  const matchTag = htmlWithIds.slice(secondH2End + 5 + nextBlockClose).match(/^<\/[^>]+>/);
  const splitIndex = secondH2End + 5 + nextBlockClose + (matchTag ? matchTag[0].length : 0);
  return {
    beforeCtaHtml: htmlWithIds.slice(0, splitIndex),
    afterCtaHtml: htmlWithIds.slice(splitIndex)
  };
}

function normalizeYoutubeUrl(rawUrl = '') {
  const input = String(rawUrl || '').trim();
  if (!input) return { videoId: '', embedUrl: '', watchUrl: '', thumbnailUrl: '' };

  let videoId = '';
  try {
    const url = new URL(input);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      videoId = url.pathname.slice(1).split('/')[0];
    } else if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      videoId = url.searchParams.get('v')
        || url.pathname.match(/\/(?:embed|shorts|live)\/([^/?#]+)/)?.[1]
        || '';
    }
  } catch {
    return { videoId: '', embedUrl: '', watchUrl: '', thumbnailUrl: '' };
  }

  videoId = videoId.replace(/[^a-zA-Z0-9_-]/g, '');
  if (!videoId) return { videoId: '', embedUrl: '', watchUrl: '', thumbnailUrl: '' };

  return {
    videoId,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
    watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
  };
}

function normalizeForMatch(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function computeSeoStats({ title, metaTitle, metaDescription, focusKeyword, content, imageAlt }) {
  const kw = normalizeForMatch(focusKeyword);
  const h1Norm = normalizeForMatch(title);
  const metaTitleTrim = String(metaTitle || '').trim();
  const metaDescTrim = String(metaDescription || '').trim();
  const altTrim = String(imageAlt || '').trim();

  const plainText = stripHtml(content);
  const words = plainText ? plainText.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const first100Norm = normalizeForMatch(words.slice(0, 100).join(' '));
  const { headings } = extractHeadingsAndAddIds(content);
  const h2Texts = headings.filter((h) => h.level === 2).map((h) => normalizeForMatch(h.text));

  let score = 0;
  if (kw && h1Norm.includes(kw)) score += 15;
  if (kw && normalizeForMatch(metaTitleTrim).includes(kw)) score += 10;
  if (metaTitleTrim.length >= 50 && metaTitleTrim.length <= 60) score += 5;
  else if (metaTitleTrim.length >= 40 && metaTitleTrim.length <= 65) score += 2;
  if (kw && normalizeForMatch(metaDescTrim).includes(kw)) score += 10;
  if (metaDescTrim.length >= 120 && metaDescTrim.length <= 155) score += 5;
  else if (metaDescTrim.length >= 90 && metaDescTrim.length <= 165) score += 2;
  if (kw && first100Norm.includes(kw)) score += 15;
  if (kw && h2Texts.some((h) => h.includes(kw))) score += 15;
  if (altTrim.length >= 4) score += 5;
  if (kw && altTrim.length >= 4 && normalizeForMatch(altTrim).includes(kw)) score += 5;
  if (wordCount >= 800) score += 15;
  else if (wordCount >= 400) score += 8;
  else if (wordCount >= 150) score += 3;

  return {
    seoScore: Math.min(100, score),
    wordCount,
    readingTime: Math.max(1, Math.ceil(wordCount / 200))
  };
}

function buildUniqueSlug(desiredSlug, title, existingPosts, currentId) {
  const base = slugifyTitle(desiredSlug || title) || `article-${Date.now().toString(36)}`;
  let candidate = base;
  let counter = 2;
  while (existingPosts.some((item) => item.id !== currentId && item.slug === candidate)) {
    candidate = `${base}-${counter}`;
    counter += 1;
  }
  return candidate;
}

function normalizeStringArray(input) {
  if (Array.isArray(input)) {
    return [...new Set(input.map((v) => String(v || '').trim()).filter(Boolean))];
  }
  if (typeof input === 'string') {
    return [...new Set(input.split(',').map((v) => v.trim()).filter(Boolean))];
  }
  return [];
}

function normalizeFaqs(faqs) {
  if (!Array.isArray(faqs)) return [];
  return faqs
    .map((item) => ({
      q: String(item?.q || '').trim(),
      a: String(item?.a || '').trim()
    }))
    .filter((item) => item.q && item.a);
}

function normalizeBlogPost(payload, existingPosts = [], currentPost = null) {
  const now = new Date().toISOString();
  const id = currentPost?.id || randomUUID();
  const title = String(payload?.title ?? currentPost?.title ?? '').trim();
  const excerpt = String(payload?.excerpt ?? currentPost?.excerpt ?? '').trim();
  const rawContent = String(payload?.content ?? currentPost?.content ?? '').trim();
  const content = sanitizeRichHtml(rawContent);
  const metaTitle = String(payload?.metaTitle ?? currentPost?.metaTitle ?? title).trim().slice(0, 75);
  const metaDescription = String(payload?.metaDescription ?? currentPost?.metaDescription ?? excerpt).trim().slice(0, 165);
  const slug = buildUniqueSlug(payload?.slug ?? currentPost?.slug ?? '', title, existingPosts, id);
  const focusKeyword = String(payload?.focusKeyword ?? currentPost?.focusKeyword ?? '').trim();
  const secondaryKeywords = normalizeStringArray(payload?.secondaryKeywords ?? currentPost?.secondaryKeywords);
  const image = String(payload?.image ?? currentPost?.image ?? '/3.webp').trim() || '/3.webp';
  const imageAlt = String(payload?.imageAlt ?? currentPost?.imageAlt ?? title).trim();
  const inlineImages = Array.isArray(payload?.inlineImages)
    ? payload.inlineImages
        .map((item) => ({
          url: String(item?.url || '').trim(),
          alt: String(item?.alt || '').trim(),
          caption: String(item?.caption || '').trim()
        }))
        .filter((item) => item.url)
    : (currentPost?.inlineImages || []);
  const videoUrl = String(payload?.videoUrl ?? currentPost?.videoUrl ?? '').trim();
  const videoPoster = String(payload?.videoPoster ?? currentPost?.videoPoster ?? '').trim();
  const youtubeUrl = String(payload?.youtubeUrl ?? currentPost?.youtubeUrl ?? '').trim();
  const relatedServices = normalizeStringArray(payload?.relatedServices ?? currentPost?.relatedServices);
  const relatedZones = normalizeStringArray(payload?.relatedZones ?? currentPost?.relatedZones);
  const faqs = normalizeFaqs(payload?.faqs ?? currentPost?.faqs);
  const category = String(payload?.category ?? currentPost?.category ?? 'Conseils & Prix').trim() || 'Conseils & Prix';
  const author = String(payload?.author ?? currentPost?.author ?? 'Équipe EMAS Nettoyage').trim() || 'Équipe EMAS Nettoyage';
  const published = typeof payload?.published === 'boolean' ? payload.published : (currentPost?.published !== false);

  const stats = computeSeoStats({
    title,
    metaTitle,
    metaDescription,
    focusKeyword,
    content,
    imageAlt
  });

  const createdAt = currentPost?.createdAt || now;
  const publishedAt = published ? (currentPost?.publishedAt || createdAt) : (currentPost?.publishedAt || null);

  return {
    id,
    slug,
    title,
    metaTitle,
    metaDescription,
    excerpt,
    content,
    image,
    imageAlt,
    inlineImages,
    videoUrl,
    videoPoster,
    youtubeUrl,
    category,
    author,
    focusKeyword,
    secondaryKeywords,
    relatedServices,
    relatedZones,
    faqs,
    seoScore: stats.seoScore,
    wordCount: stats.wordCount,
    readingTime: stats.readingTime,
    published,
    createdAt,
    updatedAt: now,
    publishedAt
  };
}

function writeBufferToDirectories(filename, buffer, uploadDirs = []) {
  for (const dir of uploadDirs) {
    if (!dir) continue;
    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, filename), buffer);
    } catch {
      // Ignore read-only directory mirrors (e.g. Vercel serverless)
    }
  }
}

async function optimizeAndSaveImage(file, seoSlug, uploadDirs = [], uploadRemote = null) {
  const baseSlug = slugifyTitle(seoSlug || path.basename(file.originalname || 'image', path.extname(file.originalname || ''))) || 'emas-nettoyage';
  const suffix = `${Date.now().toString(36)}-${randomUUID().slice(0, 6)}`;
  const origExt = path.extname(file.originalname || '').toLowerCase();

  let finalBuffer = file.buffer;
  let finalFilename = `${baseSlug}-${suffix}.webp`;
  let format = 'webp';
  let contentType = 'image/webp';

  if (origExt === '.svg' || file.mimetype === 'image/svg+xml') {
    finalFilename = `${baseSlug}-${suffix}.svg`;
    format = 'svg';
    contentType = 'image/svg+xml';
  } else {
    try {
      finalBuffer = await sharp(file.buffer)
        .rotate()
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toBuffer();
    } catch {
      const safeExt = ['.jpg', '.jpeg', '.png', '.webp', '.avif'].includes(origExt) ? origExt : '.jpg';
      finalFilename = `${baseSlug}-${suffix}${safeExt}`;
      format = safeExt.slice(1);
      contentType = file.mimetype || 'image/jpeg';
    }
  }

  if (typeof uploadRemote === 'function') {
    const uploaded = await uploadRemote({
      buffer: finalBuffer,
      filename: finalFilename,
      contentType,
      folder: 'images'
    });
    return {
      filename: finalFilename,
      url: uploaded.url,
      format,
      size: finalBuffer.length,
      storage: 'supabase'
    };
  }

  writeBufferToDirectories(finalFilename, finalBuffer, uploadDirs);
  return {
    filename: finalFilename,
    url: `/uploads/${finalFilename}`,
    format,
    size: finalBuffer.length,
    storage: 'local'
  };
}

async function saveUploadedVideo(file, seoSlug, uploadDirs = [], uploadRemote = null) {
  const baseSlug = slugifyTitle(seoSlug || 'emas-video') || 'emas-video';
  const suffix = `${Date.now().toString(36)}-${randomUUID().slice(0, 6)}`;
  const isWebm = file.mimetype === 'video/webm';
  const ext = isWebm ? '.webm' : '.mp4';
  const contentType = isWebm ? 'video/webm' : 'video/mp4';
  const filename = `${baseSlug}-video-${suffix}${ext}`;

  if (typeof uploadRemote === 'function') {
    const uploaded = await uploadRemote({
      buffer: file.buffer,
      filename,
      contentType,
      folder: 'videos'
    });
    return {
      filename,
      url: uploaded.url,
      size: file.buffer.length,
      storage: 'supabase'
    };
  }

  writeBufferToDirectories(filename, file.buffer, uploadDirs);
  return {
    filename,
    url: `/uploads/${filename}`,
    size: file.buffer.length,
    storage: 'local'
  };
}

function buildDynamicSitemapXml(baseSitemapXml, posts = []) {
  const cleanedBase = String(baseSitemapXml || '')
    .replace(/\n?\s*<!-- cms-posts-start -->[\s\S]*?<!-- cms-posts-end -->\s*/gi, '\n')
    .replace(/<url>[\s\S]*?<\/url>/gi, (entry) => /<loc>[^<]+\/blog\/[^<]+<\/loc>/i.test(entry) ? '' : entry)
    .trim();
  const baseContent = cleanedBase.includes('</urlset>')
    ? cleanedBase.replace(/<\/urlset>\s*$/i, '')
    : '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  const seenLocs = new Set([...baseContent.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  const extraEntries = [];

  for (const post of posts) {
    if (post.published === false || !post.slug) continue;
    const loc = `${SITE_URL}/blog/${post.slug}`;
    if (seenLocs.has(loc)) continue;
    seenLocs.add(loc);
    const lastmod = String(post.updatedAt || post.createdAt || new Date().toISOString()).slice(0, 10);
    extraEntries.push(
      [
        '  <url>',
        `    <loc>${escapeHtml(loc)}</loc>`,
        `    <lastmod>${escapeHtml(lastmod)}</lastmod>`,
        '    <priority>0.8</priority>',
        '  </url>'
      ].join('\n')
    );
  }

  const cmsBlock = extraEntries.length
    ? `\n  <!-- cms-posts-start -->\n${extraEntries.join('\n')}\n  <!-- cms-posts-end -->\n`
    : '\n';

  return `${baseContent.trimEnd()}${cmsBlock}</urlset>\n`;
}

function renderBlogPostSsrHtml({ templateHtml, post, siteContent }) {
  const pageUrl = `${SITE_URL}/blog/${post.slug}`;
  const rawTitle = post.metaTitle || post.title;
  const fullTitle = /emas/i.test(rawTitle)
    ? rawTitle
    : `${rawTitle} | ${SITE_NAME}`.length <= 60
      ? `${rawTitle} | ${SITE_NAME}`
      : `${rawTitle} | EMAS`.length <= 60
        ? `${rawTitle} | EMAS`
        : rawTitle;
  const desc = post.metaDescription || post.excerpt || post.title;
  const coverImage = post.image
    ? (post.image.startsWith('http') ? post.image : `${SITE_URL}${post.image.startsWith('/') ? post.image : `/${post.image}`}`)
    : `${SITE_URL}/hero.webp`;

  const carWash = post.relatedServices?.includes('lavage-voiture-a-domicile');
  const phone = carWash ? '+212 725 57 25 50' : siteContent?.phone || '+212 725 57 25 50';
  const telHref = `tel:${phone.replace(/[^\d+]/g, '')}`;
  const waDigits = phone.replace(/\D/g, '');
  const waHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(`Bonjour EMAS Nettoyage, suite à votre article "${post.title}", je souhaite recevoir un devis gratuit${carWash ? '' : ' (à partir de 150 DH)'}.`)}`;

  const { htmlWithIds, headings } = extractHeadingsAndAddIds(post.content);
  const { beforeCtaHtml, afterCtaHtml } = splitHtmlForMidArticleCta(htmlWithIds);
  const yt = normalizeYoutubeUrl(post.youtubeUrl);

  const midCtaMarkup = `
    <aside class="blog-mid-cta my-4 p-4 rounded-4 border" style="background:linear-gradient(135deg,#04508d,#0a6ebd);color:#fff;">
      <p class="fw-bold mb-1">Besoin d’une intervention rapide à Casablanca ?</p>
      <p class="mb-3 small opacity-90">${carWash ? 'Sur devis gratuit, selon le gabarit du véhicule et l’état de l’habitacle.' : 'Devis gratuit et estimation transparente à partir de 150 DH selon votre surface.'}</p>
      <div class="d-flex flex-wrap gap-2">
        <a class="btn btn-light fw-bold" href="${escapeHtml(telHref)}">Appeler Maintenant (${escapeHtml(phone)})</a>
        <a class="btn btn-success fw-bold" href="${escapeHtml(waHref)}" target="_blank" rel="noreferrer">Devis Gratuit WhatsApp</a>
      </div>
    </aside>
  `;

  const tocMarkup = headings.length > 0
    ? `
      <nav class="card p-3 p-md-4 mb-4 bg-light border rounded-4" aria-label="Sommaire de l'article">
        <h2 class="h5 fw-bold mb-2">Sommaire de l'article</h2>
        <ol class="mb-0">
          ${headings.map((h) => `<li class="${h.level === 3 ? 'ms-3' : ''}"><a href="#${escapeHtml(h.id)}">${escapeHtml(h.text)}</a></li>`).join('')}
        </ol>
      </nav>
    `
    : '';

  const videoMarkup = post.videoUrl
    ? `
      <section class="my-4">
        <h2 class="h4 fw-bold">Vidéo explicative</h2>
        <div class="ratio ratio-16x9 rounded-4 overflow-hidden bg-dark">
          <video controls preload="none" playsinline${post.videoPoster ? ` poster="${escapeHtml(post.videoPoster)}"` : ''}>
            <source src="${escapeHtml(post.videoUrl)}" type="${post.videoUrl.endsWith('.webm') ? 'video/webm' : 'video/mp4'}" />
          </video>
        </div>
      </section>
    `
    : yt.embedUrl
      ? `
        <section class="my-4">
          <h2 class="h4 fw-bold">Vidéo explicative</h2>
          <div class="ratio ratio-16x9 rounded-4 overflow-hidden">
            <iframe src="${escapeHtml(yt.embedUrl)}" title="${escapeHtml(post.title)}" loading="lazy" allowfullscreen></iframe>
          </div>
        </section>
      `
      : '';

  const faqMarkup = Array.isArray(post.faqs) && post.faqs.length > 0
    ? `
      <section class="my-5">
        <h2 class="h4 fw-bold">Questions fréquentes</h2>
        ${post.faqs.map((faq) => `
          <details class="p-3 mb-2 border rounded-3">
            <summary class="fw-semibold">${escapeHtml(faq.q)}</summary>
            <p class="mb-0 mt-2">${escapeHtml(faq.a)}</p>
          </details>
        `).join('')}
      </section>
    `
    : '';

  const relatedLinksMarkup = (post.relatedServices?.length || post.relatedZones?.length)
    ? `
      <section class="my-5 p-4 bg-light rounded-4 border">
        <h2 class="h4 fw-bold">Nos Services &amp; Zones Associés</h2>
        <div class="d-flex flex-wrap gap-2">
          ${(post.relatedServices || []).map((s) => `<a class="btn btn-sm btn-outline-primary rounded-pill" href="/services/${escapeHtml(s)}">${escapeHtml(s.replaceAll('-', ' '))}</a>`).join('')}
          ${(post.relatedZones || []).map((z) => `<a class="btn btn-sm btn-outline-secondary rounded-pill" href="/zones/${escapeHtml(z)}">${escapeHtml(z.replaceAll('-', ' '))}</a>`).join('')}
        </div>
      </section>
    `
    : '';

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: desc,
      image: coverImage,
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      datePublished: post.publishedAt || post.createdAt,
      dateModified: post.updatedAt || post.createdAt,
      inLanguage: 'fr-MA',
      author: { '@type': 'Organization', name: post.author || SITE_NAME, url: SITE_URL },
      publisher: { '@type': 'Organization', '@id': `${SITE_URL}#organization`, name: SITE_NAME, url: SITE_URL }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: pageUrl }
      ]
    }
  ];

  if (Array.isArray(post.faqs) && post.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a }
      }))
    });
  }

  if (post.videoUrl || yt.embedUrl) {
    const thumb = post.videoPoster
      ? (post.videoPoster.startsWith('http') ? post.videoPoster : `${SITE_URL}${post.videoPoster}`)
      : (yt.thumbnailUrl || coverImage);
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: post.title,
      description: desc,
      thumbnailUrl: thumb,
      uploadDate: post.publishedAt || post.createdAt,
      contentUrl: post.videoUrl ? `${SITE_URL}${post.videoUrl}` : undefined,
      embedUrl: yt.embedUrl || undefined
    });
  }

  const checklist = post.content.match(/<ol\b[^>]*\bdata-blog-how-to(?:\s*=\s*["'][^"']*["'])?[^>]*>([\s\S]*?)<\/ol>/i);
  const steps = checklist ? [...checklist[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map((match) => stripHtml(match[1])).filter(Boolean) : [];
  if (steps.length) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: post.title,
      description: desc,
      step: steps.map((text, index) => ({ '@type': 'HowToStep', position: index + 1, text }))
    });
  }

  const headInject = [
    `<title data-prerendered-head="">${escapeHtml(fullTitle)}</title>`,
    `<meta data-prerendered-head="" name="description" content="${escapeHtml(desc)}" />`,
    `<link data-prerendered-head="" rel="canonical" href="${escapeHtml(pageUrl)}" />`,
    `<meta data-prerendered-head="" property="og:type" content="article" />`,
    `<meta data-prerendered-head="" property="article:published_time" content="${escapeHtml(post.publishedAt || post.createdAt)}" />`,
    `<meta data-prerendered-head="" property="article:modified_time" content="${escapeHtml(post.updatedAt || post.createdAt)}" />`,
    `<meta data-prerendered-head="" property="og:title" content="${escapeHtml(fullTitle)}" />`,
    `<meta data-prerendered-head="" property="og:description" content="${escapeHtml(desc)}" />`,
    `<meta data-prerendered-head="" property="og:url" content="${escapeHtml(pageUrl)}" />`,
    `<meta data-prerendered-head="" property="og:image" content="${escapeHtml(coverImage)}" />`,
    `<meta data-prerendered-head="" name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta data-prerendered-head="" property="og:site_name" content="${SITE_NAME}" />`,
    '<meta data-prerendered-head="" property="og:locale" content="fr_MA" />',
    '<meta data-prerendered-head="" name="twitter:card" content="summary_large_image" />',
    `<meta data-prerendered-head="" name="twitter:title" content="${escapeHtml(fullTitle)}" />`,
    `<meta data-prerendered-head="" name="twitter:description" content="${escapeHtml(desc)}" />`,
    `<meta data-prerendered-head="" name="twitter:image" content="${escapeHtml(coverImage)}" />`,
    ...schemas.map((s) => `<script data-seo-schema type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`),
    `<script>window.__EMAS_INITIAL_POST__=${JSON.stringify(post).replace(/</g, '\\u003c')};</script>`
  ].join('\n');

  const ssrArticleHtml = `
    <div id="root" data-prerendered="/blog/${escapeHtml(post.slug)}">
      <main>
        <article>
          <header class="local-silo-hero">
            <div class="container">
              <nav aria-label="Fil d’Ariane" class="small mb-2"><a href="/">Accueil</a> / <a href="/blog">Blog</a> / <span aria-current="page">${escapeHtml(post.title)}</span></nav>
              <h1>${escapeHtml(post.title)}</h1>
              <p class="small">${escapeHtml(post.author)} · ${escapeHtml(String(post.publishedAt || post.createdAt).slice(0, 10))} · ${post.readingTime} min de lecture</p>
              ${post.excerpt ? `<p class="lead">${escapeHtml(post.excerpt)}</p>` : ''}
              <div class="local-service-actions">
                <a class="btn btn-primary fw-semibold" href="tel:+212725572550">
                  <i class="bi bi-telephone-fill me-2" aria-hidden="true"></i>Appeler pour un devis gratuit · <bdi>07 25 57 25 50</bdi>
                </a>
                <a class="btn btn-success fw-semibold" href="https://wa.me/212725572550?text=${escapeHtml(encodeURIComponent(`Bonjour EMAS Nettoyage, je souhaite un devis gratuit à Casablanca. Je vous contacte suite à votre article « ${post.title} ».`))}" target="_blank" rel="noreferrer">
                  <i class="bi bi-whatsapp me-2" aria-hidden="true"></i>Devis gratuit sur WhatsApp
                </a>
              </div>
            </div>
          </header>
          <div class="container py-5">
            ${post.image ? `<figure class="mb-4"><img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.imageAlt || post.title)}" class="img-fluid rounded-4" width="960" height="540" /></figure>` : ''}
            ${tocMarkup}
            <div class="blog-article-body">${beforeCtaHtml}${midCtaMarkup}${afterCtaHtml}</div>
            ${videoMarkup}
            ${faqMarkup}
            ${relatedLinksMarkup}
          </div>
        </article>
      </main>
    </div>
  `;

  const hasFallbackBlock = /<div id="root">\s*<!-- app-fallback -->[\s\S]*?<!-- \/app-fallback -->\s*<\/div>/i.test(templateHtml);
  const rootPattern = hasFallbackBlock
    ? /<div id="root">\s*<!-- app-fallback -->[\s\S]*?<!-- \/app-fallback -->\s*<\/div>/i
    : /<div id="root"[^>]*>[\s\S]*?(?=\s*(?:<script\b[^>]*\bsrc=|<\/body>))/i;

  return String(templateHtml)
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\b[^>]*(?:name|property)=["'](?:description|robots|article:[^"']+|og:[^"']+|twitter:[^"']+)["'][^>]*>/gi, '')
    .replace(/<link\b[^>]*data-home-preload[^>]*>/gi, '')
    .replace(/<link[^>]*rel=["']canonical["'][^>]*>/gi, '')
    .replace('</head>', () => `${headInject}\n</head>`)
    .replace(rootPattern, () => ssrArticleHtml);
}

const DEFAULT_INDEXNOW_KEY = 'e4a9c2f81b3d705e9a4c1f6b2d8e3074';
const INDEXNOW_KEY = String(process.env.INDEXNOW_KEY || DEFAULT_INDEXNOW_KEY).trim();

function extractUrlsFromSitemapXml(xml = '') {
  return [...new Set(
    [...String(xml).matchAll(/<loc>([^<]+)<\/loc>/g)]
      .map((m) => m[1].replaceAll('&amp;', '&').trim())
      .filter((u) => /^https?:\/\//i.test(u))
  )];
}

async function submitIndexNowUrls(urls = [], options = {}) {
  const siteUrl = (options.siteUrl || SITE_URL).replace(/\/+$/, '');
  const key = String(options.key || INDEXNOW_KEY).trim();
  const keyLocation = options.keyLocation || `${siteUrl}/${key}.txt`;
  const host = new URL(siteUrl).host;
  const cleanUrls = [...new Set(
    (Array.isArray(urls) ? urls : [urls])
      .map((u) => String(u || '').trim())
      .filter((u) => /^https?:\/\//i.test(u))
  )];

  if (!cleanUrls.length) {
    return { ok: false, status: 400, submittedCount: 0, keyLocation, message: 'Aucune URL valide à soumettre.' };
  }

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList: cleanUrls }),
    signal: AbortSignal.timeout(options.timeoutMs || 8000)
  });
  const responseText = await response.text().catch(() => '');

  return {
    ok: response.ok,
    status: response.status,
    submittedCount: cleanUrls.length,
    keyLocation,
    responseText: responseText.slice(0, 300)
  };
}

module.exports = {
  SITE_URL,
  INDEXNOW_KEY,
  slugifyTitle,
  escapeHtml,
  sanitizeRichHtml,
  extractHeadingsAndAddIds,
  splitHtmlForMidArticleCta,
  normalizeYoutubeUrl,
  computeSeoStats,
  normalizeBlogPost,
  optimizeAndSaveImage,
  saveUploadedVideo,
  buildDynamicSitemapXml,
  extractUrlsFromSitemapXml,
  submitIndexNowUrls,
  renderBlogPostSsrHtml
};
