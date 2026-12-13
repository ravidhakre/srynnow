import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Info,
  Sparkles,
  ExternalLink,
  Globe,
  Building2,
} from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import PricingSection from '../components/PricingSection';
import ContactForm from '../components/ContactForm';
import FaqAccordion from '../components/FaqAccordion';
import IconResolver from '../components/IconResolver';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  BRAND,
  ALL_SERVICES,
  AEO_SERVICES_GUIDE,
  CUSTOM_QUOTE_SERVICES,
  WHY_CHOOSE_ITEMS,
  WORK_PROCESS_STEPS,
  PORTFOLIO_CONCEPTS,
  HOW_WE_WORK_PILLARS,
  getWhatsAppUrl,
} from '../data/siteData';

export default function HomePage() {
  usePageMeta({
    title: 'SRYN Media | Digital Marketing Agency in Agra, India',
    description:
      'SRYN Media helps businesses grow online with social media management, Meta Ads, Google Ads, SEO, website development and lead generation services.',
    path: '/',
  });

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION — EXACTLY THREE SLIDERS */}
      <HeroSlider />

      {/* QUICK CLARITY STRIP: WHAT WE DO, WHO WE SERVE, WHERE WE OPERATE */}
      <section aria-label="Agency overview" className="border-b border-slate-100 bg-brand-lightBlue/45 py-6">
        <div className="container-agency">
          <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-3">
            <div className="flex items-start gap-3 rounded-xl bg-white px-4 py-3.5 shadow-sm border border-slate-100">
              <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
              <div>
                <p className="font-bold text-brand-navy">Digital Marketing Agency in Agra</p>
                <p className="mt-0.5 text-xs text-brand-muted">
                  Operated by {BRAND.legalName} — serving local businesses in Agra and clients across India.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl bg-white px-4 py-3.5 shadow-sm border border-slate-100">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
              <div>
                <p className="font-bold text-brand-navy">Who We Serve</p>
                <p className="mt-0.5 text-xs text-brand-muted">
                  Small &amp; medium businesses, restaurants, clinics, real estate, coaching institutes, retail &amp; service brands.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl bg-white px-4 py-3.5 shadow-sm border border-slate-100">
              <Globe className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
              <div>
                <p className="font-bold text-brand-navy">Transparent Packages &amp; Custom Quotes</p>
                <p className="mt-0.5 text-xs text-brand-muted">
                  Social media management from ₹3,000/month plus tailored quotes for Meta Ads, Google Ads, SEO &amp; websites.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SRYN MEDIA */}
      <section id="about" className="section-padding bg-white">
        <div className="container-agency">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Image Column */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-brand-lightBlue/40 p-2 shadow-card">
                <img
                  src="/images/about-agency-team.jpg"
                  alt="SRYN Media digital marketing agency team in Agra collaborating on client strategy"
                  width={1000}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-brand-lightBlue/70 px-4 py-3 text-xs sm:text-sm">
                  <div>
                    <p className="font-bold text-brand-navy">{BRAND.name}</p>
                    <p className="text-brand-muted">A unit of {BRAND.legalName}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-semibold text-brand-blue shadow-sm">
                    <MapPin className="h-3.5 w-3.5 text-brand-orange" />
                    Agra, Uttar Pradesh
                  </span>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-6">
              <span className="section-badge">About SRYN Media</span>
              <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl leading-tight">
                Digital Marketing Agency in Agra Helping Businesses Grow Across India.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-muted">
                {BRAND.canonicalDescription}
              </p>
              <p className="mt-3.5 text-base leading-relaxed text-brand-muted">
                Headquartered at <strong className="font-semibold text-brand-navy">{BRAND.fullAddress}</strong>,
                we serve local Agra businesses and small-to-medium enterprises across India—including
                restaurants, clinics, real estate ventures, coaching institutes, retail stores, and
                service brands. Reach us anytime via phone or WhatsApp at{' '}
                <a href={BRAND.phoneHref} className="font-semibold text-brand-blue hover:underline">
                  {BRAND.phoneDisplay}
                </a>{' '}
                or email{' '}
                <a href={BRAND.emailHref} className="font-semibold text-brand-blue hover:underline">
                  {BRAND.email}
                </a>
                .
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {[
                  {
                    title: 'Creative & Consistent Brand Voice',
                    desc: 'Polished posts, reels, and graphics that represent your business professionally.',
                  },
                  {
                    title: 'Visibility & Enquiry Focus',
                    desc: 'Campaigns and websites structured to guide audiences toward calls and WhatsApp.',
                  },
                  {
                    title: 'Structured Working Process',
                    desc: 'Clear monthly calendars, approvals before posting, and honest progress updates.',
                  },
                  {
                    title: 'Built for Small & Medium Businesses',
                    desc: 'Flexible packages and custom quotes tailored to your real stage and budget.',
                  },
                ].map((point) => (
                  <div
                    key={point.title}
                    className="rounded-xl border border-slate-100 bg-brand-lightBlue/40 p-3.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                      <div>
                        <h3 className="text-sm font-bold text-brand-navy">{point.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-brand-muted">{point.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link to="/about" className="btn-navy">
                  Learn More About Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact?intent=free-consultation" className="btn-secondary">
                  Book a Free Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section id="services" className="section-padding bg-brand-lightBlue/35 border-y border-slate-100">
        <div className="container-agency">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-badge">Our Digital Marketing Services</span>
            <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl">
              End-to-End Services to Build &amp; Strengthen Your Online Presence
            </h2>
            <p className="mt-3.5 text-base text-brand-muted sm:text-lg">
              From daily social media management and creative design to Meta &amp; Google Ads,
              SEO, responsive websites, and AI enquiry workflows — every service is crafted around
              your business goals.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_SERVICES.map((service) => (
              <article
                key={service.id}
                className="card-surface group flex flex-col overflow-hidden"
              >
                <div className="relative h-44 w-full overflow-hidden bg-brand-lightBlue">
                  <img
                    src={service.image}
                    alt={`${service.title} services by SRYN Media in Agra, India`}
                    width={1000}
                    height={562}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/55 via-brand-navy/10 to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-navy shadow-sm">
                    {service.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-lightBlue text-brand-navy transition-colors group-hover:bg-brand-orange group-hover:text-white">
                      <IconResolver name={service.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-brand-navy leading-snug">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-3.5 flex-1 text-sm leading-relaxed text-brand-muted">
                    {service.description}
                  </p>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <Link
                      to={service.href}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue transition-colors hover:text-[#B85000]"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {/* Detailed AEO Service Reference Guide (9 Core Services in Crawlable HTML) */}
          <div className="mt-14 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
            <div className="max-w-3xl">
              <span className="section-badge-orange">SRYN Media Services — Detailed Guide</span>
              <h3 className="mt-2.5 text-2xl font-extrabold text-brand-navy">
                What Each Service Includes, Who Needs It &amp; How We Deliver
              </h3>
              <p className="mt-2 text-sm text-brand-muted">
                Expand any service below to review exact deliverables, target business fit, workflow,
                pricing or custom quote details, and direct WhatsApp enquiry links.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
              {AEO_SERVICES_GUIDE.map((item, idx) => (
                <details
                  key={item.id}
                  id={item.id}
                  open={idx === 0}
                  className="group rounded-2xl border border-slate-200/90 bg-brand-lightBlue/20 p-4 transition-all open:border-brand-blue/35 open:bg-white open:shadow-soft"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-extrabold text-brand-navy [&::-webkit-details-marker]:hidden">
                    <span>{item.name}</span>
                    <span className="text-xs font-bold text-brand-blue group-open:text-[#B85000]">
                      Details
                    </span>
                  </summary>
                  <div className="mt-3 space-y-2.5 border-t border-slate-100 pt-3 text-xs leading-relaxed text-brand-muted">
                    <p>
                      <strong className="text-brand-navy">What it means:</strong> {item.whatItMeans}
                    </p>
                    <p>
                      <strong className="text-brand-navy">Who needs it:</strong> {item.whoNeedsIt}
                    </p>
                    <p>
                      <strong className="text-brand-navy">What SRYN provides:</strong>{' '}
                      {item.whatSrynProvides}
                    </p>
                    <p>
                      <strong className="text-brand-navy">How it works:</strong>{' '}
                      {item.howProcessWorks}
                    </p>
                    <p>
                      <strong className="text-brand-navy">Pricing:</strong> {item.pricingInfo}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1.5">
                      <a
                        href={getWhatsAppUrl(item.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#D96506] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#BE5604]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp Enquiry
                      </a>
                      <Link
                        to={item.href}
                        className="text-xs font-bold text-brand-blue hover:text-[#B85000]"
                      >
                        Full {item.name} Page →
                      </Link>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SOCIAL MEDIA MANAGEMENT PRICING (5 EXACT PACKAGES) */}
      <PricingSection />

      {/* 5. ADDITIONAL SERVICES & CUSTOM QUOTES */}
      <section id="custom-quotes" className="section-padding bg-white">
        <div className="container-agency">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="section-badge">Tailored Digital Solutions</span>
              <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl">
                Additional Services &amp; Custom Quotes
              </h2>
              <p className="mt-3 text-base text-brand-muted">
                Every ad campaign, website, SEO roadmap, and branding scope depends on your
                business requirements. Request a transparent custom quote tailored to your goals.
              </p>
            </div>
            <Link to="/contact?intent=custom-quote" className="btn-secondary shrink-0">
              Discuss a Custom Bundle
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CUSTOM_QUOTE_SERVICES.map((item) => {
              const quoteHref = getWhatsAppUrl(
                `Hello SRYN Media! I would like to get a custom quote for ${item.name} for my business.`
              );
              return (
                <article
                  key={item.name}
                  className="card-surface flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-lightOrange text-brand-orange">
                      <IconResolver name={item.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-brand-navy">{item.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-2.5 pt-3 border-t border-slate-100">
                    <a
                      href={quoteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#D96506] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#BE5604]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Get a Custom Quote</span>
                    </a>
                    <Link
                      to={item.href}
                      className="block text-center text-xs font-semibold text-brand-blue hover:text-brand-navy"
                    >
                      Explore Service Details →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE SRYN MEDIA */}
      <section id="why-us" className="section-padding bg-brand-lightBlue/40 border-y border-slate-100">
        <div className="container-agency">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-badge">Why Choose SRYN Media</span>
            <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl">
              A Reliable Marketing Partner Focused on Clarity &amp; Consistency
            </h2>
            <p className="mt-3.5 text-base text-brand-muted sm:text-lg">
              We focus on dependable execution, clear deliverables, and honest communication so
              you can stay focused on running your business.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className={`card-surface p-6 ${
                  idx === WHY_CHOOSE_ITEMS.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-lightBlue text-brand-navy">
                  <IconResolver name={item.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR WORK PROCESS (5-STEP VISUAL TIMELINE) */}
      <section id="process" className="section-padding bg-white">
        <div className="container-agency">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-badge-orange">Our Work Process</span>
            <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl">
              A Simple, Transparent 5-Step Workflow
            </h2>
            <p className="mt-3.5 text-base text-brand-muted sm:text-lg">
              From initial discovery to monthly optimization, every stage is structured so you
              always know what is happening next.
            </p>
          </div>

          <div className="relative mt-14">
            {/* Desktop connecting line */}
            <div
              className="absolute left-0 right-0 top-10 hidden h-0.5 bg-gradient-to-r from-brand-lightBlue via-brand-blue/35 to-brand-lightOrange lg:block"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
              {WORK_PROCESS_STEPS.map((step) => (
                <div
                  key={step.step}
                  className="relative flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition-all duration-300 hover:border-brand-orange/50 hover:shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy text-white shadow-sm">
                      <IconResolver name={step.icon} className="h-5 w-5" />
                    </div>
                    <span className="text-2xl font-extrabold text-brand-orange/90">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-brand-navy">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. PORTFOLIO / SAMPLE CREATIVE CONCEPTS */}
      <section id="portfolio" className="section-padding bg-brand-lightOrange/35 border-y border-orange-100">
        <div className="container-agency">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-badge-orange">
              <Sparkles className="h-3.5 w-3.5" />
              Sample Creative Concepts
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl">
              Industry-Focused Creative Direction Across Key Sectors
            </h2>
            <p className="mt-3.5 text-base text-brand-muted sm:text-lg">
              Explore how we structure visual storytelling, social grids, and enquiry campaigns
              across six business categories.
            </p>
          </div>

          {/* Transparent Concept Disclaimer */}
          <div className="mx-auto mt-6 max-w-2xl rounded-xl border border-brand-orange/25 bg-white px-4 py-3 text-center text-xs font-medium text-brand-ink shadow-sm sm:text-sm">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#B85000]">
              <Info className="h-4 w-4 shrink-0" />
              Sample Creative Concepts:
            </span>{' '}
            The visual layouts below represent illustrative creative concepts prepared to showcase
            design direction across industries until published client case studies are added.
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_CONCEPTS.map((concept) => (
              <article
                key={concept.id}
                className="card-surface group flex flex-col overflow-hidden bg-white"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={concept.image}
                    alt={concept.imageAlt}
                    width={1000}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
                    <span className="rounded-full bg-brand-navy px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                      {concept.industry}
                    </span>
                    <span className="rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#B85000] shadow-sm">
                      Sample Creative Concept
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                    {concept.format}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-brand-navy">{concept.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-muted">
                    {concept.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                    {concept.deliverables.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-brand-lightBlue px-2.5 py-1 text-xs font-semibold text-brand-navy"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. HOW WE WORK WITH BUSINESSES (REPLACES UNVERIFIED TESTIMONIALS) */}
      <section id="how-we-work" className="section-padding bg-white">
        <div className="container-agency">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="section-badge">Partnership Standards</span>
              <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl leading-tight">
                How We Work With Businesses
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-muted">
                We believe long-term client trust is built on realistic expectations, responsive
                service, and consistent quality — never inflated metrics or empty guarantees.
              </p>
              <div className="mt-6 rounded-2xl border border-brand-blue/15 bg-brand-lightBlue/50 p-5">
                <p className="text-sm font-bold text-brand-navy">
                  Direct Access to Your Marketing Team
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                  Whether you are launching your first social media calendar or planning a new
                  website and ad funnel, our team works alongside you step by step.
                </p>
                <Link
                  to="/contact?intent=free-consultation"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-orange hover:text-brand-orangeHover"
                >
                  Schedule an Introductory Call
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {HOW_WE_WORK_PILLARS.map((pillar) => (
                  <div key={pillar.title} className="card-surface p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-lightOrange text-brand-orange">
                      <IconResolver name={pillar.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-brand-navy">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ SECTION */}
      <section id="faq" className="section-padding bg-brand-lightBlue/40 border-y border-slate-100">
        <div className="container-agency">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="section-badge">Frequently Asked Questions</span>
              <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl">
                Answers Before You Get Started
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-brand-muted">
                Have a question about packages, advertising budgets, website development, or
                onboarding? Browse our common answers or message us directly.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
                <h3 className="text-base font-bold text-brand-navy">
                  Still have a specific question?
                </h3>
                <p className="mt-1.5 text-sm text-brand-muted">
                  Connect directly with SRYN Media via WhatsApp or phone for a quick answer.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    href={getWhatsAppUrl('Hello SRYN Media! I have a question about your digital marketing packages.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Ask on WhatsApp
                  </a>
                  <a href={BRAND.phoneHref} className="btn-secondary w-full">
                    <Phone className="h-4 w-4 text-brand-blue" />
                    Call {BRAND.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* 11. CONTACT SECTION */}
      <section id="contact" className="section-padding bg-white">
        <div className="container-agency">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-badge-orange">Contact SRYN Media</span>
            <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl">
              Let&apos;s Discuss Your Business Goals
            </h2>
            <p className="mt-3.5 text-base text-brand-muted sm:text-lg">
              Fill out the enquiry form below to start an instant pre-filled WhatsApp conversation,
              or reach our Agra office directly by phone or email.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Direct Business Details */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-brand-blue/15 bg-brand-lightBlue/45 p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  Official Company Details
                </p>
                <h3 className="mt-1.5 text-2xl font-extrabold text-brand-navy">{BRAND.name}</h3>
                <p className="text-sm font-semibold text-brand-muted">{BRAND.legalName}</p>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3.5 rounded-xl bg-white p-4 shadow-sm">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-lightOrange text-brand-orange">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                        Office Address
                      </p>
                      <p className="mt-1 text-sm text-brand-muted leading-relaxed">
                        {BRAND.addressLine1}
                        <br />
                        {BRAND.addressLine2}
                      </p>
                      <a
                        href={BRAND.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-brand-blue hover:text-brand-orange"
                      >
                        View on Google Maps
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  <a
                    href={BRAND.phoneHref}
                    className="flex items-center gap-3.5 rounded-xl bg-white p-4 shadow-sm transition-all hover:border-brand-blue hover:shadow-md"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-lightBlue text-brand-blue">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                        Phone / Call Us
                      </p>
                      <p className="mt-0.5 text-base font-bold text-brand-navy">
                        {BRAND.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={BRAND.emailHref}
                    className="flex items-center gap-3.5 rounded-xl bg-white p-4 shadow-sm transition-all hover:border-brand-blue hover:shadow-md"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-lightBlue text-brand-blue">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                        Email Address
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-brand-ink break-all">
                        {BRAND.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 rounded-xl bg-white p-4 shadow-sm">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-lightOrange text-brand-orange">
                      <Globe className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                        Service Coverage
                      </p>
                      <p className="mt-0.5 text-sm text-brand-muted">{BRAND.serviceArea}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: WhatsApp Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
                <div className="mb-6">
                  <h3 className="text-xl font-extrabold text-brand-navy">
                    Send Your Enquiry via WhatsApp
                  </h3>
                  <p className="mt-1 text-sm text-brand-muted">
                    Share your details below and we will open a formatted WhatsApp message directly
                    to our team.
                  </p>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
