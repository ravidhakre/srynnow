import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteData';

export default function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl('Hello SRYN Media! I would like to enquire about your digital marketing services.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SRYN Media on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-elevated transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5D] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5 shrink-0 fill-white/15" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
