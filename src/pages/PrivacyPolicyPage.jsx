import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { BRAND } from '../data/siteData';

export default function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Privacy Policy | SRYN Media (SRYN MANAGEMENT PVT LTD)',
    description:
      'Privacy Policy for SRYN Media operated by SRYN MANAGEMENT PVT LTD, Agra, Uttar Pradesh, India.',
    path: '/privacy-policy',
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
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-brand-muted">Effective Year: 2026</p>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-brand-orange/25 bg-brand-lightOrange/50 p-4 text-xs leading-relaxed text-brand-ink sm:text-sm">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
          <p>
            <strong>Draft Notice:</strong> This Privacy Policy provides clear, standard placeholder
            legal language for <strong>{BRAND.name}</strong> (<strong>{BRAND.legalName}</strong>)
            and should be reviewed and finalized by legal counsel before final commercial rollout.
          </p>
        </div>

        <div className="mt-8 space-y-7 text-sm leading-relaxed text-brand-ink sm:text-base">
          <section>
            <h2 className="text-xl font-bold text-brand-navy">1. Overview</h2>
            <p className="mt-2 text-brand-muted">
              {BRAND.legalName} (&ldquo;{BRAND.name}&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or
              &ldquo;us&rdquo;) respects your privacy. This Privacy Policy explains how information
              shared through our website, WhatsApp communication, phone calls, or email enquiries is
              collected and handled.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-brand-navy">2. Information You Provide</h2>
            <p className="mt-2 text-brand-muted">
              Our website is a static business website and does not maintain user accounts or a
              hosted visitor database. When you choose to contact us via our WhatsApp enquiry form,
              phone number, or email, you may voluntarily provide:
            </p>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-brand-muted">
              <li>Your name and business or company name</li>
              <li>Phone number / WhatsApp number and email address</li>
              <li>Service preferences and project details you choose to share</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-brand-navy">3. How We Use Information</h2>
            <p className="mt-2 text-brand-muted">
              Information shared with {BRAND.name} is used solely to respond to your enquiry, prepare
              requested service quotes, schedule consultations, deliver agreed marketing services,
              and communicate updates regarding your project. We do not sell or rent your personal
              contact information to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-brand-navy">4. Third-Party Platforms &amp; Analytics</h2>
            <p className="mt-2 text-brand-muted">
              When you click a WhatsApp button or submit our WhatsApp enquiry form, you are directed
              to WhatsApp, which operates under its own privacy policy and terms of service. If
              website analytics tools (such as Google Analytics or Meta Pixel) are enabled in the
              future, anonymized traffic insights may be used to improve website usability.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-brand-navy">5. Data Retention &amp; Requests</h2>
            <p className="mt-2 text-brand-muted">
              We retain business correspondence only for as long as reasonably necessary to support
              client communication and applicable statutory obligations. You may request correction or
              deletion of your contact details at any time by emailing{' '}
              <a href={BRAND.emailHref} className="font-semibold text-brand-blue hover:underline">
                {BRAND.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-brand-navy">6. Contact Information</h2>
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
