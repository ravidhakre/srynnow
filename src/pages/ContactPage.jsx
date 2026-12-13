import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, MessageCircle, ExternalLink } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { usePageMeta, SITE_ORIGIN } from '../hooks/usePageMeta';
import { BRAND, getWhatsAppUrl } from '../data/siteData';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const intent = searchParams.get('intent') || '';
  const serviceParam = searchParams.get('service') || '';

  const defaultServiceFromIntent =
    intent === 'free-consultation' || intent === 'free-audit'
      ? 'Free Digital Marketing Consultation'
      : '';

  const initialService = serviceParam || defaultServiceFromIntent;

  usePageMeta({
    title: 'Contact SRYN Media | Digital Marketing Agency in Agra, India',
    description:
      'Contact SRYN Media (SRYN MANAGEMENT PVT LTD) in Patel Nagar, Agra 282004. Call +91 7668569852, email srynmanagement@gmail.com, or send a WhatsApp enquiry.',
    path: '/contact',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_ORIGIN}/contact` },
      ],
    },
  });

  const headingByIntent = {
    'free-consultation': 'Book Your Free Digital Marketing Consultation',
    'free-audit': 'Request Your Free Digital Presence Review',
    'start-project': 'Start Growing Your Business With SRYN Media',
    'custom-quote': 'Request a Transparent Custom Quote',
  };

  const pageHeading = headingByIntent[intent] || 'Get in Touch With SRYN Media';

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="border-b border-slate-100 bg-brand-lightBlue/45 py-14 sm:py-20">
        <div className="container-agency">
          <div className="max-w-3xl">
            <span className="section-badge-orange">Contact Us · {BRAND.legalName}</span>
            <h1 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-5xl leading-tight">
              {pageHeading}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-brand-muted sm:text-lg">
              Have questions about our Social Media Management packages, Paid Ads, Website
              Development, or SEO? Fill out the form below to start an instant pre-filled WhatsApp
              conversation or connect directly by phone or email.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-agency">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
                <h2 className="text-xl font-extrabold text-brand-navy">
                  WhatsApp Enquiry Form
                </h2>
                <p className="mt-1 mb-6 text-sm text-brand-muted">
                  Complete the required fields below. Submitting will validate your entry and open
                  WhatsApp with your full enquiry ready to send.
                </p>
                <ContactForm initialService={initialService} />
              </div>
            </div>

            {/* Office & Direct Contact Cards */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-brand-blue/15 bg-brand-lightBlue/40 p-6 sm:p-7 space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                    Direct Contact Desk
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">{BRAND.name}</h2>
                  <p className="text-sm font-semibold text-brand-muted">{BRAND.legalName}</p>
                  <p className="mt-2 text-xs leading-relaxed text-brand-muted">
                    {BRAND.canonicalDescription}
                  </p>
                </div>

                <a
                  href={BRAND.phoneHref}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all hover:border-brand-orange"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-lightBlue text-brand-navy">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                      Click to Call
                    </p>
                    <p className="text-base font-extrabold text-brand-navy">{BRAND.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={BRAND.emailHref}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all hover:border-brand-orange"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-lightBlue text-brand-navy">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                      Click to Email
                    </p>
                    <p className="text-sm font-bold text-brand-navy break-all">{BRAND.email}</p>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl('Hello SRYN Media! I would like to discuss digital marketing services for my business.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 shadow-sm transition-all hover:bg-emerald-50"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      Instant WhatsApp Chat
                    </p>
                    <p className="text-sm font-bold text-emerald-950">Message {BRAND.phoneDisplay}</p>
                  </div>
                </a>

                <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-lightOrange text-brand-orange">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                        Office Address
                      </p>
                      <p className="mt-1 text-sm font-medium text-brand-ink leading-relaxed">
                        {BRAND.addressLine1}
                        <br />
                        {BRAND.addressLine2}
                      </p>
                      <a
                        href={BRAND.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-brand-blue hover:text-brand-orange"
                      >
                        Get Directions on Google Maps
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/80 px-4 py-3 text-xs text-brand-muted">
                  <Globe className="h-4 w-4 shrink-0 text-brand-blue" />
                  <span>{BRAND.serviceArea}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
