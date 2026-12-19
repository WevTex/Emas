import { SITE_NAME, SITE_URL, toAbsoluteUrl } from './site';
import { localAreas } from '../data/localServiceAreas';
import { formatStartingPrice, quoteRates } from '../data/quoteEstimates';
import { QUOTE_PHONE } from '../utils/contactLinks';
import { optimizedPhoto } from '../utils/resolveMediaPath';

const areaServed = localAreas.map(({ slug, name, group }) => ({
  '@type': group === 'pays'
    ? 'Country'
    : slug === 'casablanca'
      ? 'City'
      : ['ville', 'littoral', 'peripherie'].includes(group)
        ? 'AdministrativeArea'
        : 'Place',
  name
}));

export const buildOrganizationSchema = (content) => ({
  '@context': 'https://schema.org',
  '@type': ['CleaningService', 'LocalBusiness', 'HomeAndConstructionBusiness'],
  '@id': `${SITE_URL}#organization`,
  name: content?.company || SITE_NAME,
  url: toAbsoluteUrl(),
  logo: toAbsoluteUrl('/logo.png'),
  image: toAbsoluteUrl(optimizedPhoto(content?.hero?.backgroundImage || '/hero.webp')),
  telephone: QUOTE_PHONE,
  email: content?.email || 'contact@emas.ma',
  priceRange: 'À partir de 150 DH',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Casablanca',
    addressRegion: 'Casablanca-Settat',
    addressCountry: 'MA'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 33.5731,
    longitude: -7.5898
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59'
    }
  ],
  hasMap: 'https://maps.google.com/?q=Casablanca,+Morocco',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services de nettoyage EMAS Nettoyage Casablanca',
    itemListElement: [
      { slug: 'femme-de-menage', name: 'Femme de ménage à domicile' },
      { slug: 'grand-menage', name: 'Grand ménage appartement et villa' },
      { slug: 'nettoyage-fin-de-chantier', name: 'Nettoyage fin de chantier' },
      { slug: 'nettoyage-de-vitres', name: 'Nettoyage de vitres et vitrines' },
      { slug: 'canapes-tapis-moquettes', name: 'Nettoyage de canapés, tapis et moquettes' },
      { slug: 'traitement-cristallisation-des-sols', name: 'Traitement et cristallisation des sols' },
      { slug: 'nettoyage-de-bureaux', name: 'Nettoyage de bureaux et locaux professionnels' },
      { slug: 'nettoyage-parties-communes', name: 'Entretien de copropriétés et parties communes' }
    ].map(({ slug, name }) => ({
      '@type': 'Offer',
      name,
      priceCurrency: 'MAD',
      minPrice: quoteRates[slug]?.minimum,
      description: quoteRates[slug] ? formatStartingPrice(quoteRates[slug].minimum) : undefined
    }))
  },
  areaServed
});

export const buildWebsiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}#website`,
  url: toAbsoluteUrl(),
  name: SITE_NAME,
  alternateName: 'EMAS',
  publisher: { '@id': `${SITE_URL}#organization` },
  inLanguage: ['fr-MA', 'ar-MA']
});

export const buildWebPageSchema = ({ name, path = '/', description, language = 'fr-MA' }) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${toAbsoluteUrl(path)}#webpage`,
  url: toAbsoluteUrl(path),
  name,
  description,
  isPartOf: { '@id': `${SITE_URL}#website` },
  inLanguage: language
});

export const buildBreadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: toAbsoluteUrl(item.path)
  }))
});

export const buildServiceSchema = ({ name, description, path = '/', image, serviceType, servedAreas = areaServed, serviceSlug, language = 'fr' }) => {
  const rate = serviceSlug && Object.hasOwn(quoteRates, serviceSlug) ? quoteRates[serviceSlug] : null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${toAbsoluteUrl(path)}#service`,
    name,
    serviceType: serviceType || name,
    description,
    url: toAbsoluteUrl(path),
    image: image ? toAbsoluteUrl(optimizedPhoto(image)) : undefined,
    provider: {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}#organization`,
      name: SITE_NAME,
      url: toAbsoluteUrl()
    },
    areaServed: servedAreas,
    offers: rate
      ? {
          '@type': 'Offer',
          priceCurrency: 'MAD',
          minPrice: rate.minimum,
          description: formatStartingPrice(rate.minimum, false, language.startsWith('ar') ? 'ar' : 'fr'),
          availability: 'https://schema.org/InStock'
        }
      : undefined
  };
};

export const buildFaqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a
    }
  }))
});

export const buildBlogPostingSchema = ({ title, description, path, image, datePublished, dateModified = datePublished, author = SITE_NAME }) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: title,
  description,
  image: toAbsoluteUrl(image || '/hero.webp'),
  url: toAbsoluteUrl(path),
  mainEntityOfPage: toAbsoluteUrl(path),
  datePublished,
  dateModified,
  inLanguage: 'fr-MA',
  author: { '@type': 'Organization', name: author, url: toAbsoluteUrl() },
  publisher: { '@type': 'Organization', '@id': `${SITE_URL}#organization`, name: SITE_NAME, url: toAbsoluteUrl() }
});

export const buildHowToSchema = ({ name, description, steps = [] }) => ({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name,
  description,
  step: steps.map((text, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    text
  }))
});

export const buildVideoObjectSchema = ({ name, description, thumbnailUrl, uploadDate, contentUrl, embedUrl }) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name,
  description,
  thumbnailUrl: thumbnailUrl ? toAbsoluteUrl(thumbnailUrl) : toAbsoluteUrl('/hero.webp'),
  uploadDate,
  ...(contentUrl ? { contentUrl: toAbsoluteUrl(contentUrl) } : {}),
  ...(embedUrl ? { embedUrl } : {})
});

