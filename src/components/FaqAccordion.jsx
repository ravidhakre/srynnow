import React from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

export default function FaqAccordion({ items = FAQ_ITEMS }) {
  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <details
          key={item.question}
          open={idx === 0}
          className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-200 open:border-brand-blue/35 open:shadow-soft hover:border-brand-blue/30"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
            <span className="text-sm font-bold text-brand-navy sm:text-base">
              {item.question}
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-lightBlue text-brand-blue transition-colors group-open:bg-[#D96506] group-open:text-white">
              <ChevronDown className="h-4 w-4 transition-transform duration-200 group-open:rotate-180" />
            </span>
          </summary>
          <div className="border-t border-slate-100 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-brand-muted sm:px-6">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
