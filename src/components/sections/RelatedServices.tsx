import ServiceCard from './ServiceCard';
import SectionHeader from '../ui/SectionHeader';
import type { ServiceData } from '../../types';

interface RelatedServicesProps {
  services: ServiceData[];
  title?: string;
}

export default function RelatedServices({ services, title = 'You May Also Need' }: RelatedServicesProps) {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title={title} className="mb-10" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 3).map((s) => <ServiceCard key={s.id} {...s} />)}
        </div>
      </div>
    </section>
  );
}
