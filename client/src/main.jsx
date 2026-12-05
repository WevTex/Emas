import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './index.css';
import App from './App';
import { isGitHubPages } from './routes';
import ErrorBoundary from './components/ErrorBoundary';

const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);

const { hostname, pathname, hash, search } = window.location;
const [activePath, query] = isGitHubPages(hostname) ? hash.slice(1).split('?') : [pathname, search];
const normalizedPath = activePath.replace(/\/+$/, '') || '/';
const quoteParams = new URLSearchParams(query);
const hasPrefilledQuote = normalizedPath === '/devis-gratuit' && (quoteParams.has('zone') || quoteParams.has('service'));

if (root.hasChildNodes() && root.dataset.prerendered === normalizedPath && !hasPrefilledQuote) {
  ReactDOM.hydrateRoot(root, app);
} else {
  // Deep links and query-prefilled forms can differ from the static HTML.
  document.head.querySelectorAll('[data-prerendered-head]').forEach((element) => element.remove());
  ReactDOM.createRoot(root).render(app);
}
