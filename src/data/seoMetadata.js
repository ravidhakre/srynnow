export const SITE_ORIGIN = 'https://www.sryn.online';

export const ROUTE_SEO = {
  '/': {
    path: '/',
    title: 'SRYN Media | Digital Marketing & IT Services',
    description:
      'Grow your business with SRYN Media, a digital marketing and IT services brand of SRYN Management Pvt. Ltd. Explore social media management, paid ads, SEO and website development.',
    image: '/images/hero-digital-marketing.jpg',
    ogType: 'website',
    breadcrumbName: 'Home',
  },
  '/about': {
    path: '/about',
    title: 'About SRYN Media | Digital Marketing & IT Solutions',
    description:
      'Discover SRYN Media, a brand of SRYN Management Pvt. Ltd., delivering digital marketing and IT solutions for businesses.',
    image: '/images/about-agency-team.jpg',
    ogType: 'website',
    breadcrumbName: 'About SRYN Media',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact SRYN Media | Digital Marketing & IT Services',
    description:
      'Get in touch with SRYN Media for social media management, paid advertising, SEO, website development and IT services.',
    image: '/images/hero-digital-marketing.jpg',
    ogType: 'website',
    breadcrumbName: 'Contact',
  },
  '/services/social-media-management': {
    path: '/services/social-media-management',
    title: 'Social Media Management Services | SRYN Media',
    description:
      'Build your online presence with social media management, content planning, creative posts and audience engagement services.',
    image: '/images/service-social-media.jpg',
    ogType: 'website',
    breadcrumbName: 'Social Media Management',
    serviceName: 'Social Media Management Services',
  },
  '/services/paid-ads-management': {
    path: '/services/paid-ads-management',
    title: 'Google Ads & Meta Ads Management | SRYN Media',
    description:
      'Reach potential customers with professionally managed Google Ads and Meta advertising campaigns.',
    image: '/images/service-paid-ads.jpg',
    ogType: 'website',
    breadcrumbName: 'Paid Ads Management',
    serviceName: 'Google Ads & Meta Ads Management',
  },
  '/services/seo-service': {
    path: '/services/seo-service',
    title: 'SEO Services | SRYN Media',
    description:
      "Improve your website's search visibility with technical SEO, on-page optimization and content optimization services.",
    image: '/images/service-seo.jpg',
    ogType: 'website',
    breadcrumbName: 'SEO Services',
    serviceName: 'Search Engine Optimization (SEO) Services',
  },
  '/services/website-development': {
    path: '/services/website-development',
    title: 'Website Development Services | SRYN Media',
    description:
      'Get a professional, responsive website designed to establish your online presence and support business growth.',
    image: '/images/service-web-dev.jpg',
    ogType: 'website',
    breadcrumbName: 'Website Development',
    serviceName: 'Website Development Services',
  },
  '/services/business-setup-with-ai': {
    path: '/services/business-setup-with-ai',
    title: 'AI Business Setup Services | SRYN Media',
    description:
      'Explore AI-related business setup solutions and digital tools offered by SRYN Media.',
    image: '/images/service-ai-setup.jpg',
    ogType: 'website',
    breadcrumbName: 'Business Setup with AI',
    serviceName: 'AI Business Setup Services',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy | SRYN Media',
    description:
      'Read the Privacy Policy for SRYN Media, a digital marketing and IT services brand operated under SRYN Management Pvt. Ltd.',
    image: '/images/hero-digital-marketing.jpg',
    ogType: 'website',
    breadcrumbName: 'Privacy Policy',
  },
  '/terms': {
    path: '/terms',
    title: 'Terms & Conditions | SRYN Media',
    description:
      'Review the Terms and Conditions for digital marketing, website development, and IT services offered by SRYN Media under SRYN Management Pvt. Ltd.',
    image: '/images/hero-digital-marketing.jpg',
    ogType: 'website',
    breadcrumbName: 'Terms & Conditions',
  },
};

export function buildRouteStructuredData(routeConfig) {
  if (!routeConfig) return null;
  const canonicalUrl = `${SITE_ORIGIN}${routeConfig.path === '/' ? '/' : routeConfig.path}`;
  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: routeConfig.title,
      description: routeConfig.description,
      inLanguage: 'en-IN',
      isPartOf: {
        '@id': `${SITE_ORIGIN}/#website`,
      },
      about: {
        '@id': `${SITE_ORIGIN}/#brand`,
      },
      publisher: {
        '@id': `${SITE_ORIGIN}/#organization`,
      },
    },
  ];

  if (routeConfig.path !== '/') {
    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_ORIGIN}/`,
      },
    ];

    if (routeConfig.path.startsWith('/services/')) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: `${SITE_ORIGIN}/#services`,
      });
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: routeConfig.breadcrumbName,
        item: canonicalUrl,
      });
    } else {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: routeConfig.breadcrumbName,
        item: canonicalUrl,
      });
    }

    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    });
  }

  if (routeConfig.serviceName) {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: routeConfig.serviceName,
      description: routeConfig.description,
      url: canonicalUrl,
      provider: {
        '@id': `${SITE_ORIGIN}/#organization`,
      },
      brand: {
        '@id': `${SITE_ORIGIN}/#brand`,
      },
      areaServed: [
        { '@type': 'City', name: 'Agra' },
        { '@type': 'State', name: 'Uttar Pradesh' },
        { '@type': 'Country', name: 'India' },
      ],
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
