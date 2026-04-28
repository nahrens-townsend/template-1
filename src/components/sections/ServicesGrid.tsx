import SectionHeader from '../ui/SectionHeader';
import ServiceCard from './ServiceCard';
import type { ServiceData } from '../../types';

const DEFAULT_SERVICES: ServiceData[] = [
  { id: '1', title: 'Landscape Design', description: 'Custom outdoor designs that blend beauty and function.', href: '/services/landscape-design' },
  { id: '2', title: 'Hardscaping', description: 'Interlocking stone patios, walkways, and retaining walls.', href: '/services/hardscaping' },
  { id: '3', title: 'Lawn Care', description: 'Regular mowing, edging, fertilization and aeration.', href: '/services/lawn-care' },
  { id: '4', title: 'Tree Services', description: 'Expert pruning, removal, and stump grinding.', href: '/services/tree-services' },
  { id: '5', title: 'Seasonal Services', description: 'Spring cleanup, fall leaf removal, and winterization.', href: '/services/seasonal' },
];

interface ServicesGridProps {
  services?: ServiceData[];
  title?: string;
  subtitle?: string;
}

export default function ServicesGrid({ services = DEFAULT_SERVICES, title = 'Our Services', subtitle = 'From design to maintenance, we offer everything your outdoor space needs.' }: ServicesGridProps) {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title={title} subtitle={subtitle} className="mb-12" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => <ServiceCard key={s.id} {...s} />)}
        </div>
      </div>
    </section>
  );
}
