import { MapPin } from 'lucide-react';

interface ServiceAreasBannerProps {
  areas?: string[];
}

const DEFAULT_AREAS = ['[City]', '[City]', '[City]', '[City]', 'and surrounding areas'];

export default function ServiceAreasBanner({ areas = DEFAULT_AREAS }: ServiceAreasBannerProps) {
  return (
    <section className="bg-earth-50 border-y border-earth-200 py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-3 text-sm text-earth-800">
        <div className="flex items-center gap-1.5 font-semibold">
          <MapPin size={16} className="text-earth-600" />
          <span>Serving:</span>
        </div>
        {areas.map((area, i) => (
          <span key={i} className="px-3 py-1 bg-white border border-earth-200 rounded-full text-xs font-medium">{area}</span>
        ))}
      </div>
    </section>
  );
}
