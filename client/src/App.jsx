import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SiteDataContext } from './context/SiteDataContext';
import { useSiteContent } from './hooks/useSiteContent';
import SiteShell from './components/SiteShell';
import ServiceDetailPage from './pages/ServiceDetailPage';
import LocalServicePage from './pages/LocalServicePage';
import ZoneOverviewPage from './pages/ZoneOverviewPage';
import AdminBlogPage from './pages/AdminBlogPage';
import NotFoundPage from './pages/NotFoundPage';
import { isGitHubPages, publicPages } from './routes';
import './App.css';

function App({ router, location }) {
  const siteData = useSiteContent();
  const Router = router || (isGitHubPages(window.location.hostname) ? HashRouter : BrowserRouter);

  return (
    <SiteDataContext.Provider value={siteData}>
      <Router location={location}>
        <Routes>
          <Route element={<SiteShell />}>
            {publicPages.map(({ path, Component }) => <Route key={path} path={path} element={<Component />} />)}
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/services/:slug/:areaSlug" element={<LocalServicePage />} />
            <Route path="/zones/:areaSlug" element={<ZoneOverviewPage />} />
            <Route path="/services-entreprises/*" element={<Navigate to="/services-entreprises" replace />} />
            <Route path="/admin" element={<AdminBlogPage />} />
            <Route path="/admin/blog" element={<Navigate to="/admin" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Router>
    </SiteDataContext.Provider>
  );
}

export default App;
