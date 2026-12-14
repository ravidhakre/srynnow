import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, CheckCircle2, AlertCircle, ChevronDown, Check } from 'lucide-react';
import { INTERESTED_SERVICE_OPTIONS, getWhatsAppUrl } from '../data/siteData';
import { trackContactFormSubmit } from '../utils/analytics';

export default function ContactForm({ initialService = '', onSubmit = null }) {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    service: initialService || INTERESTED_SERVICE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);
  const serviceMenuRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (serviceMenuRef.current && !serviceMenuRef.current.contains(e.target)) {
        setServiceMenuOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setServiceMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    if (initialService) {
      const matched = INTERESTED_SERVICE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(initialService.toLowerCase())
      );
      setFormData((prev) => ({
        ...prev,
        service: matched || initialService,
      }));
    }
  }, [initialService]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name.';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.service.trim()) {
      newErrors.service = 'Please select the service you are interested in.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please share a brief note about your business or requirements.';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const lines = [
      'Hello SRYN Media! I would like to connect regarding digital marketing services.',
      '',
      `Name: ${formData.name.trim()}`,
      formData.businessName.trim() ? `Business Name: ${formData.businessName.trim()}` : null,
      `Phone: ${formData.phone.trim()}`,
      formData.email.trim() ? `Email: ${formData.email.trim()}` : null,
      `Interested Service: ${formData.service}`,
      `Message: ${formData.message.trim()}`,
    ].filter((line) => line !== null);

    const whatsappUrl = getWhatsAppUrl(lines.join('\n'));
    let submissionConfirmed = false;

    try {
      if (typeof onSubmit === 'function') {
        const result = await onSubmit({
          service: formData.service,
          whatsappUrl,
        });
        submissionConfirmed = result !== false;
      } else {
        const openedWindow = window.open(whatsappUrl, '_blank');
        if (openedWindow) {
          try {
            openedWindow.opener = null;
          } catch {
            // Browser already isolated opener
          }
          submissionConfirmed = true;
        }
      }
    } catch {
      submissionConfirmed = false;
    }

    setSubmittedUrl(whatsappUrl);

    if (submissionConfirmed) {
      trackContactFormSubmit({
        serviceCategory: formData.service,
        pagePath: window.location.pathname,
      });
    }
  };

  const inputClass = (hasError) =>
    `mt-1.5 block w-full rounded-xl border px-4 py-3 text-sm text-brand-ink placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-200'
        : 'border-slate-200 bg-white focus:border-brand-blue focus:ring-brand-lightBlue'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-brand-navy">
            Name <span className="text-brand-orange">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={inputClass(errors.name)}
          />
          {errors.name && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-business" className="block text-sm font-semibold text-brand-navy">
            Business Name
          </label>
          <input
            id="contact-business"
            name="businessName"
            type="text"
            value={formData.businessName}
            onChange={handleChange}
            placeholder="Your company or brand name"
            className={inputClass(false)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-semibold text-brand-navy">
            Phone Number <span className="text-brand-orange">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 XXXXX XXXXX"
            className={inputClass(errors.phone)}
          />
          {errors.phone && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-brand-navy">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@business.com"
            className={inputClass(errors.email)}
          />
          {errors.email && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div ref={serviceMenuRef}>
        <label htmlFor="contact-service" className="block text-sm font-semibold text-brand-navy">
          Interested Service <span className="text-brand-orange">*</span>
        </label>
        <div className="relative mt-1.5">
          <button
            id="contact-service"
            type="button"
            aria-haspopup="listbox"
            aria-expanded={serviceMenuOpen}
            onClick={() => setServiceMenuOpen((prev) => !prev)}
            className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm text-brand-ink transition-colors focus:outline-none focus:ring-2 ${
              errors.service
                ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-200 bg-white hover:border-brand-blue/50 focus:border-brand-blue focus:ring-brand-lightBlue'
            }`}
          >
            <span className="truncate">{formData.service}</span>
            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 shrink-0 text-brand-muted transition-transform duration-200 ${
                serviceMenuOpen ? 'rotate-180 text-brand-orange' : ''
              }`}
            />
          </button>

          {serviceMenuOpen && (
            <ul
              role="listbox"
              aria-label="Interested Service Options"
              className="absolute left-0 right-0 z-30 mt-1.5 max-h-60 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-elevated"
            >
              {INTERESTED_SERVICE_OPTIONS.map((option) => {
                const selected = formData.service === option;
                return (
                  <li key={option} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, service: option }));
                        if (errors.service) setErrors((prev) => ({ ...prev, service: '' }));
                        setServiceMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                        selected
                          ? 'bg-brand-lightOrange font-semibold text-brand-navy'
                          : 'text-brand-ink hover:bg-brand-lightBlue/60'
                      }`}
                    >
                      <span>{option}</span>
                      {selected && <Check className="h-4 w-4 shrink-0 text-brand-orange" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        {errors.service && (
          <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
            <AlertCircle className="h-3.5 w-3.5" />
            {errors.service}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-brand-navy">
          Message <span className="text-brand-orange">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your business goals, target audience, or questions..."
          className={inputClass(errors.message)}
        />
        {errors.message && (
          <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
            <AlertCircle className="h-3.5 w-3.5" />
            {errors.message}
          </p>
        )}
      </div>

      <div className="pt-1">
        <button type="submit" className="btn-primary w-full py-3.5 text-base">
          <MessageCircle className="h-5 w-5" />
          <span>Continue to WhatsApp Enquiry</span>
        </button>
        <p className="mt-2.5 text-center text-xs text-brand-muted">
          This opens WhatsApp with your details pre-filled for{' '}
          <strong className="font-semibold text-brand-navy">+91 7668569852</strong>. Tap Send in
          WhatsApp to deliver your message.
        </p>
      </div>

      {submittedUrl && (
        <div
          role="status"
          className="rounded-xl border border-brand-blue/25 bg-brand-lightBlue/60 p-4 text-sm text-brand-ink"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
            <div>
              <p className="font-semibold text-brand-navy">
                WhatsApp enquiry prepared — please tap Send inside WhatsApp
              </p>
              <p className="mt-1 text-xs text-brand-muted leading-relaxed">
                Your enquiry is not submitted automatically from this page. If WhatsApp did not
                open in a new tab, use the link below to open your pre-filled message:
              </p>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-brand-orange underline hover:text-brand-navy"
              >
                Open Pre-Filled WhatsApp Message (+91 7668569852) →
              </a>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
