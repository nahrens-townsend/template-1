import StarRating from '../ui/StarRating';
import type { ReviewData } from '../../types';

export default function TestimonialCard({ quote, name, city, rating, service }: ReviewData) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full flex flex-col">
      <StarRating rating={rating} className="mb-4" />
      <p className="text-gray-700 text-sm leading-relaxed flex-1 italic">"{quote}"</p>
      <div className="mt-5 pt-4 border-t border-gray-100">
        <p className="font-semibold text-gray-900 text-sm">{name}</p>
        <p className="text-gray-500 text-xs mt-0.5">{city}{service ? ` · ${service}` : ''}</p>
      </div>
    </div>
  );
}
