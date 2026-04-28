import React from 'react';
import { Leaf, Recycle, Award, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';

interface Value { icon: string; title: string; body: string; }

const ICON_MAP: Record<string, React.ReactNode> = {
  leaf:    <Leaf size={28} />,
  recycle: <Recycle size={28} />,
  award:   <Award size={28} />,
  heart:   <Heart size={28} />,
};

const DEFAULT_VALUES: Value[] = [
  { icon: 'award', title: 'Licensed & Certified', body: 'We hold all required provincial licenses and carry full liability insurance.' },
  { icon: 'recycle', title: 'Eco-Friendly Practices', body: 'We choose sustainable materials and techniques to minimize environmental impact.' },
  { icon: 'leaf', title: 'Satisfaction Guaranteed', body: 'Not happy? We come back and make it right — no questions asked.' },
  { icon: 'heart', title: 'Community Focused', body: "We're your neighbors. We care about the communities we work in." },
];

interface CoreValuesProps {
  values?: Value[];
}

export default function CoreValues({ values = DEFAULT_VALUES }: CoreValuesProps) {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Our Core Values" subtitle="The principles that guide every project we take on." className="mb-12" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center mb-4">
                {ICON_MAP[v.icon] ?? <Leaf size={28} />}
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{v.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
