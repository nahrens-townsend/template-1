import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import type { BlogCardData } from '../../types';

export default function BlogCard({ image, title, date, excerpt, href }: BlogCardData) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="h-48 bg-brand-100 overflow-hidden">
        {image ? (
          <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl text-brand-300">🌿</div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
          <Calendar size={12} />
          <time>{date}</time>
        </div>
        <h3 className="font-bold text-gray-900 text-lg leading-snug mb-2 group-hover:text-brand-700 transition-colors">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">{excerpt}</p>
        <Link
          to={href}
          className="mt-4 inline-flex items-center gap-1.5 text-brand-600 font-semibold text-sm hover:gap-3 transition-all"
        >
          Read More <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
