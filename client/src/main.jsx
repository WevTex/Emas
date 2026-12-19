import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './icon-font.css';
import './index.css';
import App from './App';
import { isGitHubPages, loadInitialPage } from './routes';
import { documentLocale } from './data/pageLocales';
import ErrorBoundary from './components/ErrorBoundary';

const root = document.getElementById('root');
const { hostname, pathname, hash, search } = window.location;
const [activePath, query] = isGitHubPages(hostname) ? hash.slice(1).split('?') : [pathname, search];
const normalizedPath = activePath.replace(/\/+$/, '') || '/';
Object.assign(document.documentElement, documentLocale(normalizedPath));
const quoteParams = new URLSearchParams(query);
const hasPrefilledQuote = normalizedPath === '/devis-gratuit' && (quoteParams.has('zone') || quoteParams.has('service'));

const hasPrerender = root.hasChildNodes() && root.dataset.prerendered === normalizedPath && !window.__EMAS_INITIAL_POST__;

function start(initialPage) {
  const app = (
    <React.StrictMode>
      <ErrorBoundary>
        <App initialPage={initialPage} />
      </ErrorBoundary>
    </React.StrictMode>
  );

  if (hasPrerender && !hasPrefilledQuote) {
    ReactDOM.hydrateRoot(root, app);
  } else {
    // Deep links and query-prefilled forms can differ from the static HTML.
    document.head.querySelectorAll('[data-prerendered-head]').forEach((element) => element.remove());
    ReactDOM.createRoot(root).render(app);
  }
}

const page = loadInitialPage(normalizedPath);
if (page) {
  // Leave the rendered content in place until its page module is available.
  page.then(start, (error) => {
    if (hasPrerender) console.error('Unable to hydrate the rendered page:', error);
    else start();
  });
} else {
  start();
}
