import Breadcrumb from '../ui/Breadcrumb';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  breadcrumb?: BreadcrumbItem[];
  overlay?: 'dark' | 'brand' | 'none';
}

export default function PageHero({
  title,
  subtitle,
  backgroundImage,
  breadcrumb,
  overlay = 'dark',
}: PageHeroProps) {
  const overlayClass = {
    dark: 'bg-gray-900/65',
    brand: 'bg-brand-800/70',
    none: '',
  }[overlay];

  return (
    <section
      className="relative min-h-[280px] md:min-h-[360px] flex items-end pb-12"
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : { background: 'linear-gradient(135deg, #15803d, #166534)' }}
    >
      {overlay !== 'none' && <div className={`absolute inset-0 ${overlayClass}`} />}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {breadcrumb && <Breadcrumb items={breadcrumb} className="mb-3" />}
        <h1 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight">{title}</h1>
        {subtitle && <p className="mt-3 text-white/80 text-lg max-w-2xl">{subtitle}</p>}
      </div>
    </section>
  );
}
