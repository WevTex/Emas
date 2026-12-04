import HomePage from './pages/HomePage';
import ArabicHomePage from './pages/ArabicHomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceAreasPage from './pages/ServiceAreasPage';
import EnterpriseServicesPage from './pages/EnterpriseServicesPage';
import FleetPage from './pages/FleetPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import QuickQuotePage from './pages/QuickQuotePage';
import ArabicWindowCleaningPage from './pages/ArabicWindowCleaningPage';
import ArabicHousekeepingPage from './pages/ArabicHousekeepingPage';
import ArabicUpholsteryCleaningPage from './pages/ArabicUpholsteryCleaningPage';
import ArabicDeepCleaningPage from './pages/ArabicDeepCleaningPage';
import ArabicPostConstructionCleaningPage from './pages/ArabicPostConstructionCleaningPage';
import ArabicFloorRestorationPage from './pages/ArabicFloorRestorationPage';
import ArabicOfficeCleaningPage from './pages/ArabicOfficeCleaningPage';
import ArabicSolarPanelCleaningPage from './pages/ArabicSolarPanelCleaningPage';
import { serviceLocales } from './data/serviceLocales';
import { homeLocales } from './data/homeLocales';

export const publicPages = [
  { path: homeLocales['fr-MA'], Component: HomePage },
  { path: homeLocales['ar-MA'], Component: ArabicHomePage, language: 'ar-MA' },
  { path: '/services', Component: ServicesPage },
  { path: '/zones', Component: ServiceAreasPage },
  { path: '/services-entreprises', Component: EnterpriseServicesPage },
  { path: '/fleet', Component: FleetPage },
  { path: '/gallery', Component: GalleryPage },
  { path: '/contact', Component: ContactPage },
  { path: '/devis-gratuit', Component: QuickQuotePage },
  { path: serviceLocales['nettoyage-de-vitres']['ar-MA'], Component: ArabicWindowCleaningPage, language: 'ar-MA' },
  { path: serviceLocales['femme-de-menage']['ar-MA'], Component: ArabicHousekeepingPage, language: 'ar-MA' },
  { path: serviceLocales['canapes-tapis-moquettes']['ar-MA'], Component: ArabicUpholsteryCleaningPage, language: 'ar-MA' },
  { path: serviceLocales['grand-menage']['ar-MA'], Component: ArabicDeepCleaningPage, language: 'ar-MA' },
  { path: serviceLocales['nettoyage-fin-de-chantier']['ar-MA'], Component: ArabicPostConstructionCleaningPage, language: 'ar-MA' },
  { path: serviceLocales['traitement-cristallisation-des-sols']['ar-MA'], Component: ArabicFloorRestorationPage, language: 'ar-MA' },
  { path: serviceLocales['nettoyage-de-bureaux']['ar-MA'], Component: ArabicOfficeCleaningPage, language: 'ar-MA' },
  { path: serviceLocales['nettoyage-panneaux-solaires']['ar-MA'], Component: ArabicSolarPanelCleaningPage, language: 'ar-MA' }
];

export const isGitHubPages = (hostname) => hostname.endsWith('.github.io');
