import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface AboutTeaserProps {
  image?: string;
  headline?: string;
  body?: string;
  cta?: { label: string; href: string };
}

export default function AboutTeaser({
  image,
  headline = "We've Been Building Beautiful Landscapes Since [Year]",
  body = "We're a family-owned team of landscape professionals who take pride in every project we complete. From first consultation to final cleanup, we communicate clearly and deliver on our promises.",
  cta = { label: 'Learn About Our Team', href: '/about' },
}: AboutTeaserProps) {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3] bg-brand-100 flex items-center justify-center"
        >
          {image ? (
            <img src={image} alt="About our team" className="w-full h-full object-cover" />
          ) : (
            <span className="text-brand-400 text-6xl">🌿</span>
          )}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 leading-tight">{headline}</h2>
          <p className="mt-5 text-gray-500 leading-relaxed">{body}</p>
          <Link
            to={cta.href}
            className="mt-8 inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            {cta.label} <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
