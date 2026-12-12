import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export { PAGES, renderSitemap, replaceHead } from './seo';

/**
 * The page's HTML as a first visit sees it, written into the files the build serves, so search engines
 * and AI assistants read the text without running JavaScript. In the browser, main.tsx renders over it.
 */
export function render(path: string): string {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={path}>
        <App previousApp={false} cardCount={0} />
      </StaticRouter>
    </React.StrictMode>,
  );
}
