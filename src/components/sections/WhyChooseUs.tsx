import React from 'react';
import { CheckCircle, MessageSquare, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';

interface Point { icon: string; title: string; body: string; }

const ICON_MAP: Record<string, React.ReactNode> = {
  check:   <CheckCircle size={28} />,
  message: <MessageSquare size={28} />,
  dollar:  <DollarSign size={28} />,
};

const DEFAULT_POINTS: Point[] = [
  { icon: 'check', title: 'Quality Workmanship', body: 'We use premium materials and meticulous techniques to ensure results that last for decades.' },
  { icon: 'message', title: 'Clear Communication', body: "You'll always know what's happening on your project. No surprises, no excuses." },
  { icon: 'dollar', title: 'Transparent Pricing', body: 'Detailed written quotes with no hidden fees. We stand behind every number we give you.' },
];

interface WhyChooseUsProps {
  points?: Point[];
  title?: string;
}

export default function WhyChooseUs({ points = DEFAULT_POINTS, title = 'Why Choose Us?' }: WhyChooseUsProps) {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title={title} className="mb-12" />
        <div className="grid md:grid-cols-3 gap-8">
          {points.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 mx-auto rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center mb-5">
                {ICON_MAP[p.icon] ?? <CheckCircle size={28} />}
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2">{p.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
