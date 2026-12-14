import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ROUTE_SEO } from '../data/seoMetadata';
import {
  trackPageView,
  trackWhatsAppClick,
  trackPhoneClick,
  trackEmailClick,
} from '../utils/analytics';

function detectCtaLocation(anchor) {
  if (anchor.closest('header')) return 'header';
  if (anchor.closest('footer')) return 'footer';
  if (anchor.closest('form')) return 'contact_form';
  if (anchor.classList.contains('fixed')) return 'floating_button';

  const section = anchor.closest('section[id]');
  if (section?.id) return `section_${section.id}`;

  return 'page_content';
}

function detectWhatsAppCtaType(anchor, locationKey) {
  if (locationKey === 'floating_button') return 'floating_whatsapp';
  if (locationKey === 'contact_form') return 'form_fallback_whatsapp';

  const label = (anchor.textContent || '').toLowerCase();
  if (label.includes('choose plan')) return 'pricing_choose_plan';
  if (label.includes('custom quote')) return 'service_custom_quote';
  if (label.includes('strategy desk')) return 'footer_strategy_desk';
  if (label.includes('ask on whatsapp')) return 'faq_whatsapp';
  return 'whatsapp_cta';
}

export default function AnalyticsTracker() {
  const location = useLocation();
  const lastTrackedRef = useRef('');

  // Track initial load and SPA route changes without duplicate page_view events
  useEffect(() => {
    const fullPath = `${location.pathname}${location.search}`;
    if (lastTrackedRef.current === fullPath) return;
    lastTrackedRef.current = fullPath;

    const presetTitle = ROUTE_SEO[location.pathname]?.title;
    trackPageView({
      pagePath: fullPath,
      pageTitle: presetTitle || document.title,
    });
  }, [location.pathname, location.search]);

  // Delegated privacy-safe click tracking for WhatsApp, phone, and email CTAs
  useEffect(() => {
    const handleDocumentClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest('a[href]');
      if (!anchor) return;

      const href = (anchor.getAttribute('href') || '').trim();
      const ctaLocation = detectCtaLocation(anchor);
      const pagePath = window.location.pathname;

      if (href.startsWith('https://wa.me/') || href.startsWith('https://api.whatsapp.com/')) {
        const ctaType = detectWhatsAppCtaType(anchor, ctaLocation);
        trackWhatsAppClick({ ctaLocation, ctaType, pagePath });
      } else if (href.startsWith('tel:')) {
        trackPhoneClick({ ctaLocation, pagePath });
      } else if (href.startsWith('mailto:')) {
        trackEmailClick({ ctaLocation, pagePath });
      }
    };

    document.addEventListener('click', handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleDocumentClick, { capture: true });
    };
  }, []);

  return null;
}
