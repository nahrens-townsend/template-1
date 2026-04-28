import React from 'react';
import { ShieldCheck, Clock, Star, ThumbsUp } from 'lucide-react';
import { motion } from 'framer-motion';
import type { TrustBadge } from '../../types';

const DEFAULT_BADGES: TrustBadge[] = [
  { icon: 'shield', label: 'Fully Licensed & Insured' },
  { icon: 'clock', label: '[X]+ Years of Experience' },
  { icon: 'star', label: '5-Star Rated on Google' },
  { icon: 'thumbs', label: '100% Satisfaction Guaranteed' },
];

const ICON_MAP: Record<string, React.ReactNode> = {
  shield: <ShieldCheck size={28} />,
  clock:  <Clock size={28} />,
  star:   <Star size={28} />,
  thumbs: <ThumbsUp size={28} />,
};

interface TrustBarProps {
  items?: TrustBadge[];
}

export default function TrustBar({ items = DEFAULT_BADGES }: TrustBarProps) {
  return (
    <section id="trust-bar" className="bg-brand-700 text-white py-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center text-center gap-2"
          >
            <div className="text-brand-200">{ICON_MAP[item.icon] ?? <ShieldCheck size={28} />}</div>
            <span className="text-sm font-medium leading-snug">{item.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
