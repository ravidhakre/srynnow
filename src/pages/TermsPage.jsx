import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { BRAND } from '../data/siteData';

export default function TermsPage() {
  usePageMeta({
    title: 'Terms & Conditions | SRYN Media (SRYN MANAGEMENT PVT LTD)',
    description:
      'Terms and Conditions for digital marketing and web services provided by SRYN Media (SRYN MANAGEMENT PVT LTD).',
    path: '/terms',
  });

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="container-agency max-w-4xl">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:text-brand-orange"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="mt-6">
          <span className="section-badge">{BRAND.legalName}</span>
          <h1 className="mt-3 text-3xl font-extrabold text-brand-navy sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-brand-muted">Effective Year: 2026</p>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-brand-orange/25 bg-brand-lightOrange/50 p-4 text-xs leading-relaxed text-brand-ink sm:text-sm">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
          <p>
            <strong>Draft Notice:</strong> These Terms &amp; Conditions provide clear, professional
            placeholder terms for <strong>{BRAND.name}</strong> (<strong>{BRAND.legalName}</strong>)
            and should be reviewed and finalized prior to commercial publication.
          </p>
        </div>

        <div className="mt-8 space-y-7 text-sm leading-relaxed text-brand-ink sm:text-base">
          <section>
            <h2 className="text-xl font-bold text-brand-navy">1. Scope of Services</h2>
            <p className="mt-2 text-brand-muted">
              All digital marketing, social media management, paid advertising management, SEO,
              website development, branding, and AI setup services provided by {BRAND.name} (
              {BRAND.legalName}) are governed by the written proposal, selected package scope, or
              service agreement mutually confirmed with the client prior to commencement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-brand-navy">2. Pricing &amp; Advertising Spend</h2>
            <p className="mt-2 text-brand-muted">
              Published Social Media Management package fees apply strictly to the deliverables
              stated in each monthly package. Advertising spend on third-party platforms (such as
              Meta or Google), where applicable, is paid separately by the client directly to the
              respective platform. Custom services such as websites, SEO, and paid ad management are
              quoted separately based on project requirements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-brand-navy">3. No Guaranteed Marketing Outcomes</h2>
            <p className="mt-2 text-brand-muted">
              While {BRAND.name} applies professional creative, technical, and strategic practices,
              digital marketing results depend on market demand, product competitiveness, pricing,
              platform algorithms, and client responsiveness. Accordingly, {BRAND.legalName} does not
              guarantee specific rankings, lead volumes, sales, or revenue figures.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-brand-navy">4. Client Responsibilities &amp; Approvals</h2>
            <p className="mt-2 text-brand-muted">
              Timely delivery depends on receiving accurate brand information, logos, product media,
              account access, and prompt content approvals from the client. Sample creative concepts
              displayed on our website are illustrative representations and do not constitute
              endorsements by third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-brand-navy">5. Intellectual Property</h2>
            <p className="mt-2 text-brand-muted">
              Upon receipt of full agreed payment for custom deliverables, ownership rights to final
              approved creative assets and custom website materials transfer to the client as
              specified in the project agreement, excluding pre-existing agency tools, templates, or
              third-party licensed fonts and stock media.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-brand-navy">6. Governing Law &amp; Jurisdiction</h2>
            <p className="mt-2 text-brand-muted">
              These Terms &amp; Conditions are governed by the laws of India. Any disputes arising in
              connection with these terms or services provided by {BRAND.legalName} shall be subject
              to the jurisdiction of the competent courts in Agra, Uttar Pradesh, India.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-brand-navy">7. Contact Details</h2>
            <div className="mt-2 rounded-2xl border border-slate-200 bg-brand-lightBlue/40 p-5 text-sm text-brand-ink">
              <p className="font-bold text-brand-navy">{BRAND.legalName}</p>
              <p className="mt-1">Brand: {BRAND.name}</p>
              <p>Address: {BRAND.fullAddress}</p>
              <p>
                Phone:{' '}
                <a href={BRAND.phoneHref} className="font-semibold text-brand-blue hover:underline">
                  {BRAND.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a href={BRAND.emailHref} className="font-semibold text-brand-blue hover:underline">
                  {BRAND.email}
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
