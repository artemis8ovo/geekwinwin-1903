import { useEffect, useState } from 'react';

// Very small hash router: #/, #/success?id=...

export type Route =
  | { name: 'home' }
  | { name: 'success'; id: string };

function parseRoute(): Route {
  const hash = (typeof window !== 'undefined' ? window.location.hash : '') || '#/';
  if (hash.startsWith('#/success')) {
    const queryIdx = hash.indexOf('?');
    const qs = queryIdx >= 0 ? hash.slice(queryIdx + 1) : '';
    const params = new URLSearchParams(qs);
    return { name: 'success', id: params.get('id') || '' };
  }
  return { name: 'home' };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseRoute());

  useEffect(() => {
    const onHash = () => setRoute(parseRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return route;
}

export function navigateHome(): void {
  window.location.hash = '#/';
  // Scroll to top after navigation tick
  setTimeout(() => window.scrollTo({ top: 0, behavior: 'auto' }), 0);
}

export function navigateSuccess(id: string): void {
  window.location.hash = `#/success?id=${encodeURIComponent(id)}`;
  setTimeout(() => {
    const el = document.getElementById('success-anchor');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'auto' });
  }, 50);
}

export function navigateAnchor(anchorId: string): void {
  if (window.location.hash !== '#/' && window.location.hash !== '') {
    window.location.hash = '#/';
    // Wait for hash change before scrolling
    setTimeout(() => {
      const el = document.getElementById(anchorId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
    return;
  }
  const el = document.getElementById(anchorId);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}
