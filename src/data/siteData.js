export const BRAND = {
  name: 'SRYN Media',
  legalName: 'SRYN MANAGEMENT PVT LTD',
  tagline: 'Digital Marketing & Business Growth Agency',
  addressLine1: '21/272/1/4-A Patel Nagar,',
  addressLine2: 'Agra, Uttar Pradesh - 282004, India',
  shortAddress: '21/272/1/4-A Patel Nagar, Agra 282004',
  fullAddress: '21/272/1/4-A Patel Nagar, Agra, Uttar Pradesh - 282004, India',
  phoneDisplay: '+91 7668569852',
  phoneHref: 'tel:+917668569852',
  whatsappNumber: '917668569852',
  email: 'srynmanagement@gmail.com',
  emailHref: 'mailto:srynmanagement@gmail.com',
  mapsUrl: 'https://maps.google.com/?q=21/272/1/4-A+Patel+Nagar+Agra+Uttar+Pradesh+282004+India',
  businessHours: 'Monday – Saturday · 10:00 AM – 7:00 PM IST',
  copyright: '© 2026 SRYN Media. All Rights Reserved.',
};

export function getWhatsAppUrl(message) {
  const defaultMsg =
    'Hello SRYN Media! I would like to discuss digital marketing services for my business.';
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message || defaultMsg)}`;
}

export const SERVICE_DROPDOWN_ITEMS = [
  {
    name: 'Social Media Management',
    slug: 'social-media-management',
    href: '/services/social-media-management',
    shortDesc: 'Posts, reels, stories, strategy & community management',
    icon: 'Share2',
  },
  {
    name: 'Paid Ads Management',
    slug: 'paid-ads-management',
    href: '/services/paid-ads-management',
    shortDesc: 'Meta Ads, Google Ads & lead generation campaigns',
    icon: 'Target',
  },
  {
    name: 'SEO Service',
    slug: 'seo-service',
    href: '/services/seo-service',
    shortDesc: 'On-page, technical & local search optimization',
    icon: 'Search',
  },
  {
    name: 'Website Development',
    slug: 'website-development',
    href: '/services/website-development',
    shortDesc: 'Business websites, landing pages & digital branding',
    icon: 'Globe',
  },
  {
    name: 'Business Setup with AI',
    slug: 'business-setup-with-ai',
    href: '/services/business-setup-with-ai',
    shortDesc: 'WhatsApp workflows, CRM setup & smart enquiry automation',
    icon: 'Cpu',
  },
];

export const HERO_SLIDES = [
  {
    id: 1,
    badge: 'Digital Marketing & Business Growth',
    headline: 'Grow Your Business Beyond Limits.',
    subheading:
      'Smart Digital Marketing Solutions That Help Your Brand Reach More Customers, Generate Enquiries and Build a Strong Online Presence.',
    primaryCta: { label: 'Explore Our Services', to: '/#services' },
    secondaryCta: { label: 'Get Free Consultation', to: '/contact?intent=free-consultation' },
    image: '/images/hero-digital-marketing.jpg',
    imageAlt: 'SRYN Media digital marketing team reviewing campaign analytics and strategy dashboards',
  },
  {
    id: 2,
    badge: 'Social Media Marketing',
    headline: 'Make Your Brand Impossible to Ignore.',
    subheading:
      'Creative Social Media Strategies, Engaging Content and Consistent Brand Communication to Help Your Business Stand Out.',
    primaryCta: { label: 'View Packages', to: '/#pricing' },
    secondaryCta: { label: 'Contact Us', to: '/contact' },
    image: '/images/hero-social-media.jpg',
    imageAlt: 'Creative marketing team producing social media content, photography, and reels',
  },
  {
    id: 3,
    badge: 'Performance Marketing & Lead Generation',
    headline: 'Turn Digital Attention Into Business Opportunities.',
    subheading:
      'Reach the Right Audience Through Strategic Advertising, Google Ads, Meta Ads and Conversion-Focused Campaigns.',
    primaryCta: { label: 'Our Services', to: '/#services' },
    secondaryCta: { label: 'Start Growing', to: '/contact?intent=start-project' },
    image: '/images/hero-performance-marketing.jpg',
    imageAlt: 'Performance marketing specialists analyzing advertising dashboards and conversion metrics',
  },
];

export const ALL_SERVICES = [
  {
    id: 'social-media-management',
    title: 'Social Media Management',
    description:
      'Consistent posts, reels, stories, captions, and profile management built to keep your brand active and memorable.',
    icon: 'Share2',
    image: '/images/service-social-media.jpg',
    href: '/services/social-media-management',
    category: 'Core Service',
  },
  {
    id: 'meta-ads-management',
    title: 'Meta Ads Management',
    description:
      'Targeted Facebook and Instagram advertising campaigns structured to reach your ideal local or national audience.',
    icon: 'Megaphone',
    image: '/images/service-paid-ads.jpg',
    href: '/services/paid-ads-management#meta-ads',
    category: 'Performance',
  },
  {
    id: 'google-ads-management',
    title: 'Google Ads Management',
    description:
      'Search and display advertising designed to capture active customer intent when people look for your services.',
    icon: 'BarChart3',
    image: '/images/service-paid-ads.jpg',
    href: '/services/paid-ads-management#google-ads',
    category: 'Performance',
  },
  {
    id: 'website-development',
    title: 'Website Development',
    description:
      'Fast, mobile-responsive business websites crafted to present your services clearly and encourage customer enquiries.',
    icon: 'Globe',
    image: '/images/service-web-dev.jpg',
    href: '/services/website-development',
    category: 'Web & Tech',
  },
  {
    id: 'landing-page-development',
    title: 'Landing Page Development',
    description:
      'Focused, conversion-oriented landing pages tailored for ad campaigns, product launches, and enquiry capture.',
    icon: 'LayoutTemplate',
    image: '/images/service-web-dev.jpg',
    href: '/services/website-development#landing-pages',
    category: 'Web & Tech',
  },
  {
    id: 'seo-service',
    title: 'Search Engine Optimization (SEO)',
    description:
      'Structured on-page, technical, and local SEO practices that strengthen your website visibility on Google search.',
    icon: 'Search',
    image: '/images/service-seo.jpg',
    href: '/services/seo-service',
    category: 'Organic Growth',
  },
  {
    id: 'lead-generation',
    title: 'Lead Generation',
    description:
      'Integrated campaign funnels combining targeted ads, clear messaging, and WhatsApp or form capture to drive enquiries.',
    icon: 'Target',
    image: '/images/service-paid-ads.jpg',
    href: '/services/paid-ads-management#lead-generation',
    category: 'Performance',
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    description:
      'Engaging copywriting, reel scripts, carousel narratives, and short-form video concepts tailored to your brand voice.',
    icon: 'Clapperboard',
    image: '/images/service-social-media.jpg',
    href: '/services/social-media-management#content-creation',
    category: 'Creative',
  },
  {
    id: 'creative-graphic-designing',
    title: 'Creative Graphic Designing',
    description:
      'Clean, scroll-stopping social creatives, promotional banners, and marketing visuals aligned with your visual identity.',
    icon: 'Palette',
    image: '/images/service-social-media.jpg',
    href: '/services/social-media-management#graphic-design',
    category: 'Creative',
  },
  {
    id: 'digital-branding',
    title: 'Digital Branding',
    description:
      'Cohesive visual systems, tone guidelines, and digital brand positioning that make your business instantly recognizable.',
    icon: 'Sparkles',
    image: '/images/service-web-dev.jpg',
    href: '/services/website-development#digital-branding',
    category: 'Brand Identity',
  },
  {
    id: 'business-setup-with-ai',
    title: 'Business Setup with AI',
    description:
      'Practical WhatsApp enquiry workflows, CRM organization, and smart digital tools to streamline daily customer responses.',
    icon: 'Cpu',
    image: '/images/service-ai-setup.jpg',
    href: '/services/business-setup-with-ai',
    category: 'Automation',
  },
];

export const PRICING_PACKAGES = [
  {
    id: 'starter',
    name: 'Starter',
    price: '₹3,000',
    billing: '/ Month',
    tagline: 'Essential social presence for small businesses getting started online.',
    badge: null,
    recommended: false,
    premium: false,
    features: [
      '8 Social Media Posts',
      '4 Stories',
      '2 Reels',
      'Facebook & Instagram Management',
      'Captions & Hashtags',
      'Monthly Content Calendar',
      'Profile Optimization',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '₹5,000',
    billing: '/ Month',
    tagline: 'Consistent monthly publishing and reporting for growing brands.',
    badge: null,
    recommended: false,
    premium: false,
    features: [
      '12 Social Media Posts',
      '8 Stories',
      '4 Reels',
      'Facebook & Instagram Management',
      'Content Planning',
      'Captions & Hashtags',
      'Basic Engagement Management',
      'Monthly Performance Report',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: '₹8,000',
    billing: '/ Month',
    tagline: 'Enhanced creative graphics, reel production, and active community care.',
    badge: null,
    recommended: false,
    premium: false,
    features: [
      '16 Social Media Posts',
      '12 Stories',
      '8 Reels',
      'Facebook & Instagram Management',
      'Creative Graphic Designing',
      'Professional Reel Creation',
      'Content Strategy',
      'Community Management',
      'Performance Analytics',
    ],
  },
  {
    id: 'business-premium',
    name: 'Business Premium',
    price: '₹15,000',
    billing: '/ Month',
    tagline: 'Multi-platform strategy across Facebook, Instagram & LinkedIn with regular reviews.',
    badge: 'Recommended',
    recommended: true,
    premium: false,
    features: [
      '20 Social Media Posts',
      '20 Stories',
      '12 Reels',
      'Facebook, Instagram & LinkedIn',
      'Premium Creative Designs',
      'Advanced Reel Content',
      'Social Media Strategy',
      'Community Management',
      'Competitor Analysis',
      'Monthly Performance Report',
      'Strategy Meeting',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '₹25,000',
    billing: '/ Month',
    tagline: 'Full-scale daily content output with dedicated account management & priority support.',
    badge: 'Premium Solution',
    recommended: false,
    premium: true,
    features: [
      '30 Social Media Posts',
      '30 Stories',
      '20 Reels',
      'Facebook, Instagram & LinkedIn',
      'Advanced Social Media Strategy',
      'Premium Creative Designs',
      'Professional Video Editing',
      'Community Management',
      'Competitor & Market Analysis',
      'Campaign Planning',
      'Detailed Growth Report',
      'Dedicated Account Manager',
      'Priority Support',
    ],
  },
];

export const CUSTOM_QUOTE_SERVICES = [
  {
    name: 'Meta Ads',
    description:
      'Custom Facebook & Instagram campaign setup, audience targeting, ad creatives, and ongoing optimization tailored to your budget.',
    icon: 'Megaphone',
    href: '/services/paid-ads-management#meta-ads',
  },
  {
    name: 'Google Ads',
    description:
      'Intent-driven Google Search, Display, and local campaign management structured around your target locations and services.',
    icon: 'BarChart3',
    href: '/services/paid-ads-management#google-ads',
  },
  {
    name: 'Website Development',
    description:
      'Custom-designed corporate websites, service portals, and responsive web platforms built for clarity, speed, and trust.',
    icon: 'Globe',
    href: '/services/website-development',
  },
  {
    name: 'SEO',
    description:
      'Technical audits, on-page optimization, keyword content planning, and Google Business Profile optimization.',
    icon: 'Search',
    href: '/services/seo-service',
  },
  {
    name: 'Lead Generation',
    description:
      'End-to-end enquiry systems combining ad campaigns, offer positioning, and direct WhatsApp or form capture.',
    icon: 'Target',
    href: '/services/paid-ads-management#lead-generation',
  },
  {
    name: 'Landing Pages',
    description:
      'Dedicated high-clarity campaign landing pages designed to convert ad traffic into qualified phone calls and messages.',
    icon: 'LayoutTemplate',
    href: '/services/website-development#landing-pages',
  },
  {
    name: 'Branding',
    description:
      'Logo refinement, brand color systems, typography guidelines, and cohesive visual assets for digital channels.',
    icon: 'Sparkles',
    href: '/services/website-development#digital-branding',
  },
  {
    name: 'Business Setup with AI',
    description:
      'Practical WhatsApp automation, enquiry routing, and CRM pipeline setup to help your team respond faster.',
    icon: 'Cpu',
    href: '/services/business-setup-with-ai',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Creative & Strategic Approach',
    description:
      'Every graphic, reel, and ad campaign starts with a clear understanding of your audience and business goals.',
    icon: 'Lightbulb',
  },
  {
    title: 'Affordable Marketing Packages',
    description:
      'Structured social media plans starting at ₹3,000/month along with transparent custom quotes for specialized services.',
    icon: 'Wallet',
  },
  {
    title: 'Professional Content Creation',
    description:
      'Clean visual design, thoughtful copywriting, and engaging short-form videos crafted to represent your brand well.',
    icon: 'PenTool',
  },
  {
    title: 'Business-Focused Marketing',
    description:
      'We focus on practical outcomes — brand visibility, profile credibility, and relevant customer enquiries.',
    icon: 'Briefcase',
  },
  {
    title: 'Transparent Communication',
    description:
      'Clear content calendars, regular progress updates, and honest reporting with zero hidden terms.',
    icon: 'MessageSquareCheck',
  },
  {
    title: 'Dedicated Support',
    description:
      'Responsive assistance via phone, email, and WhatsApp whenever you need adjustments or campaign updates.',
    icon: 'Headphones',
  },
  {
    title: 'Customized Solutions',
    description:
      'Flexible plans tailored to local businesses, growing brands, clinics, institutes, and retail stores.',
    icon: 'SlidersHorizontal',
  },
];

export const WORK_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understand Your Business',
    description:
      'We learn about your products, services, target audience, local market, and current digital footprint.',
    icon: 'Compass',
  },
  {
    step: '02',
    title: 'Create Your Marketing Strategy',
    description:
      'We outline channel priorities, content themes, campaign structure, and monthly deliverables aligned with your budget.',
    icon: 'FileSpreadsheet',
  },
  {
    step: '03',
    title: 'Develop Creative Content',
    description:
      'Our creative team designs graphics, scripts reels, writes captions, and prepares campaign assets for your review.',
    icon: 'Palette',
  },
  {
    step: '04',
    title: 'Execute Marketing Campaigns',
    description:
      'We publish consistently across chosen platforms, launch approved ads, and monitor audience interactions.',
    icon: 'Rocket',
  },
  {
    step: '05',
    title: 'Review & Optimize',
    description:
      'We evaluate performance insights, share clear monthly summaries, and refine upcoming content and targeting.',
    icon: 'TrendingUp',
  },
];

export const PORTFOLIO_CONCEPTS = [
  {
    id: 'restaurants',
    industry: 'Restaurants',
    title: 'Cafe & Dining Visual Grid Concept',
    format: 'Social Media & Reels Concept',
    description:
      'Appetizing menu photography, weekend offer stories, and short-form kitchen reels tailored for cafes and restaurants.',
    deliverables: ['Instagram Grid Design', 'Menu Promo Reels', 'Local Discovery Posts'],
    image: '/images/portfolio-restaurants.jpg',
    imageAlt: 'Sample creative concept for restaurant and cafe digital marketing',
  },
  {
    id: 'real-estate',
    industry: 'Real Estate',
    title: 'Residential Project Showcase Concept',
    format: 'Lead Campaign & Landing Page Concept',
    description:
      'Clean architectural highlights, site-visit enquiry landing pages, and location-focused ad creatives for property developers.',
    deliverables: ['Property Showcase Visuals', 'Site-Visit Lead Forms', 'Location Ad Copy'],
    image: '/images/portfolio-real-estate.jpg',
    imageAlt: 'Sample creative concept for real estate digital marketing',
  },
  {
    id: 'healthcare',
    industry: 'Healthcare',
    title: 'Clinic & Wellness Awareness Concept',
    format: 'Brand Trust & Local SEO Concept',
    description:
      'Informative patient education carousels, doctor introduction posts, and appointment enquiry flows for clinics.',
    deliverables: ['Educational Carousels', 'Appointment CTA Graphics', 'Local Search Profile'],
    image: '/images/portfolio-healthcare.jpg',
    imageAlt: 'Sample creative concept for healthcare and dental clinic marketing',
  },
  {
    id: 'education',
    industry: 'Education',
    title: 'Institute Admissions Campaign Concept',
    format: 'Admissions & Social Content Concept',
    description:
      'Course highlight graphics, counseling enquiry forms, and structured academic announcements for coaching institutes and schools.',
    deliverables: ['Course Info Cards', 'Admissions Campaigns', 'Student Guide Reels'],
    image: '/images/portfolio-education.jpg',
    imageAlt: 'Sample creative concept for education and coaching institute marketing',
  },
  {
    id: 'retail',
    industry: 'Retail',
    title: 'Retail & Boutique Catalog Concept',
    format: 'Product Display & Festive Campaign Concept',
    description:
      'Seasonal collection lookbooks, product highlight carousels, and store-visit promotions for retail showrooms and boutiques.',
    deliverables: ['Festive Campaign Creatives', 'Product Highlight Posts', 'Offer Stories'],
    image: '/images/portfolio-retail.jpg',
    imageAlt: 'Sample creative concept for retail store and boutique marketing',
  },
  {
    id: 'local-businesses',
    industry: 'Local Businesses',
    title: 'Local Service Brand Presence Concept',
    format: 'WhatsApp Enquiry & Local Visibility Concept',
    description:
      'Approachable service explainers, Google Business Profile optimization, and direct WhatsApp enquiry campaigns.',
    deliverables: ['Service Explainer Posts', 'WhatsApp Enquiry CTA', 'Local Visibility Setup'],
    image: '/images/portfolio-local-business.jpg',
    imageAlt: 'Sample creative concept for local business digital marketing',
  },
];

export const HOW_WE_WORK_PILLARS = [
  {
    title: 'Clear Scope Before We Begin',
    description:
      'Every engagement starts with written deliverables, realistic timelines, and transparent pricing — so you always know what is included.',
    icon: 'ClipboardCheck',
  },
  {
    title: 'Content Review & Approval',
    description:
      'We share planned calendars and creative assets for your feedback before publishing, ensuring every post aligns with your brand tone.',
    icon: 'CheckCircle2',
  },
  {
    title: 'Direct & Practical Communication',
    description:
      'Reach our team directly on WhatsApp, phone, or email for quick updates, seasonal promotions, and strategy discussions.',
    icon: 'MessageCircle',
  },
  {
    title: 'Honest, Data-Guided Refinement',
    description:
      'We review real audience engagement and enquiry feedback each month to continuously sharpen creative direction without making unrealistic promises.',
    icon: 'LineChart',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What services does SRYN Media provide?',
    answer:
      'SRYN Media (a unit of SRYN MANAGEMENT PVT LTD) provides Social Media Management, Meta Ads Management, Google Ads Management, Website Development, Landing Page Development, Search Engine Optimization (SEO), Lead Generation, Content Creation, Creative Graphic Designing, Digital Branding, and Business Setup with AI.',
  },
  {
    question: 'Which package is suitable for my business?',
    answer:
      'Our Starter (₹3,000/month) and Growth (₹5,000/month) plans are ideal for small businesses building a consistent Facebook and Instagram presence. Professional (₹8,000/month) suits active brands needing more reels and creative design, while Business Premium (₹15,000/month) and Enterprise (₹25,000/month) are built for businesses seeking multi-platform growth including LinkedIn, strategy meetings, and higher content volume.',
  },
  {
    question: 'Is advertising budget included in the package?',
    answer:
      'No. The listed Social Media Management package prices cover content creation, planning, design, and account management only. Advertising spend, where applicable, is paid separately by the client directly to the advertising platform.',
  },
  {
    question: 'Can I choose custom services?',
    answer:
      'Yes. In addition to our structured Social Media Management plans, we provide customized quotes for Meta Ads, Google Ads, Website Development, Landing Pages, SEO, Lead Generation, Digital Branding, and AI Business Setup based on your specific requirements.',
  },
  {
    question: 'Do you work with small businesses?',
    answer:
      'Yes, supporting small and medium businesses is at the core of what we do. Whether you run a local shop, restaurant, clinic, coaching institute, real estate venture, or retail store, we tailor our digital marketing solutions to match your stage and budget.',
  },
  {
    question: 'Can I contact SRYN Media through WhatsApp?',
    answer:
      'Yes! You can message us directly on WhatsApp at +91 7668569852 using any of the package buttons, the floating WhatsApp icon, or our website contact form, which formats your enquiry automatically.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Simply choose a package, send us a WhatsApp message, call +91 7668569852, or submit our Contact form. We will schedule a free consultation to understand your business goals, recommend the right plan, and share a clear onboarding roadmap.',
  },
  {
    question: 'Do you provide website development?',
    answer:
      'Yes. We design and build modern, mobile-responsive business websites and conversion-focused landing pages tailored for fast loading, clean user experience, and easy WhatsApp or form enquiries. Contact us for a custom quote based on your page requirements.',
  },
];

export const CORE_SERVICE_PAGES = {
  'social-media-management': {
    slug: 'social-media-management',
    badge: 'Service 01 · Social Media & Creative',
    title: 'Social Media Management',
    headline: 'Build a Consistent, Memorable Presence Across Social Platforms.',
    subheading:
      'From monthly content calendars and creative graphics to short-form reels and community management, SRYN Media helps your brand stay visible and professional online.',
    image: '/images/service-social-media.jpg',
    imageAlt: 'SRYN Media social media management workspace with camera, smartphone grid, and content planner',
    showPricing: true,
    overview:
      'Your social media profile is often the first place potential customers evaluate your business. We combine structured planning, clean graphic design, engaging short-form videos, and consistent publishing so your brand communicates clearly across Facebook, Instagram, and LinkedIn.',
    subServices: [
      {
        id: 'content-creation',
        title: 'Content Creation & Reel Scripting',
        description:
          'Thoughtfully planned post concepts, engaging captions, relevant hashtag sets, and short-form reel narratives tailored to your industry.',
        points: [
          'Monthly content calendar aligned with your offers and seasonal dates',
          'Short-form reel concepts and professional editing',
          'Brand-consistent captions, hooks, and call-to-actions',
        ],
      },
      {
        id: 'graphic-design',
        title: 'Creative Graphic Designing',
        description:
          'Clean, modern visual designs crafted to keep your feed cohesive, readable, and instantly recognizable.',
        points: [
          'Custom social media posts, carousels, and story creatives',
          'Consistent brand typography, colors, and layout hierarchy',
          'Promotional banners and festive creatives',
        ],
      },
      {
        id: 'community-management',
        title: 'Profile Optimization & Community Care',
        description:
          'Well-structured bios, highlights, and regular audience interaction that turn profile visits into meaningful conversations.',
        points: [
          'Bio, CTA links, and highlight cover optimization',
          'Comment and basic DM engagement management',
          'Monthly performance summaries and strategy refinement',
        ],
      },
    ],
    workflow: [
      { title: 'Brand & Profile Review', desc: 'Audit your existing pages, visual identity, and target audience.' },
      { title: 'Monthly Content Calendar', desc: 'Map out post themes, stories, and reel ideas for your approval.' },
      { title: 'Design & Reel Production', desc: 'Create polished graphics, write captions, and edit video reels.' },
      { title: 'Publishing & Reporting', desc: 'Post on schedule, engage with your community, and share clear insights.' },
    ],
  },
  'paid-ads-management': {
    slug: 'paid-ads-management',
    badge: 'Service 02 · Performance Advertising',
    title: 'Paid Ads Management',
    headline: 'Strategic Meta Ads & Google Ads Focused on Real Business Enquiries.',
    subheading:
      'Reach potential customers actively searching or scrolling with structured advertising campaigns across Facebook, Instagram, and Google.',
    image: '/images/service-paid-ads.jpg',
    imageAlt: 'Performance marketing analyst reviewing advertising campaign analytics dashboard',
    showPricing: false,
    adSpendNotice:
      'Advertising spend is paid directly by the client to Meta or Google. Management fees are quoted transparently based on campaign scope.',
    overview:
      'Paid advertising helps businesses get in front of the right audience quickly when paired with clear messaging and disciplined targeting. We structure Meta Ads, Google Ads, and Lead Generation campaigns around your location, service focus, and budget—without making unrealistic promises of guaranteed sales.',
    subServices: [
      {
        id: 'meta-ads',
        title: 'Meta Ads Management (Facebook & Instagram)',
        description:
          'Reach local and regional audiences with visual ad creatives designed to generate awareness, messages, and enquiry forms.',
        points: [
          'Campaign structure for awareness, WhatsApp messages, and lead forms',
          'Audience research, geographic targeting, and retargeting setup',
          'Ad copywriting, visual creative testing, and ongoing optimization',
        ],
      },
      {
        id: 'google-ads',
        title: 'Google Ads Management',
        description:
          'Capture high-intent search queries when potential customers actively look for your products or services on Google.',
        points: [
          'Keyword research and negative keyword filtering to reduce wasted spend',
          'Search, call-focused, and display campaign configuration',
          'Ad extensions, location targeting, and landing page alignment',
        ],
      },
      {
        id: 'lead-generation',
        title: 'Lead Generation Funnels',
        description:
          'Connect targeted ads with crisp landing pages or WhatsApp click-to-chat flows so interested prospects can enquire effortlessly.',
        points: [
          'Instant lead forms, WhatsApp enquiry campaigns, and call ads',
          'Clear offer messaging tailored to customer questions',
          'Regular campaign reporting so you understand spend and enquiry flow',
        ],
      },
    ],
    workflow: [
      { title: 'Audience & Offer Discovery', desc: 'Define target locations, customer profile, and core business offer.' },
      { title: 'Account & Tracking Setup', desc: 'Configure ad accounts, conversion events, and enquiry forms cleanly.' },
      { title: 'Creative & Campaign Launch', desc: 'Publish structured ad sets with crisp visuals and clear copy.' },
      { title: 'Monitoring & Optimization', desc: 'Track performance, refine targeting, and share transparent updates.' },
    ],
  },
  'seo-service': {
    slug: 'seo-service',
    badge: 'Service 03 · Organic Visibility',
    title: 'Search Engine Optimization (SEO)',
    headline: 'Strengthen Your Organic Search Presence on Google.',
    subheading:
      'Structured technical, on-page, and local SEO practices designed to help customers discover your business organically over time.',
    image: '/images/service-seo.jpg',
    imageAlt: 'SEO strategy workstation with search visibility analytics on laptop',
    showPricing: false,
    overview:
      'Search Engine Optimization builds sustainable visibility for your website and local business listing. Rather than shortcuts, SRYN Media focuses on clean website architecture, helpful keyword-aligned content, and local Google Business Profile optimization.',
    subServices: [
      {
        id: 'technical-seo',
        title: 'Technical & Site Health SEO',
        description:
          'Ensure search engines can crawl, index, and understand your website smoothly across desktop and mobile devices.',
        points: [
          'Page speed, mobile usability, and core technical health checks',
          'Clean URL structures, sitemap.xml, robots.txt, and canonical setup',
          'Structured data (JSON-LD) for local business visibility',
        ],
      },
      {
        id: 'on-page-seo',
        title: 'On-Page & Content Optimization',
        description:
          'Align your service pages and headings with the real phrases your customers search for.',
        points: [
          'Practical keyword research for local and industry terms',
          'Optimized page titles, meta descriptions, headings, and image alt text',
          'Internal linking structure and clear service page content',
        ],
      },
      {
        id: 'local-seo',
        title: 'Local SEO & Google Business Profile',
        description:
          'Help nearby customers find your address, phone number, services, and updates on Google Search and Maps.',
        points: [
          'Google Business Profile setup, category alignment, and optimization',
          'Consistent NAP (Name, Address, Phone) details across digital touchpoints',
          'Local service area content recommendations',
        ],
      },
    ],
    workflow: [
      { title: 'Website & Search Audit', desc: 'Review current indexing, technical issues, and keyword gaps.' },
      { title: 'On-Page Implementation', desc: 'Refine titles, metadata, headings, and page structure.' },
      { title: 'Local & Content Optimization', desc: 'Strengthen local business profiles and relevant service content.' },
      { title: 'Ongoing Monitoring', desc: 'Track search visibility trends and refine priorities monthly.' },
    ],
  },
  'website-development': {
    slug: 'website-development',
    badge: 'Service 04 · Web & Brand Experience',
    title: 'Website Development',
    headline: 'Modern, Fast & Mobile-Responsive Websites Built for Credibility.',
    subheading:
      'We design and develop clean corporate websites, focused landing pages, and digital brand identities that help businesses earn trust online.',
    image: '/images/service-web-dev.jpg',
    imageAlt: 'Clean corporate website design displayed on desktop monitor and mobile phone',
    showPricing: false,
    overview:
      'Your website is your digital headquarters. SRYN Media builds clean, responsive websites and campaign landing pages engineered for fast loading, intuitive navigation, SEO readiness, and direct enquiry channels like WhatsApp and click-to-call.',
    subServices: [
      {
        id: 'business-websites',
        title: 'Corporate & Business Websites',
        description:
          'Multi-page websites that clearly communicate your services, company background, and contact options.',
        points: [
          'Responsive layouts tested across mobile, tablet, and desktop screens',
          'Modern React and Tailwind CSS architecture for clean performance',
          'SEO-friendly structure, fast loading images, and clear navigation',
        ],
      },
      {
        id: 'landing-pages',
        title: 'Landing Page Development',
        description:
          'Dedicated campaign pages built to pair with Meta Ads or Google Ads and guide visitors toward a single clear action.',
        points: [
          'Focused messaging hierarchy with clear value propositions',
          'WhatsApp, click-to-call, and enquiry form integrations',
          'Clean visual styling that builds immediate visitor confidence',
        ],
      },
      {
        id: 'digital-branding',
        title: 'Digital Branding & Visual Systems',
        description:
          'Create a cohesive, trustworthy brand look across your website, social profiles, and digital collateral.',
        points: [
          'Color palettes, typography pairing, and visual layout guidelines',
          'Consistent brand presentation across web and social media',
          'Clean digital assets ready for marketing campaigns',
        ],
      },
    ],
    workflow: [
      { title: 'Requirement & Sitemap Plan', desc: 'Define pages, content sections, and core user actions.' },
      { title: 'UI Design & Brand Alignment', desc: 'Craft clean layouts matching your brand colors and typography.' },
      { title: 'Responsive Development', desc: 'Build fast, accessible, mobile-first pages with clean code.' },
      { title: 'Testing & Deployment Ready', desc: 'Verify mobile layouts, links, SEO metadata, and launch readiness.' },
    ],
  },
  'business-setup-with-ai': {
    slug: 'business-setup-with-ai',
    badge: 'Service 05 · Smart Digital Systems',
    title: 'Business Setup with AI',
    headline: 'Streamline Customer Enquiries & Daily Workflows With Practical AI Tools.',
    subheading:
      'Set up structured WhatsApp enquiry routing, organized lead tracking, and modern digital workflows so your team responds promptly and stays organized.',
    image: '/images/service-ai-setup.jpg',
    imageAlt: 'Modern executive desk showing AI workflow automation and messaging dashboards',
    showPricing: false,
    overview:
      'Many growing businesses lose valuable enquiries simply because messages are scattered across phones, spreadsheets, and social inboxes. SRYN Media helps you implement practical, easy-to-manage AI-assisted workflows, WhatsApp Business automation, and CRM organization tailored to your daily operations.',
    subServices: [
      {
        id: 'whatsapp-workflows',
        title: 'WhatsApp Business & Enquiry Routing',
        description:
          'Organize incoming customer messages with structured greeting flows, quick-reply templates, and clear enquiry categorization.',
        points: [
          'Structured WhatsApp Business greeting and FAQ response setup',
          'Website-to-WhatsApp pre-filled enquiry forms and routing',
          'Organized follow-up templates for sales and support teams',
        ],
      },
      {
        id: 'crm-organization',
        title: 'Lead Tracking & CRM Setup',
        description:
          'Keep every prospect organized in one clear pipeline instead of scattered notes and missed messages.',
        points: [
          'Simple CRM or structured lead tracker setup matched to your team size',
          'Stage-based tracking from new enquiry to proposal and onboarding',
          'Calendar booking link integration for effortless consultation scheduling',
        ],
      },
      {
        id: 'ai-productivity',
        title: 'AI-Assisted Business Productivity',
        description:
          'Practical implementation of modern AI tools to support content drafts, customer communication, and internal documentation.',
        points: [
          'Customized workflow playbooks tailored to your team needs',
          'Integration planning with tools like Google Workspace, WhatsApp, and CRMs',
          'Hands-on walkthrough so your team can operate confidently',
        ],
      },
    ],
    workflow: [
      { title: 'Process Mapping', desc: 'Review how enquiries currently arrive and where bottlenecks happen.' },
      { title: 'Tool & Workflow Design', desc: 'Select practical tools suited to your budget and team comfort.' },
      { title: 'Setup & Integration', desc: 'Configure WhatsApp flows, forms, tracking sheets, or CRM stages.' },
      { title: 'Team Walkthrough', desc: 'Test end-to-end flows and train your team on day-to-day usage.' },
    ],
  },
};

export const INTERESTED_SERVICE_OPTIONS = [
  'Social Media Management - Starter (₹3,000/mo)',
  'Social Media Management - Growth (₹5,000/mo)',
  'Social Media Management - Professional (₹8,000/mo)',
  'Social Media Management - Business Premium (₹15,000/mo)',
  'Social Media Management - Enterprise (₹25,000/mo)',
  'Meta Ads Management',
  'Google Ads Management',
  'Website Development',
  'Landing Page Development',
  'Search Engine Optimization (SEO)',
  'Lead Generation',
  'Content Creation & Graphic Designing',
  'Digital Branding',
  'Business Setup with AI',
  'Free Digital Marketing Consultation',
];
