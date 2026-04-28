import { Phone } from 'lucide-react';

interface TopBarProps {
  phone: string;
  ctaHref?: string;
}

export default function TopBar({ phone, ctaHref = '/contact' }: TopBarProps) {
  return (
    <div className="bg-brand-700 text-white text-sm py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Phone size={14} />
          <a href={`tel:${phone.replace(/\D/g, '')}`} className="font-medium hover:text-brand-200 transition-colors">
            {phone}
          </a>
        </div>
        <a
          href={ctaHref}
          className="hidden sm:inline-flex items-center gap-1.5 bg-white text-brand-700 font-semibold text-xs px-3 py-1 rounded-full hover:bg-brand-50 transition-colors"
        >
          Get Free Estimate
        </a>
      </div>
    </div>
  );
}
