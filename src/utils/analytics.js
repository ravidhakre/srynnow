export const GA4_MEASUREMENT_ID = 'G-PXVP97J19K';

function callGtag(...args) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag(...args);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(args);
  }
}

export function trackPageView({ pagePath, pageTitle }) {
  if (typeof window === 'undefined') return;
  const cleanPath = pagePath || window.location.pathname;
  const cleanLocation = `${window.location.origin}${cleanPath}`;

  callGtag('event', 'page_view', {
    send_to: GA4_MEASUREMENT_ID,
    page_path: cleanPath,
    page_title: pageTitle || document.title,
    page_location: cleanLocation,
  });
}

export function trackWhatsAppClick({ ctaLocation, ctaType, pagePath }) {
  callGtag('event', 'whatsapp_click', {
    send_to: GA4_MEASUREMENT_ID,
    cta_location: ctaLocation || 'page_content',
    cta_type: ctaType || 'whatsapp_cta',
    page_path: pagePath || (typeof window !== 'undefined' ? window.location.pathname : '/'),
  });
}

export function trackPhoneClick({ ctaLocation, pagePath }) {
  callGtag('event', 'phone_click', {
    send_to: GA4_MEASUREMENT_ID,
    cta_location: ctaLocation || 'page_content',
    page_path: pagePath || (typeof window !== 'undefined' ? window.location.pathname : '/'),
  });
}

export function trackEmailClick({ ctaLocation, pagePath }) {
  callGtag('event', 'email_click', {
    send_to: GA4_MEASUREMENT_ID,
    cta_location: ctaLocation || 'page_content',
    page_path: pagePath || (typeof window !== 'undefined' ? window.location.pathname : '/'),
  });
}

export function trackContactFormSubmit({ serviceCategory, pagePath }) {
  callGtag('event', 'contact_form_submit', {
    send_to: GA4_MEASUREMENT_ID,
    form_name: 'whatsapp_enquiry_form',
    service_category: serviceCategory || 'unspecified',
    page_path: pagePath || (typeof window !== 'undefined' ? window.location.pathname : '/'),
  });
}
