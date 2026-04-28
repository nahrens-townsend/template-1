import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import type { FaqItem } from '../../types';

const DEFAULT_ITEMS: FaqItem[] = [
  { question: 'Are you licensed and insured?', answer: "Yes — we carry full liability insurance and are licensed to operate in [Province]. We're happy to provide certificates upon request." },
  { question: 'How long does a typical landscape project take?', answer: "Most residential projects are completed within [X–X] days. We'll give you a specific timeline during your consultation." },
  { question: 'Do you handle permits?', answer: 'For projects that require municipal permits, we manage the entire application process on your behalf.' },
  { question: 'Can I see examples of your work?', answer: 'Absolutely — visit our Gallery page or ask us for project references in your neighborhood.' },
  { question: 'What is your service area?', answer: 'We serve [City], [City], [City], and surrounding communities within [X] km of [City].' },
];

interface FaqAccordionProps {
  items?: FaqItem[];
  title?: string;
}

export default function FaqAccordion({ items = DEFAULT_ITEMS, title }: FaqAccordionProps) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        {title && <SectionHeader title={title} className="mb-10" />}
        <div className="flex flex-col gap-3">
          {items.map((item, i) => (
            <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span>{item.question}</span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-gray-400 transition-transform ${open === i ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-4 text-gray-500 text-sm leading-relaxed">{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
