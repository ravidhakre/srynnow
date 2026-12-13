import { useEffect } from 'react';

export const SITE_ORIGIN = 'https://www.sryn.online';

export function usePageMeta({
  title,
  description,
  path = '/',
  image = '/images/hero-digital-marketing.jpg',
  noindex = false,
  structuredData = null,
}) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    const updateOrCreateMeta = (attrName, attrValue, content) => {
      if (!content) return;
      let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    const normalizedPath = path === '/' ? '/' : path;
    const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;
    const absoluteImage = image.startsWith('http') ? image : `${SITE_ORIGIN}${image}`;

    updateOrCreateMeta('name', 'description', description);
    updateOrCreateMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    updateOrCreateMeta('property', 'og:title', title);
    updateOrCreateMeta('property', 'og:description', description);
    updateOrCreateMeta('property', 'og:url', canonicalUrl);
    updateOrCreateMeta('property', 'og:image', absoluteImage);
    updateOrCreateMeta('name', 'twitter:title', title);
    updateOrCreateMeta('name', 'twitter:description', description);
    updateOrCreateMeta('name', 'twitter:image', absoluteImage);

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (noindex) {
      if (canonicalTag) canonicalTag.remove();
    } else {
      if (!canonicalTag) {
        canonicalTag = document.createElement('link');
        canonicalTag.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalTag);
      }
      canonicalTag.setAttribute('href', canonicalUrl);
    }

    const existingRouteSchema = document.getElementById('route-structured-data');
    if (existingRouteSchema) {
      existingRouteSchema.remove();
    }

    if (!noindex) {
      const webPageNode = {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description: description || undefined,
        inLanguage: 'en-IN',
        isPartOf: {
          '@id': `${SITE_ORIGIN}/#website`,
        },
        about: {
          '@id': `${SITE_ORIGIN}/#organization`,
        },
      };

      const graphNodes = [webPageNode];

      if (structuredData) {
        if (Array.isArray(structuredData['@graph'])) {
          graphNodes.push(...structuredData['@graph']);
        } else {
          const { '@context': _ctx, ...rest } = structuredData;
          graphNodes.push(rest);
        }
      }

      const payload = {
        '@context': 'https://schema.org',
        '@graph': graphNodes,
      };

      const script = document.createElement('script');
      script.id = 'route-structured-data';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(payload);
      document.head.appendChild(script);
    }

    return () => {
      const cleanupTag = document.getElementById('route-structured-data');
      if (cleanupTag) {
        cleanupTag.remove();
      }
    };
  }, [title, description, path, image, noindex, structuredData]);
}
