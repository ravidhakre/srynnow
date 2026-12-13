import { useEffect } from 'react';

const SITE_ORIGIN_PLACEHOLDER = 'https://srynmedia.com';

export function usePageMeta({ title, description, path = '/' }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    const updateMeta = (selector, attr, value) => {
      if (!value) return;
      let tag = document.querySelector(selector);
      if (tag) {
        tag.setAttribute(attr, value);
      }
    };

    updateMeta('meta[name="description"]', 'content', description);
    updateMeta('meta[property="og:title"]', 'content', title);
    updateMeta('meta[property="og:description"]', 'content', description);
    updateMeta('meta[property="og:url"]', 'content', `${SITE_ORIGIN_PLACEHOLDER}${path}`);
    updateMeta('meta[name="twitter:title"]', 'content', title);
    updateMeta('meta[name="twitter:description"]', 'content', description);
    updateMeta('link[rel="canonical"]', 'href', `${SITE_ORIGIN_PLACEHOLDER}${path}`);
  }, [title, description, path]);
}
