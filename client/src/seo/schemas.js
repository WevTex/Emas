import { SITE_NAME, SITE_URL, toAbsoluteUrl } from './site';
import { localAreas } from '../data/localServiceAreas';
import { QUOTE_PHONE } from '../utils/contactLinks';

const areaServed = localAreas.map(({ name, group }) => ({
  '@type': group === 'pays' ? 'Country' : 'Place',
  name
}));

export const buildOrganizationSchema = (content) => ({
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
  '@id': `${SITE_URL}#organization`,
  name: content?.company || SITE_NAME,
  url: toAbsoluteUrl(),
  logo: toAbsoluteUrl('/logo.png'),
  image: toAbsoluteUrl(content?.hero?.backgroundImage || '/logo.png'),
  telephone: QUOTE_PHONE,
  email: content?.email || 'noureddinema03@gmail.com',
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

export const buildServiceSchema = ({ name, description, path = '/', image, serviceType, servedAreas = areaServed }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${toAbsoluteUrl(path)}#service`,
  name,
  serviceType: serviceType || name,
  description,
  url: toAbsoluteUrl(path),
  image: image ? toAbsoluteUrl(image) : undefined,
  provider: {
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}#organization`,
    name: SITE_NAME,
    url: toAbsoluteUrl()
  },
  areaServed: servedAreas
});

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

