import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';

interface GalleryTeaserProps {
  images?: string[];
  cta?: { label: string; href: string };
  title?: string;
}

export default function GalleryTeaser({
  images = [],
  cta = { label: 'View All Projects', href: '/gallery' },
  title = 'Our Recent Work',
}: GalleryTeaserProps) {
  const placeholders = Array.from({ length: 4 }, (_, i) => images[i] ?? null);
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title={title} subtitle="See the quality and creativity we bring to every project." className="mb-10" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {placeholders.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="aspect-square rounded-xl overflow-hidden bg-brand-100 flex items-center justify-center"
            >
              {src ? (
                <img src={src} alt={`Project ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              ) : (
                <span className="text-4xl text-brand-300">🌿</span>
              )}
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to={cta.href}
            className="inline-flex items-center gap-2 border-2 border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white font-semibold px-6 py-3 rounded-lg transition-all"
          >
            {cta.label} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
