import { useContext, useEffect } from 'react';
import { SITE_NAME, toAbsoluteUrl } from '../seo/site';
import { serializeStructuredData, StructuredDataContext } from '../seo/structuredData';
import { findLocalePair } from '../data/pageLocales';
import { optimizedPhoto } from '../utils/resolveMediaPath';

function formatSeoTitle(title) {
  if (!title) return SITE_NAME;
  const trimmed = title.trim();
  if (/emas|إيماس/i.test(trimmed)) return trimmed;
  const full = `${trimmed} | ${SITE_NAME}`;
  if (full.length <= 60) return full;
  const compact = `${trimmed} | EMAS`;
  if (compact.length <= 60) return compact;
  return trimmed;
}

function SeoHead({ title, description, path = '/', canonicalPath, image, type = 'website', publishedAt, modifiedAt, keywords, noindex = false, structuredData = [], language = 'fr', alternates }) {
  const pageTitle = formatSeoTitle(title);
  const localizedPaths = alternates ?? findLocalePair(path);
  const canonicalUrl = toAbsoluteUrl(canonicalPath || path);
  const socialImage = toAbsoluteUrl(optimizedPhoto(image || '/hero.webp'));
  const buildSchemas = useContext(StructuredDataContext);
  const schemaMarkup = serializeStructuredData(structuredData);
  if (buildSchemas) buildSchemas.push(...structuredData);

  useEffect(() => {
    document.head.querySelectorAll('script[data-seo-schema]').forEach((element) => element.remove());
    const nodes = JSON.parse(schemaMarkup).map((item) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.seoSchema = '';
      script.textContent = serializeStructuredData(item);
      document.head.append(script);
      return script;
    });
    return () => nodes.forEach((node) => node.remove());
  }, [schemaMarkup]);

  return (
    <>
      <title>{pageTitle}</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      {(!noindex || canonicalPath) && <link rel="canonical" href={canonicalUrl} />}
      {!noindex && (
        <>
          {localizedPaths && Object.entries(localizedPaths).map(([locale, alternatePath]) => (
            <link key={locale} rel="alternate" hrefLang={locale} href={toAbsoluteUrl(alternatePath)} />
          ))}
          <meta property="og:type" content={type} />
          {publishedAt && <meta property="article:published_time" content={publishedAt} />}
          {modifiedAt && <meta property="article:modified_time" content={modifiedAt} />}
          <meta property="og:title" content={pageTitle} />
          <meta property="og:description" content={description} />
          <meta property="og:url" content={canonicalUrl} />
          <meta property="og:image" content={socialImage} />
          <meta property="og:site_name" content={SITE_NAME} />
          <meta property="og:locale" content={language === 'fr' ? 'fr_MA' : language.replace('-', '_')} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={pageTitle} />
          <meta name="twitter:description" content={description} />
          <meta name="twitter:image" content={socialImage} />
        </>
      )}
    </>
  );
}

export default SeoHead;
