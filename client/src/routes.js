import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import EnterpriseServicesPage from './pages/EnterpriseServicesPage';
import FleetPage from './pages/FleetPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import ArabicWindowCleaningPage from './pages/ArabicWindowCleaningPage';
import { windowCleaningPaths } from './data/windowCleaningLocales';

export const publicPages = [
  { path: '/', Component: HomePage },
  { path: '/services', Component: ServicesPage },
  { path: '/services-entreprises', Component: EnterpriseServicesPage },
  { path: '/fleet', Component: FleetPage },
  { path: '/gallery', Component: GalleryPage },
  { path: '/contact', Component: ContactPage },
  { path: windowCleaningPaths['ar-MA'], Component: ArabicWindowCleaningPage, language: 'ar-MA' }
];

export const isGitHubPages = (hostname) => hostname.endsWith('.github.io');
