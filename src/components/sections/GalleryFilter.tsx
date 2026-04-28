import { cn } from '../../utils/cn';

interface GalleryFilterProps {
  categories: string[];
  active: string;
  onFilter: (cat: string) => void;
}

export default function GalleryFilter({ categories, active, onFilter }: GalleryFilterProps) {
  const all = ['All', ...categories];
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {all.map((cat) => (
        <button
          key={cat}
          onClick={() => onFilter(cat)}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium transition-all',
            active === cat
              ? 'bg-brand-600 text-white shadow-sm'
              : 'bg-gray-100 text-gray-600 hover:bg-brand-100 hover:text-brand-700',
          )}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
