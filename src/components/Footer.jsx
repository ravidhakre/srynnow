import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowUpRight,
  Globe,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BRAND, SERVICE_DROPDOWN_ITEMS, PRICING_PACKAGES, getWhatsAppUrl } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      {/* Subtle Top Pre-Footer CTA Band */}
      <div className="bg-brand-lightBlue/60 border-b border-brand-blue/10">
        <div className="container-agency py-10 sm:py-12">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-brand-blue/15 bg-white p-6 shadow-soft sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="section-badge-orange">Start Growing With SRYN Media</span>
              <h2 className="mt-3 text-2xl font-extrabold text-brand-navy sm:text-3xl">
                Ready to Build a Stronger Online Presence?
              </h2>
              <p className="mt-2 text-sm text-brand-muted sm:text-base">
                Speak directly with our Agra digital marketing team to discuss Social Media
                Management packages, Meta &amp; Google Ads, SEO, or Website Development for your
                business in Agra or anywhere in India.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link to="/contact?intent=free-consultation" className="btn-primary whitespace-nowrap">
                Get Free Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppUrl('Hello SRYN Media! I would like to discuss digital marketing for my business.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                WhatsApp Strategy Desk
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="container-agency py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" title="SRYN Media Home">
              <BrandLogo showSubtext />
            </Link>
            <p className="text-sm leading-relaxed text-brand-muted max-w-sm">
              {BRAND.canonicalDescription}
            </p>
            <div className="pt-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-navy mb-2.5">
                Direct Channels
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={getWhatsAppUrl('Hello SRYN Media! I would like to connect regarding your digital marketing services.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with SRYN Media on WhatsApp"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs font-semibold text-emerald-900 transition-colors hover:bg-[#25D366] hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <a
                  href={BRAND.phoneHref}
                  aria-label={`Call SRYN Media at ${BRAND.phoneDisplay}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-brand-navy transition-colors hover:border-brand-blue hover:bg-brand-lightBlue"
                >
                  <Phone className="h-3.5 w-3.5 text-brand-blue" />
                  Call
                </a>
                <a
                  href={BRAND.emailHref}
                  aria-label={`Email SRYN Media at ${BRAND.email}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-brand-navy transition-colors hover:border-brand-orange hover:bg-brand-lightOrange"
                >
                  <Mail className="h-3.5 w-3.5 text-brand-orange" />
                  Email
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-navy">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-brand-muted transition-colors hover:text-brand-orange">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-brand-muted transition-colors hover:text-brand-orange">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/#services" className="text-brand-muted transition-colors hover:text-brand-orange">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/#portfolio" className="text-brand-muted transition-colors hover:text-brand-orange">
                  Sample Concepts
                </Link>
              </li>
              <li>
                <Link to="/#faq" className="text-brand-muted transition-colors hover:text-brand-orange">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-brand-muted transition-colors hover:text-brand-orange">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-navy">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_DROPDOWN_ITEMS.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.href}
                    className="text-brand-muted transition-colors hover:text-brand-orange"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-slate-100">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">
                  SMM Packages
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {PRICING_PACKAGES.map((pkg) => (
                    <Link
                      key={pkg.id}
                      to="/#pricing"
                      className="rounded-md bg-brand-lightBlue px-2 py-1 text-xs font-semibold text-brand-blue transition-colors hover:bg-brand-orange hover:text-white"
                    >
                      {pkg.name}
                    </Link>
                  ))}
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-navy">
              Contact Details
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <p className="font-bold text-brand-navy">{BRAND.legalName}</p>
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-brand-muted transition-colors hover:text-brand-blue"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <span>{BRAND.fullAddress}</span>
              </a>
              <a
                href={BRAND.phoneHref}
                className="flex items-center gap-2.5 font-medium text-brand-navy transition-colors hover:text-brand-orange"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-blue" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <a
                href={BRAND.emailHref}
                className="flex items-center gap-2.5 text-brand-muted transition-colors hover:text-brand-blue break-all"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand-blue" />
                <span>{BRAND.email}</span>
              </a>
              <div className="flex items-center gap-2.5 text-xs text-brand-muted">
                <Globe className="h-4 w-4 shrink-0 text-brand-blue" />
                <span>{BRAND.serviceArea}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-slate-200 bg-brand-navy text-white">
        <div className="container-agency flex flex-col items-center justify-between gap-3 py-5 text-xs sm:flex-row">
          <p className="text-slate-200 text-center sm:text-left">
            {BRAND.copyright} | Legal Entity:{' '}
            <span className="font-semibold text-white">{BRAND.legalName}</span>
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="text-slate-200 transition-colors hover:text-brand-orange">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-slate-200 transition-colors hover:text-brand-orange">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
