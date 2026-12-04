import { useContext, useEffect } from 'react';
import { SITE_NAME, toAbsoluteUrl } from '../seo/site';
import { serializeStructuredData, StructuredDataContext } from '../seo/structuredData';

function SeoHead({ title, description, path = '/', image, type = 'website', keywords, noindex = false, structuredData = [], language = 'fr', alternates }) {
  const pageTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const canonicalUrl = toAbsoluteUrl(path);
  const socialImage = toAbsoluteUrl(image || '/logo.png');
  const buildSchemas = useContext(StructuredDataContext);
  const schemaMarkup = noindex ? '[]' : serializeStructuredData(structuredData);
  if (buildSchemas && !noindex) buildSchemas.push(...structuredData);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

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
      {!noindex && (
        <>
          <link rel="canonical" href={canonicalUrl} />
          {alternates && Object.entries(alternates).map(([locale, alternatePath]) => (
            <link key={locale} rel="alternate" hrefLang={locale} href={toAbsoluteUrl(alternatePath)} />
          ))}
          <meta property="og:type" content={type} />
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
