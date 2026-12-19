import { CAR_WASH_AR_PATH, CAR_WASH_LAST_MODIFIED, CAR_WASH_PATH } from './data/carWashService';
import { lazy } from 'react';
import { matchRoutes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import { serviceLocales } from './data/serviceLocales';
import { sectionLocales } from './data/pageLocales';
import { homeLocales } from './data/homeLocales';
import { guideDate } from './data/guideCatalog';
import { specializedServiceCatalog, specializedServicePath } from './data/specializedServiceCatalog';

function deferredPage(name, load) {
  return { module: `src/pages/${name}.jsx`, load, Deferred: lazy(load) };
}

const carWashPage = deferredPage('CarWashPage', () => import('./pages/CarWashPage'));
const guidePage = deferredPage('BlogDetailPage', () => import('./pages/BlogDetailPage'));
const arabicSection = deferredPage('ArabicSectionPage', () => import('./pages/ArabicSectionPage'));
const specializedPage = deferredPage('SpecializedServicePage', () => import('./pages/SpecializedServicePage'));

export const publicPages = [
  { path: CAR_WASH_PATH, lastModified: CAR_WASH_LAST_MODIFIED, ...carWashPage },
  { path: CAR_WASH_AR_PATH, language: 'ar-MA', lastModified: CAR_WASH_LAST_MODIFIED, props: { arabic: true }, ...carWashPage },
  { path: homeLocales['fr-MA'], Component: HomePage },
  { path: homeLocales['ar-MA'], language: 'ar-MA', ...deferredPage('ArabicHomePage', () => import('./pages/ArabicHomePage')) },
  ...Object.entries(sectionLocales).map(([section, paths]) => ({
    path: paths['ar-MA'],
    language: 'ar-MA',
    props: { section },
    ...arabicSection
  })),
  { path: '/services', ...deferredPage('ServicesPage', () => import('./pages/ServicesPage')) },
  { path: '/zones', ...deferredPage('ServiceAreasPage', () => import('./pages/ServiceAreasPage')) },
  { path: '/services-entreprises', ...deferredPage('EnterpriseServicesPage', () => import('./pages/EnterpriseServicesPage')) },
  { path: '/fleet', ...deferredPage('FleetPage', () => import('./pages/FleetPage')) },
  { path: '/gallery', ...deferredPage('GalleryPage', () => import('./pages/GalleryPage')) },
  { path: '/contact', ...deferredPage('ContactPage', () => import('./pages/ContactPage')) },
  { path: '/devis-gratuit', ...deferredPage('QuickQuotePage', () => import('./pages/QuickQuotePage')) },
  { path: '/plan-du-site', ...deferredPage('SitemapPage', () => import('./pages/SitemapPage')) },
  { path: '/blog', lastModified: guideDate, ...deferredPage('BlogPage', () => import('./pages/BlogPage')) },
  { path: serviceLocales['nettoyage-de-vitres']['ar-MA'], language: 'ar-MA', ...deferredPage('ArabicWindowCleaningPage', () => import('./pages/ArabicWindowCleaningPage')) },
  { path: serviceLocales['femme-de-menage']['ar-MA'], language: 'ar-MA', ...deferredPage('ArabicHousekeepingPage', () => import('./pages/ArabicHousekeepingPage')) },
  { path: serviceLocales['canapes-tapis-moquettes']['ar-MA'], language: 'ar-MA', ...deferredPage('ArabicUpholsteryCleaningPage', () => import('./pages/ArabicUpholsteryCleaningPage')) },
  { path: serviceLocales['grand-menage']['ar-MA'], language: 'ar-MA', ...deferredPage('ArabicDeepCleaningPage', () => import('./pages/ArabicDeepCleaningPage')) },
  { path: serviceLocales['nettoyage-fin-de-chantier']['ar-MA'], language: 'ar-MA', ...deferredPage('ArabicPostConstructionCleaningPage', () => import('./pages/ArabicPostConstructionCleaningPage')) },
  { path: serviceLocales['traitement-cristallisation-des-sols']['ar-MA'], language: 'ar-MA', ...deferredPage('ArabicFloorRestorationPage', () => import('./pages/ArabicFloorRestorationPage')) },
  { path: serviceLocales['nettoyage-de-bureaux']['ar-MA'], language: 'ar-MA', ...deferredPage('ArabicOfficeCleaningPage', () => import('./pages/ArabicOfficeCleaningPage')) },
  { path: serviceLocales['nettoyage-panneaux-solaires']['ar-MA'], language: 'ar-MA', ...deferredPage('ArabicSolarPanelCleaningPage', () => import('./pages/ArabicSolarPanelCleaningPage')) }
];

export const specializedPages = specializedServiceCatalog.map(({ slug }) => ({
  path: specializedServicePath(slug),
  props: { slug },
  ...specializedPage
}));

export const routedPages = [
  ...publicPages,
  ...specializedPages,
  { path: `${CAR_WASH_PATH}/:areaSlug`, ...carWashPage },
  { path: '/blog/:slug', ...guidePage },
  { path: '/services/:slug', ...deferredPage('ServiceDetailPage', () => import('./pages/ServiceDetailPage')) },
  { path: '/services/:slug/:areaSlug', ...deferredPage('LocalServicePage', () => import('./pages/LocalServicePage')) },
  { path: '/zones/:areaSlug', ...deferredPage('ZoneOverviewPage', () => import('./pages/ZoneOverviewPage')) }
];

export function loadInitialPage(pathname) {
  const route = matchRoutes(routedPages, pathname)?.at(-1)?.route;
  return route?.load?.().then(({ default: Component }) => ({ route, Component }));
}

export const isGitHubPages = (hostname) => hostname.endsWith('.github.io');
