import BlogCard from './BlogCard';
import type { BlogCardData } from '../../types';

interface BlogGridProps {
  posts: BlogCardData[];
}

export default function BlogGrid({ posts }: BlogGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((p) => <BlogCard key={p.id} {...p} />)}
    </div>
  );
}
