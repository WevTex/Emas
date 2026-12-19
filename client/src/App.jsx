import { createElement, lazy, Suspense } from 'react';
import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SiteDataContext } from './context/SiteDataContext';
import { useSiteContent } from './hooks/useSiteContent';
import SiteShell from './components/SiteShell';
import NotFoundPage from './pages/NotFoundPage';
import { isGitHubPages, routedPages } from './routes';
import './App.css';

const AdminBlogPage = lazy(() => import('./pages/AdminBlogPage'));

function App({ router, location, initialPage }) {
  const siteData = useSiteContent();
  const Router = router || (isGitHubPages(window.location.hostname) ? HashRouter : BrowserRouter);

  return (
    <SiteDataContext.Provider value={siteData}>
      <Router location={location}>
        <Routes>
          <Route element={<SiteShell />}>
            {routedPages.map((page) => (
              <Route key={page.path} path={page.path} element={
                page.Component ? createElement(page.Component, page.props) : (
                  <Suspense fallback={<p className="container py-4" role="status">Chargement de la page…</p>}>
                    {createElement(initialPage?.route.load === page.load ? initialPage.Component : page.Deferred, page.props)}
                  </Suspense>
                )
              } />
            ))}
            <Route path="/services-entreprises/*" element={<Navigate to="/services-entreprises" replace />} />
            <Route path="/estimation" element={<Navigate to="/contact" replace />} />
            <Route path="/estimer" element={<Navigate to="/contact" replace />} />
            <Route path="/simulateur" element={<Navigate to="/contact" replace />} />
            <Route path="/simulateur-devis" element={<Navigate to="/contact" replace />} />
            <Route path="/admin" element={
              <Suspense fallback={<>
                <meta name="robots" content="noindex, follow" />
                <p className="container py-4" role="status">Chargement de l’administration…</p>
              </>}>
                <AdminBlogPage />
              </Suspense>
            } />
            <Route path="/admin/blog/*" element={
              <Suspense fallback={<>
                <meta name="robots" content="noindex, follow" />
                <p className="container py-4" role="status">Chargement du studio blog…</p>
              </>}>
                <AdminBlogPage />
              </Suspense>
            } />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Router>
    </SiteDataContext.Provider>
  );
}

export default App;
