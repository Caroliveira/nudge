import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import MigratePage from './pages/MigratePage';
import { isPreviousApp } from './utils/platform';
import { MIGRATION_PATH, savedCardCount, savedStore } from './utils/migration';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const saved = savedStore();
// The hand-off to the native app (testing only).
const onMigrationPage = window.location.pathname === MIGRATION_PATH;

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    {onMigrationPage ? (
      <MigratePage saved={saved} hash={window.location.hash} />
    ) : (
      <BrowserRouter>
        <App previousApp={isPreviousApp()} cardCount={savedCardCount(saved)} />
      </BrowserRouter>
    )}
  </React.StrictMode>
);
