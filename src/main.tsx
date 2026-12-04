import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import MigratePage from './pages/MigratePage';
import { detectAppLaunch } from './utils/platform';
import { MIGRATION_PATH, savedStore } from './utils/migration';

// Must run before the router reads the URL (it strips ?source=twa).
detectAppLaunch();

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
// The hand-off to the native app reads the saved cards untouched, so it never mounts the app (testing only).
const onMigrationPage = window.location.pathname === MIGRATION_PATH;
root.render(
  <React.StrictMode>
    {onMigrationPage ? (
      <MigratePage saved={savedStore()} hash={window.location.hash} />
    ) : (
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )}
  </React.StrictMode>
);
