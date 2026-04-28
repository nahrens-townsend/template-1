import { motion } from 'framer-motion';
import type { StatItem } from '../../types';

const DEFAULT_STATS: StatItem[] = [
  { value: '500+', label: 'Projects Completed' },
  { value: '15+', label: 'Years in Business' },
  { value: '200+', label: '5-Star Reviews' },
  { value: '98%', label: 'Satisfaction Rate' },
];

interface StatsRowProps {
  stats?: StatItem[];
  dark?: boolean;
}

export default function StatsRow({ stats = DEFAULT_STATS, dark = false }: StatsRowProps) {
  return (
    <section className={`py-14 px-4 ${dark ? 'bg-brand-800' : 'bg-white border-y border-gray-100'}`}>
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <p className={`font-display text-4xl md:text-5xl font-bold ${dark ? 'text-white' : 'text-brand-600'}`}>{s.value}</p>
            <p className={`mt-1 text-sm font-medium ${dark ? 'text-brand-200' : 'text-gray-500'}`}>{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
