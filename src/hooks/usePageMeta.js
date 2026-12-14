import { useEffect } from 'react';
import { SITE_ORIGIN, ROUTE_SEO, buildRouteStructuredData } from '../data/seoMetadata';

export { SITE_ORIGIN };

export function usePageMeta({
  routeKey = null,
  title,
  description,
  path = '/',
  image = '/images/hero-digital-marketing.jpg',
  noindex = false,
  structuredData = null,
}) {
  useEffect(() => {
    const preset = routeKey ? ROUTE_SEO[routeKey] : null;
    const resolvedTitle = title || preset?.title || 'SRYN Media | Digital Marketing & IT Services';
    const resolvedDesc = description || preset?.description || '';
    const resolvedPath = preset?.path || path || '/';
    const resolvedImage = image || preset?.image || '/images/hero-digital-marketing.jpg';

    document.title = resolvedTitle;

    const updateOrCreateMeta = (attrName, attrValue, content) => {
      if (!content) return;
      const existing = document.querySelectorAll(`meta[${attrName}="${attrValue}"]`);
      if (existing.length > 1) {
        for (let i = 1; i < existing.length; i += 1) {
          existing[i].remove();
        }
      }
      let tag = existing[0];
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    const normalizedPath = resolvedPath === '/' ? '/' : resolvedPath;
    const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;
    const absoluteImage = resolvedImage.startsWith('http')
      ? resolvedImage
      : `${SITE_ORIGIN}${resolvedImage}`;

    updateOrCreateMeta('name', 'description', resolvedDesc);
    updateOrCreateMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    updateOrCreateMeta('property', 'og:type', preset?.ogType || 'website');
    updateOrCreateMeta('property', 'og:title', resolvedTitle);
    updateOrCreateMeta('property', 'og:description', resolvedDesc);
    updateOrCreateMeta('property', 'og:url', canonicalUrl);
    updateOrCreateMeta('property', 'og:image', absoluteImage);
    updateOrCreateMeta('name', 'twitter:card', 'summary_large_image');
    updateOrCreateMeta('name', 'twitter:title', resolvedTitle);
    updateOrCreateMeta('name', 'twitter:description', resolvedDesc);
    updateOrCreateMeta('name', 'twitter:image', absoluteImage);

    // Guarantee at most one canonical link tag
    const canonicalTags = document.querySelectorAll('link[rel="canonical"]');
    if (noindex) {
      canonicalTags.forEach((tag) => tag.remove());
    } else {
      for (let i = 1; i < canonicalTags.length; i += 1) {
        canonicalTags[i].remove();
      }
      let canonicalTag = canonicalTags[0];
      if (!canonicalTag) {
        canonicalTag = document.createElement('link');
        canonicalTag.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalTag);
      }
      canonicalTag.setAttribute('href', canonicalUrl);
    }

    const existingRouteSchema = document.getElementById('route-structured-data');
    if (noindex) {
      if (existingRouteSchema) existingRouteSchema.remove();
      return undefined;
    }

    const payload =
      structuredData ||
      buildRouteStructuredData(
        preset || {
          path: normalizedPath,
          title: resolvedTitle,
          description: resolvedDesc,
          breadcrumbName: resolvedTitle,
        }
      );

    if (payload) {
      let script = existingRouteSchema;
      if (!script) {
        script = document.createElement('script');
        script.id = 'route-structured-data';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(payload);
    }

    return undefined;
  }, [routeKey, title, description, path, image, noindex, structuredData]);
}
