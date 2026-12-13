import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import IconResolver from './IconResolver';
import { BRAND, SERVICE_DROPDOWN_ITEMS, getWhatsAppUrl } from '../data/siteData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleSectionLink = (e, hashId) => {
    e.preventDefault();
    setMobileOpen(false);
    setServicesOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById(hashId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `/#${hashId}`);
      }
    } else {
      navigate(`/#${hashId}`);
    }
  };

  const isServiceActive = location.pathname.startsWith('/services');
  const isHomeActive = location.pathname === '/' && !location.hash;
  const isPricingActive = location.pathname === '/' && location.hash === '#pricing';
  const isPortfolioActive = location.pathname === '/' && location.hash === '#portfolio';
  const isAboutActive = location.pathname === '/about';
  const isContactActive = location.pathname === '/contact';

  const navLinkClass = (active) =>
    `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
      active
        ? 'text-brand-orange bg-brand-lightOrange/60'
        : 'text-brand-navy hover:text-brand-blue hover:bg-brand-lightBlue/60'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-200 ${
        scrolled
          ? 'border-slate-200/90 bg-white/95 shadow-soft backdrop-blur-md'
          : 'border-slate-100 bg-white'
      }`}
    >
      <div className="container-agency">
        <div className="flex min-h-[4.5rem] items-center justify-between py-3">
          {/* Left: Brand Logo */}
          <Link
            to="/"
            aria-label="SRYN Media Home"
            className="focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 rounded-xl"
          >
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            <Link to="/" className={navLinkClass(isHomeActive)}>
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen(true)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isServiceActive || servicesOpen
                    ? 'text-brand-orange bg-brand-lightOrange/60'
                    : 'text-brand-navy hover:text-brand-blue hover:bg-brand-lightBlue/60'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-2.5">
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-elevated">
                    <div className="border-b border-slate-100 bg-brand-lightBlue/50 px-4 py-2.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                        Our Services
                      </p>
                    </div>
                    <div className="p-2">
                      {SERVICE_DROPDOWN_ITEMS.map((item) => {
                        const active = location.pathname === item.href;
                        return (
                          <Link
                            key={item.slug}
                            to={item.href}
                            className={`group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                              active ? 'bg-brand-lightOrange/60' : 'hover:bg-brand-lightBlue/60'
                            }`}
                          >
                            <div
                              className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                                active
                                  ? 'bg-brand-orange text-white'
                                  : 'bg-brand-lightBlue text-brand-navy group-hover:bg-brand-navy group-hover:text-white'
                              } transition-colors`}
                            >
                              <IconResolver name={item.icon} className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <p
                                className={`text-sm font-semibold ${
                                  active ? 'text-brand-orange' : 'text-brand-navy group-hover:text-brand-blue'
                                }`}
                              >
                                {item.name}
                              </p>
                              <p className="mt-0.5 text-xs text-brand-muted line-clamp-1">
                                {item.shortDesc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/80 px-4 py-3">
                      <a
                        href="/#services"
                        onClick={(e) => handleSectionLink(e, 'services')}
                        className="text-xs font-semibold text-brand-navy hover:text-brand-blue"
                      >
                        View All 10+ Services →
                      </a>
                      <Link
                        to="/contact?intent=free-consultation"
                        className="inline-flex items-center gap-1 text-xs font-bold text-brand-orange hover:text-brand-orangeHover"
                      >
                        Free Consultation
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <a
              href="/#pricing"
              onClick={(e) => handleSectionLink(e, 'pricing')}
              className={navLinkClass(isPricingActive)}
            >
              Pricing
            </a>

            <a
              href="/#portfolio"
              onClick={(e) => handleSectionLink(e, 'portfolio')}
              className={navLinkClass(isPortfolioActive)}
            >
              Portfolio
            </a>

            <Link to="/about" className={navLinkClass(isAboutActive)}>
              About
            </Link>

            <Link to="/contact" className={navLinkClass(isContactActive)}>
              Contact
            </Link>
          </nav>

          {/* Right CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5">
            <a
              href={BRAND.phoneHref}
              className="hidden xl:inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-brand-navy hover:bg-brand-lightBlue/60 transition-colors"
              aria-label={`Call ${BRAND.phoneDisplay}`}
            >
              <Phone className="h-3.5 w-3.5 text-brand-blue" />
              <span>{BRAND.phoneDisplay}</span>
            </a>

            <Link
              to="/contact?intent=free-consultation"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-brand-orange px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-orangeHover hover:shadow-md"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-brand-navy transition-colors hover:bg-brand-lightBlue lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden shadow-elevated max-h-[calc(100vh-4.5rem)] overflow-y-auto">
          <div className="container-agency space-y-1 py-4">
            <Link
              to="/"
              className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                isHomeActive ? 'bg-brand-lightOrange text-brand-orange' : 'text-brand-navy hover:bg-brand-lightBlue/60'
              }`}
            >
              Home
            </Link>

            {/* Mobile Services Accordion */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/70">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-brand-navy"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 text-brand-blue transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="space-y-1 border-t border-slate-100 px-2 py-2">
                  {SERVICE_DROPDOWN_ITEMS.map((item) => {
                    const active = location.pathname === item.href;
                    return (
                      <Link
                        key={item.slug}
                        to={item.href}
                        className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium ${
                          active
                            ? 'bg-brand-lightOrange text-brand-orange'
                            : 'text-brand-ink hover:bg-white hover:text-brand-blue'
                        }`}
                      >
                        <IconResolver name={item.icon} className="h-4 w-4 text-brand-blue shrink-0" />
                        <span>{item.name}</span>
                      </Link>
                    );
                  })}
                  <a
                    href="/#services"
                    onClick={(e) => handleSectionLink(e, 'services')}
                    className="block rounded-lg px-3 py-2 text-xs font-semibold text-brand-blue"
                  >
                    View All Services Overview →
                  </a>
                </div>
              )}
            </div>

            <a
              href="/#pricing"
              onClick={(e) => handleSectionLink(e, 'pricing')}
              className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-brand-navy hover:bg-brand-lightBlue/60"
            >
              Pricing
            </a>

            <a
              href="/#portfolio"
              onClick={(e) => handleSectionLink(e, 'portfolio')}
              className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-brand-navy hover:bg-brand-lightBlue/60"
            >
              Portfolio
            </a>

            <Link
              to="/about"
              className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                isAboutActive ? 'bg-brand-lightOrange text-brand-orange' : 'text-brand-navy hover:bg-brand-lightBlue/60'
              }`}
            >
              About
            </Link>

            <Link
              to="/contact"
              className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                isContactActive ? 'bg-brand-lightOrange text-brand-orange' : 'text-brand-navy hover:bg-brand-lightBlue/60'
              }`}
            >
              Contact
            </Link>

            <div className="pt-3 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2.5">
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-brand-navy/20 bg-white px-3 py-2.5 text-xs font-semibold text-brand-navy"
              >
                <Phone className="h-4 w-4 text-brand-blue" />
                <span>Call Now</span>
              </a>
              <a
                href={getWhatsAppUrl('Hello SRYN Media! I would like a free digital marketing consultation.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2.5 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            <Link
              to="/contact?intent=free-consultation"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-4 py-3 text-sm font-semibold text-white shadow-sm"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
