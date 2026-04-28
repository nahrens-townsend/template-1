import { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import TestimonialCard from './TestimonialCard';
import SectionHeader from '../ui/SectionHeader';
import type { ReviewData } from '../../types';

const DEFAULT_REVIEWS: ReviewData[] = [
  { id: '1', name: 'Sarah M.', city: '[City]', quote: 'Absolutely transformed our backyard. Professional team, fair pricing, and impeccable cleanup.', rating: 5, service: 'Landscape Design' },
  { id: '2', name: 'David R.', city: '[City]', quote: 'Our new interlocking driveway is stunning. The crew was punctual and respectful of our property.', rating: 5, service: 'Hardscaping' },
  { id: '3', name: 'Linda K.', city: '[City]', quote: 'Weekly lawn care service has kept our yard looking perfect all season. Highly recommend!', rating: 5, service: 'Lawn Care' },
  { id: '4', name: 'Tom B.', city: '[City]', quote: 'Fast, clean tree removal. They had all the permits ready and left the yard spotless.', rating: 5, service: 'Tree Services' },
];

interface TestimonialsCarouselProps {
  reviews?: ReviewData[];
  title?: string;
}

export default function TestimonialsCarousel({ reviews = DEFAULT_REVIEWS, title = 'What Our Clients Say' }: TestimonialsCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-20 px-4 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title={title} subtitle="Real feedback from our satisfied customers." className="mb-10" />
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6 touch-pan-y">
              {reviews.map((r) => (
                <div key={r.id} className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0">
                  <TestimonialCard {...r} />
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={prev}
            className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-gray-600 hover:text-brand-600 transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-gray-600 hover:text-brand-600 transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
