import TestimonialCard from './TestimonialCard';
import type { ReviewData } from '../../types';

interface ReviewGridProps {
  reviews: ReviewData[];
}

export default function ReviewGrid({ reviews }: ReviewGridProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {reviews.map((r) => <TestimonialCard key={r.id} {...r} />)}
    </div>
  );
}
