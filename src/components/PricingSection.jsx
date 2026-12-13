import React from 'react';
import { Check, MessageCircle, Info, Sparkles, ShieldCheck } from 'lucide-react';
import { PRICING_PACKAGES, getWhatsAppUrl } from '../data/siteData';

export default function PricingSection({ compactHeading = false }) {
  const topRow = PRICING_PACKAGES.slice(0, 3);
  const featuredRow = PRICING_PACKAGES.slice(3, 5);

  const renderCard = (pkg) => {
    const whatsappHref = getWhatsAppUrl(
      `Hello SRYN Media! I am interested in the ${pkg.name} Social Media Management package (${pkg.price} / Month). Please share the next steps to get started.`
    );

    const cardClasses = pkg.recommended
      ? 'border-2 border-brand-orange bg-white shadow-elevated ring-4 ring-brand-lightOrange'
      : pkg.premium
      ? 'border-2 border-brand-navy bg-gradient-to-b from-brand-lightBlue/60 via-white to-white shadow-card'
      : 'border border-slate-200/90 bg-white shadow-soft hover:border-brand-blue/40 hover:shadow-card';

    return (
      <article
        key={pkg.id}
        className={`relative flex h-full flex-col rounded-2xl p-6 sm:p-7 transition-all duration-300 ${cardClasses}`}
      >
        {pkg.badge && (
          <div className="mb-4">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                pkg.recommended
                  ? 'bg-[#C95A04] text-white'
                  : 'bg-brand-navy text-white'
              }`}
            >
              {pkg.recommended ? (
                <Sparkles className="h-3.5 w-3.5" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" />
              )}
              {pkg.badge}
            </span>
          </div>
        )}

        <div>
          <h3 className="text-xl font-extrabold text-brand-navy">{pkg.name}</h3>
          <p className="mt-1.5 text-sm text-brand-muted leading-relaxed">{pkg.tagline}</p>
        </div>

        <div className="mt-5 flex items-baseline gap-1.5 border-b border-slate-100 pb-5">
          <span className="text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
            {pkg.price}
          </span>
          <span className="text-sm font-semibold text-brand-muted">{pkg.billing}</span>
        </div>

        <ul className="mt-5 flex-1 space-y-3" aria-label={`${pkg.name} package deliverables`}>
          {pkg.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-brand-ink">
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  pkg.recommended
                    ? 'bg-brand-lightOrange text-brand-orange'
                    : 'bg-brand-lightBlue text-brand-blue'
                }`}
              >
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 pt-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all duration-200 ${
              pkg.recommended
                ? 'bg-[#D96506] text-white shadow-sm hover:bg-[#BE5604] hover:shadow-md'
                : pkg.premium
                ? 'bg-brand-navy text-white shadow-sm hover:bg-brand-blue hover:shadow-md'
                : 'border border-brand-navy/20 bg-brand-lightBlue/60 text-brand-navy hover:border-[#D96506] hover:bg-[#D96506] hover:text-white'
            }`}
          >
            <MessageCircle className="h-4 w-4" />
            <span>Choose Plan</span>
          </a>
        </div>
      </article>
    );
  };

  return (
    <section id="pricing" className="section-padding bg-brand-lightBlue/40">
      <div className="container-agency">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-badge-orange">Social Media Management Packages</span>
          {compactHeading ? (
            <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl">
              Transparent Monthly Social Media Plans
            </h2>
          ) : (
            <h2 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl">
              Clear Monthly Pricing Built for Every Business Stage
            </h2>
          )}
          <p className="mt-3.5 text-base text-brand-muted sm:text-lg">
            Choose a Social Media Management package with clearly defined monthly deliverables.
            All packages are billed monthly with transparent communication.
          </p>
        </div>

        {/* Top 3 Balanced Cards: Starter, Growth, Professional */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topRow.map(renderCard)}
        </div>

        {/* Bottom 2 Featured Cards: Business Premium (Recommended) & Enterprise (Premium Solution) */}
        <div className="mx-auto mt-6 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          {featuredRow.map(renderCard)}
        </div>

        {/* Important Ad Spend Disclaimer & Crawlable Plan Summary */}
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-brand-blue/20 bg-white px-5 py-4 shadow-soft">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
            <div className="text-sm text-brand-ink leading-relaxed">
              <p className="font-bold text-brand-navy">
                Advertising budget is separate from agency management fees.
              </p>
              <p className="mt-1 text-brand-muted">
                SRYN Media Social Media Management monthly plans are Starter (₹3,000/month), Growth
                (₹5,000/month), Professional (₹8,000/month), Business Premium (₹15,000/month), and
                Enterprise (₹25,000/month). Advertising spend, where applicable, is paid separately
                by the client directly to Meta, LinkedIn, or Google.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
