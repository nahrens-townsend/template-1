import { Star } from 'lucide-react';

export default function ReviewPlatforms() {
  const platforms = [
    { name: 'Google Reviews', rating: '5.0', count: '200+', color: 'text-blue-600' },
    { name: 'HomeStars', rating: '9.8', count: '150+', color: 'text-orange-500' },
    { name: 'BBB', rating: 'A+', count: 'Accredited', color: 'text-blue-800' },
  ];
  return (
    <div className="flex flex-wrap gap-6 justify-center py-8">
      {platforms.map((p) => (
        <div key={p.name} className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-5 py-3 shadow-sm">
          <div>
            <p className="font-semibold text-gray-900 text-sm">{p.name}</p>
            <div className="flex items-center gap-1">
              <Star size={12} className="fill-earth-400 text-earth-400" />
              <span className={`font-bold text-sm ${p.color}`}>{p.rating}</span>
              <span className="text-gray-400 text-xs">({p.count})</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
