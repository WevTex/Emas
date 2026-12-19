/**
 * Shared SEO utilities for blog slug generation, HTML sanitization,
 * automatic heading/TOC extraction, mid-article CTA splitting, and SEO scoring.
 */

export function slugifyTitle(value = '') {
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

export function stripHtml(html = '') {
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

export function normalizePlainOrHtmlContent(raw = '') {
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

export function sanitizeRichHtml(raw = '') {
  const html = normalizePlainOrHtmlContent(raw);
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"');
}

export function countWords(htmlOrText = '') {
  const text = stripHtml(htmlOrText);
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

export function estimateReadingTime(htmlOrText = '') {
  const words = countWords(htmlOrText);
  return Math.max(1, Math.ceil(words / 200));
}

export function normalizeTextForMatch(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function extractHeadingsAndAddIds(rawHtml = '') {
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

/**
 * Splits article HTML right after the 2nd <h2> section (before the 3rd <h2>,
 * or after the 2nd <h2> block when there are only 2 headings) so the mid-article
 * conversion CTA sits cleanly between major sections.
 */
export function splitHtmlForMidArticleCta(htmlWithIds = '') {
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

export function normalizeYoutubeUrl(rawUrl = '') {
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

export function calculateBlogSeoScore({
  title = '',
  metaTitle = '',
  metaDescription = '',
  focusKeyword = '',
  secondaryKeywords = [],
  content = '',
  imageAlt = ''
} = {}) {
  const kw = normalizeTextForMatch(focusKeyword);
  const h1Norm = normalizeTextForMatch(title);
  const metaTitleTrimmed = String(metaTitle || '').trim();
  const metaTitleNorm = normalizeTextForMatch(metaTitleTrimmed);
  const metaDescTrimmed = String(metaDescription || '').trim();
  const metaDescNorm = normalizeTextForMatch(metaDescTrimmed);
  const altTrimmed = String(imageAlt || '').trim();
  const altNorm = normalizeTextForMatch(altTrimmed);

  const plainText = stripHtml(content);
  const words = plainText ? plainText.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const first100Norm = normalizeTextForMatch(words.slice(0, 100).join(' '));

  const { headings } = extractHeadingsAndAddIds(content);
  const h2Texts = headings.filter((h) => h.level === 2).map((h) => normalizeTextForMatch(h.text));

  const kwInH1 = Boolean(kw && h1Norm.includes(kw));
  const kwInMetaTitle = Boolean(kw && metaTitleNorm.includes(kw));
  const titleLenOk = metaTitleTrimmed.length >= 50 && metaTitleTrimmed.length <= 60;
  const titleLenNear = metaTitleTrimmed.length >= 40 && metaTitleTrimmed.length <= 65;

  const kwInMetaDesc = Boolean(kw && metaDescNorm.includes(kw));
  const descLenOk = metaDescTrimmed.length >= 120 && metaDescTrimmed.length <= 155;
  const descLenNear = metaDescTrimmed.length >= 90 && metaDescTrimmed.length <= 165;

  const kwInIntro = Boolean(kw && first100Norm.includes(kw));
  const kwInH2 = Boolean(kw && h2Texts.some((h) => h.includes(kw)));
  const hasAlt = altTrimmed.length >= 4;
  const kwInAlt = Boolean(kw && hasAlt && altNorm.includes(kw));

  const checks = [
    {
      key: 'h1',
      label: 'Mot-clé principal dans le H1',
      passed: kwInH1,
      points: kwInH1 ? 15 : 0,
      maxPoints: 15,
      hint: 'Incluez votre mot-clé principal dans le Grand Titre (H1).'
    },
    {
      key: 'metaTitle',
      label: 'Titre SEO (50–60 car.) + mot-clé',
      passed: kwInMetaTitle && titleLenOk,
      partial: (kwInMetaTitle || titleLenOk) && !(kwInMetaTitle && titleLenOk),
      points: (kwInMetaTitle ? 10 : 0) + (titleLenOk ? 5 : titleLenNear ? 2 : 0),
      maxPoints: 15,
      hint: `Actuellement ${metaTitleTrimmed.length} car. (cible 50–60) avec le mot-clé principal.`
    },
    {
      key: 'metaDescription',
      label: 'Meta Description (120–155 car.) + mot-clé',
      passed: kwInMetaDesc && descLenOk,
      partial: (kwInMetaDesc || descLenOk) && !(kwInMetaDesc && descLenOk),
      points: (kwInMetaDesc ? 10 : 0) + (descLenOk ? 5 : descLenNear ? 2 : 0),
      maxPoints: 15,
      hint: `Actuellement ${metaDescTrimmed.length} car. (cible 120–155) + mot-clé + appel à l’action.`
    },
    {
      key: 'intro',
      label: 'Mot-clé dans les 100 premiers mots',
      passed: kwInIntro,
      points: kwInIntro ? 15 : 0,
      maxPoints: 15,
      hint: 'Mentionnez le mot-clé principal dès le premier paragraphe d’introduction.'
    },
    {
      key: 'h2',
      label: 'Mot-clé dans au moins un sous-titre H2',
      passed: kwInH2,
      points: kwInH2 ? 15 : 0,
      maxPoints: 15,
      hint: 'Utilisez au moins un sous-titre <h2> incluant le mot-clé principal.'
    },
    {
      key: 'alt',
      label: 'Texte alt d’image présent + mot-clé',
      passed: hasAlt && (kw ? kwInAlt : true),
      partial: hasAlt && Boolean(kw) && !kwInAlt,
      points: (hasAlt ? 5 : 0) + (kwInAlt ? 5 : 0),
      maxPoints: 10,
      hint: 'Décrivez l’image de couverture avec le champ alt (incluant le mot-clé).'
    },
    {
      key: 'wordCount',
      label: 'Longueur éditoriale (800+ mots)',
      passed: wordCount >= 800,
      partial: wordCount >= 400 && wordCount < 800,
      points: wordCount >= 800 ? 15 : wordCount >= 400 ? 8 : wordCount >= 150 ? 3 : 0,
      maxPoints: 15,
      hint: `${wordCount} mots rédigés — visez au moins 800 mots pour maximiser le classement SEO.`
    }
  ];

  const score = Math.min(100, checks.reduce((sum, item) => sum + item.points, 0));
  const normalizedSecondary = (Array.isArray(secondaryKeywords)
    ? secondaryKeywords
    : String(secondaryKeywords || '').split(',')
  )
    .map((item) => item.trim())
    .filter(Boolean);
  const fullContentNorm = normalizeTextForMatch(`${title} ${plainText}`);
  const secondaryMatches = normalizedSecondary.map((term) => ({
    term,
    found: fullContentNorm.includes(normalizeTextForMatch(term))
  }));

  return {
    score,
    wordCount,
    readingTime: Math.max(1, Math.ceil(wordCount / 200)),
    h2Count: h2Texts.length,
    checks,
    secondaryMatches
  };
}

export function extractHowToSteps(html = '') {
  const checklist = html.match(/<ol\b[^>]*\bdata-blog-how-to(?:\s*=\s*["'][^"']*["'])?[^>]*>([\s\S]*?)<\/ol>/i);
  return checklist ? [...checklist[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map((match) => stripHtml(match[1])).filter(Boolean) : [];
}
