import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFoundPage() {
  usePageMeta({
    title: '404 Page Not Found | SRYN Media',
    description: 'The requested page could not be found on SRYN Media.',
    path: '/404',
    noindex: true,
  });

  return (
    <section className="flex min-h-[60vh] items-center bg-white py-20">
      <div className="container-agency max-w-xl text-center">
        <span className="section-badge-orange">404 · Page Not Found</span>
        <h1 className="mt-4 text-3xl font-extrabold text-brand-navy sm:text-4xl">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="mt-3 text-base text-brand-muted">
          The link may have moved or been mistyped. Explore our services or return to the SRYN Media
          homepage.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="btn-primary">
            <Home className="h-4 w-4" />
            Return to Home
          </Link>
          <Link to="/contact" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" />
            Contact SRYN Media
          </Link>
        </div>
      </div>
    </section>
  );
}
