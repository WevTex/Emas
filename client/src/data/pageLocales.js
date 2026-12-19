import { homeLocales } from './homeLocales.js';
import { serviceLocales } from './serviceLocales.js';

export const sectionLocales = {
  services: { 'fr-MA': '/services', 'ar-MA': '/ar/services' },
  contact: { 'fr-MA': '/contact', 'ar-MA': '/ar/contact' },
  blog: { 'fr-MA': '/blog', 'ar-MA': '/ar/blog' }
};

const pairs = [homeLocales, ...Object.values(sectionLocales), ...Object.values(serviceLocales)];

function normalizePath(path) {
  return path.replace(/\/+$/, '').toLowerCase() || '/';
}

export function isArabicPath(path) {
  const normalized = normalizePath(path);
  return normalized === '/ar' || normalized.startsWith('/ar/');
}

export function findLocalePair(path) {
  const normalized = normalizePath(path);
  return pairs.find(pair => pair['fr-MA'] === normalized || pair['ar-MA'] === normalized);
}

export function languageSwitchPath(path) {
  const normalized = normalizePath(path);
  const pair = findLocalePair(normalized);
  if (isArabicPath(normalized)) return pair?.['fr-MA'] ?? homeLocales['fr-MA'];
  if (pair) return pair['ar-MA'];

  const [, section, slug] = normalized.split('/');
  if (section === 'services' || section === 'zones') {
    return (section === 'services' && Object.hasOwn(serviceLocales, slug) ? serviceLocales[slug]['ar-MA'] : null)
      ?? sectionLocales.services['ar-MA'];
  }
  if (section === 'blog') return sectionLocales.blog['ar-MA'];
  if (section === 'devis-gratuit') return sectionLocales.contact['ar-MA'];
  return homeLocales['ar-MA'];
}

export function documentLocale(path) {
  return isArabicPath(path) ? { lang: 'ar', dir: 'rtl' } : { lang: 'fr', dir: 'ltr' };
}
