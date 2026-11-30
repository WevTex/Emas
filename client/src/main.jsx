import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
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

const { hostname, pathname, hash } = window.location;
const activePath = isGitHubPages(hostname) ? hash.slice(1).split('?')[0] : pathname;
const normalizedPath = activePath.replace(/\/+$/, '') || '/';

if (root.hasChildNodes() && root.dataset.prerendered === normalizedPath) {
  ReactDOM.hydrateRoot(root, app);
} else {
  // A GitHub Pages deep link starts with the HTML generated for its homepage.
  document.head.querySelectorAll('[data-prerendered-head]').forEach((element) => element.remove());
  ReactDOM.createRoot(root).render(app);
}
