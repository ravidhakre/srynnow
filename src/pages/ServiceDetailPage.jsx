import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Info,
  ChevronRight,
} from 'lucide-react';
import PricingSection from '../components/PricingSection';
import FaqAccordion from '../components/FaqAccordion';
import { usePageMeta, SITE_ORIGIN } from '../hooks/usePageMeta';
import {
  BRAND,
  CORE_SERVICE_PAGES,
  SERVICE_DROPDOWN_ITEMS,
  getWhatsAppUrl,
} from '../data/siteData';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = CORE_SERVICE_PAGES[slug];

  const seoMetaBySlug = {
    'social-media-management': {
      title: 'Social Media Management Services in Agra & India | SRYN Media',
      description:
        'Social media management packages starting at ₹3,000/month by SRYN Media in Agra. Posts, reels, stories, creative design, and Facebook, Instagram & LinkedIn management.',
    },
    'paid-ads-management': {
      title: 'Meta Ads, Google Ads & Lead Generation Services | SRYN Media Agra',
      description:
        'Strategic Meta Ads management, Google Ads management, and lead generation services in Agra and across India by SRYN Media. Advertising spend is separate from management fees.',
    },
    'seo-service': {
      title: 'SEO Services in Agra, India | Search Engine Optimization | SRYN Media',
      description:
        'Technical SEO, on-page optimization, and local SEO services in Agra and across India by SRYN Media (SRYN MANAGEMENT PVT LTD).',
    },
    'website-development': {
      title: 'Website Development & Landing Pages in Agra, India | SRYN Media',
      description:
        'Responsive corporate website development in Agra, conversion-focused landing pages, and digital branding services across India by SRYN Media.',
    },
    'business-setup-with-ai': {
      title: 'Business Setup with AI & WhatsApp Workflows | SRYN Media India',
      description:
        'Organize customer enquiries with practical WhatsApp Business workflows, CRM setup, and AI-assisted business tools by SRYN Media in Agra, India.',
    },
  };

  const currentSeo = service ? seoMetaBySlug[service.slug] : null;

  usePageMeta({
    title: currentSeo ? currentSeo.title : 'Services | SRYN Media',
    description: currentSeo
      ? currentSeo.description
      : 'Explore digital marketing services by SRYN Media in Agra, India.',
    path: service ? `/services/${service.slug}` : '/#services',
    image: service ? service.image : '/images/hero-digital-marketing.jpg',
    structuredData: service
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_ORIGIN}/#services` },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: service.title,
                  item: `${SITE_ORIGIN}/services/${service.slug}`,
                },
              ],
            },
            {
              '@type': 'Service',
              name: service.title,
              description: currentSeo?.description || service.subheading,
              url: `${SITE_ORIGIN}/services/${service.slug}`,
              provider: {
                '@id': `${SITE_ORIGIN}/#organization`,
              },
              areaServed: ['Agra', 'Uttar Pradesh', 'India'],
            },
          ],
        }
      : null,
  });

  if (!service) {
    return <Navigate to="/#services" replace />;
  }

  const otherServices = SERVICE_DROPDOWN_ITEMS.filter((item) => item.slug !== service.slug);
  const customQuoteHref = getWhatsAppUrl(
    `Hello SRYN Media! I would like to request a custom quote for ${service.title} for my business.`
  );

  return (
    <div className="bg-white">
      {/* Breadcrumb & Service Hero */}
      <section className="border-b border-slate-100 bg-brand-lightBlue/45 py-14 sm:py-20">
        <div className="container-agency">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs font-semibold text-brand-muted">
            <Link to="/" className="hover:text-brand-navy">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/#services" className="hover:text-brand-navy">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-brand-orange">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="section-badge">{service.badge}</span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight text-brand-navy sm:text-5xl">
                {service.headline}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-brand-muted sm:text-lg">
                {service.subheading}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                {service.showPricing ? (
                  <a href="#pricing" className="btn-primary">
                    View Monthly Packages
                    <ArrowRight className="h-4 w-4" />
                  </a>
                ) : (
                  <a
                    href={customQuoteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Get a Custom Quote
                  </a>
                )}
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="btn-secondary"
                >
                  Request Free Consultation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2.5 shadow-card">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  width={1000}
                  height={562}
                  decoding="async"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Sub-Service Capabilities */}
      <section className="section-padding bg-white">
        <div className="container-agency">
          <div className="max-w-3xl">
            <span className="section-badge-orange">What&apos;s Included</span>
            <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl">
              How We Deliver {service.title}
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-brand-muted">{service.overview}</p>
          </div>

          {service.adSpendNotice && (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-brand-blue/20 bg-brand-lightBlue/50 p-4 text-sm text-brand-navy">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
              <div>
                <p className="font-bold">Advertising spend is separate from agency management fees.</p>
                <p className="mt-0.5 text-brand-muted">{service.adSpendNotice}</p>
              </div>
            </div>
          )}

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {service.subServices.map((sub) => (
              <article
                key={sub.id}
                id={sub.id}
                className="card-surface flex h-full flex-col p-6 sm:p-7"
              >
                <h3 className="text-xl font-bold text-brand-navy">{sub.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">{sub.description}</p>
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-100 pt-4">
                  {sub.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-brand-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service-Specific Workflow */}
      <section className="section-padding bg-brand-lightBlue/35 border-y border-slate-100">
        <div className="container-agency">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-badge">Execution Workflow</span>
            <h2 className="mt-3 text-3xl font-extrabold text-brand-navy">
              Our Step-by-Step Approach
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.workflow.map((step, idx) => (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-navy text-xs font-extrabold text-white">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 text-base font-bold text-brand-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Approved Pricing for Social Media Management OR Custom Quote Banner */}
      {service.showPricing ? (
        <PricingSection compactHeading />
      ) : (
        <section className="section-padding bg-white">
          <div className="container-agency">
            <div className="rounded-3xl border border-brand-orange/25 bg-brand-lightOrange/45 p-7 sm:p-10">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="section-badge-orange">Custom Quote</span>
                  <h2 className="mt-3 text-2xl font-extrabold text-brand-navy sm:text-3xl">
                    Get a Tailored Proposal for {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted sm:text-base">
                    Pricing for {service.title} depends on your business goals, scope, and timeline.
                    Message us on WhatsApp or book a free consultation for a clear, transparent quote.
                  </p>
                </div>
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                  <a
                    href={customQuoteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Get a Custom Quote
                  </a>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="btn-secondary whitespace-nowrap"
                  >
                    Contact Form
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Service-Specific FAQs (Crawlable AEO Q&A) */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="section-padding bg-brand-lightBlue/35 border-t border-slate-100">
          <div className="container-agency max-w-4xl">
            <div className="text-center">
              <span className="section-badge">Common Questions</span>
              <h2 className="mt-3 text-2xl font-extrabold text-brand-navy sm:text-3xl">
                {service.title} — Frequently Asked Questions
              </h2>
            </div>
            <div className="mt-8">
              <FaqAccordion items={service.faqs} />
            </div>
          </div>
        </section>
      )}

      {/* Explore Other Core Services */}
      <section className="border-t border-slate-100 bg-white py-14">
        <div className="container-agency">
          <h2 className="text-xl font-extrabold text-brand-navy">Explore Other Core Services</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                to={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-brand-blue/40 hover:shadow-soft"
              >
                <div>
                  <h3 className="text-base font-bold text-brand-navy group-hover:text-brand-orange transition-colors">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
                    {item.shortDesc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-blue">
                  Explore {item.name}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
