import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Every page opens at the top, instead of keeping the scroll of the page before. */
export function useScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
}
