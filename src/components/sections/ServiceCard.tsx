import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ServiceData } from '../../types';

export default function ServiceCard({ title, description, imageUrl, href }: ServiceData) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
    >
      {imageUrl && (
        <div className="h-48 overflow-hidden">
          <img src={imageUrl} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
      )}
      <div className="p-6">
        <h3 className="font-display font-bold text-xl text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-4">{description}</p>
        <Link
          to={href}
          className="inline-flex items-center gap-1.5 text-brand-600 font-semibold text-sm hover:gap-3 transition-all"
        >
          Learn More <ArrowRight size={16} />
        </Link>
      </div>
    </motion.div>
  );
}
