import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  Target,
  Compass,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import IconResolver from '../components/IconResolver';
import { usePageMeta, SITE_ORIGIN } from '../hooks/usePageMeta';
import {
  BRAND,
  WORK_PROCESS_STEPS,
  WHY_CHOOSE_ITEMS,
  HOW_WE_WORK_PILLARS,
  getWhatsAppUrl,
} from '../data/siteData';

export default function AboutPage() {
  usePageMeta({
    title: 'About SRYN Media | Digital Marketing Agency in Agra, India',
    description:
      'Learn about SRYN Media (SRYN MANAGEMENT PVT LTD), a digital marketing agency in Patel Nagar, Agra serving local businesses and clients across India.',
    path: '/about',
    image: '/images/about-agency-team.jpg',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'About Us', item: `${SITE_ORIGIN}/about` },
      ],
    },
  });

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="border-b border-slate-100 bg-brand-lightBlue/45 py-14 sm:py-20">
        <div className="container-agency">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="section-badge">
                About {BRAND.name} · {BRAND.legalName}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight text-brand-navy sm:text-5xl">
                Helping Growing Businesses Build Trust &amp; Visibility Online.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-brand-muted sm:text-lg">
                {BRAND.canonicalDescription}
              </p>
              <p className="mt-3 text-base leading-relaxed text-brand-muted">
                We partner with small and medium businesses in Agra and across India to turn
                inconsistent online profiles into clear, trustworthy, and engaging digital channels.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link to="/contact?intent=free-consultation" className="btn-primary">
                  Partner With Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={getWhatsAppUrl('Hello SRYN Media! I would like to learn more about working with your agency.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-brand-navy sm:text-sm">
                <MapPin className="h-4 w-4 text-brand-orange shrink-0" />
                <span>{BRAND.fullAddress}</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2.5 shadow-card">
                <img
                  src="/images/about-agency-team.jpg"
                  alt="SRYN Media digital marketing and creative strategy team in Agra, India"
                  width={1000}
                  height={750}
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-agency">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-brand-blue/20 bg-brand-lightBlue/40 p-7 sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy text-white">
                <Target className="h-6 w-6" />
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-brand-blue">
                Our Mission
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-brand-navy">
                Make Professional Digital Marketing Accessible &amp; Effective
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                To equip small and medium businesses with consistent creative content, transparent
                advertising management, and modern digital storefronts that build credibility and
                encourage steady customer enquiries.
              </p>
            </div>

            <div className="rounded-2xl border border-brand-orange/25 bg-brand-lightOrange/45 p-7 sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-orange text-white">
                <Compass className="h-6 w-6" />
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-brand-orange">
                Our Vision
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-brand-navy">
                Be a Trusted Long-Term Growth Partner for Indian Businesses
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                To set a dependable standard for digital agencies through ethical communication,
                thoughtful design craft, and practical marketing solutions that genuinely serve
                each business owner&apos;s goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach & Core Principles */}
      <section className="section-padding bg-brand-lightBlue/35 border-y border-slate-100">
        <div className="container-agency">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-badge">Our Operating Principles</span>
            <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl">
              How SRYN Media Approaches Creative &amp; Business Marketing
            </h2>
            <p className="mt-3 text-base text-brand-muted">
              Every brand deserves clear positioning, clean visuals, and honest partnership.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_WE_WORK_PILLARS.map((item) => (
              <div key={item.title} className="card-surface p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-lightBlue text-brand-navy">
                  <IconResolver name={item.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-brand-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our 5-Step Process */}
      <section className="section-padding bg-white">
        <div className="container-agency">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-badge-orange">Our Working Process</span>
            <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl">
              Step-by-Step Execution From Strategy to Review
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {WORK_PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft"
              >
                <span className="text-2xl font-extrabold text-brand-orange">{step.step}</span>
                <h3 className="mt-3 text-base font-bold text-brand-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Why Choose Summary */}
          <div className="mt-14 rounded-3xl border border-slate-200 bg-brand-lightBlue/40 p-7 sm:p-10">
            <h3 className="text-2xl font-extrabold text-brand-navy">
              What You Can Expect When Working With {BRAND.name}
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div key={item.title} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                  <div>
                    <p className="text-sm font-bold text-brand-navy">{item.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
